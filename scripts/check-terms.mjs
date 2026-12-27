/**
 * 專有名詞第一次出現的地方，有沒有落地。
 *
 * ## 為什麼有這一支
 *
 * 2026-12-27 做補充單元 4-9 的時候，講師連問三個問題，而五層檢查一個都沒攔下來：
 *
 *   「Grok 怎麼會知道我的庫存？」      宣稱了一個能力，前提沒寫在同一頁
 *   「倉庫是個 Agent 嗎？」            用了一個標籤，沒說它是人
 *   「Grok Build 和 Routine 一樣嗎？」 用了一個專有名詞，整疊從來沒定義過
 *
 * 三個都不是寫錯，是**這個詞依賴一件畫面上沒有的事**。句子乾淨、事實正確，
 * 所以 `check:words` 與 `copy-reviewer` 當然放行。
 *
 * 更麻煩的是連學員 agent 也沒抓到：**LLM 讀東西會自動幫你補洞再繼續讀**。
 * 它看到「倉庫」會自己判斷那是個人，而且補得還算對，所以它不覺得那裡有問題。
 * 真人補不上來會停下來問，那個「停下來」才是訊號。
 *
 * 這一支把其中**機械的那一類**（專有名詞）擋起來：照播放順序掃，
 * 一個名詞第一次出現的那一頁，如果既沒有定義也沒有連到出處，就報錯。
 *
 * ## 它擋不住什麼
 *
 * 另外兩類（能力的前提、標籤的歧義）要靠語意判斷，在 `.claude/agents/product-truth.md`
 * 與 `student.md` 裡。**不要為了讓這一支看起來更強而硬加正則**，誤報幾次之後
 * 下一個人就會把它關掉（CLAUDE.md D 章那個教訓）。
 *
 * ## 怎麼維護
 *
 * `TERMS` 是手寫的，不自動抽。手寫的名單誤報少，而且**維護這張表本身就是那個紀律**：
 * 寫一個新的專有名詞進投影片，就要回來問自己「這個詞學員認得嗎」。
 *
 *   node scripts/check-terms.mjs                 掃所有登記的疊
 *   node scripts/check-terms.mjs grokmuse        只掃一疊
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * 要盯的專有名詞，一疊一組。
 *
 * 只收「學員沒看過就不知道是什麼」的詞：產品名、功能名、技術名詞。
 * 不收一般名詞（訂單、庫存、客人），那些不需要定義。
 */
const DECKS = {
  grokmuse: {
    dir: 'src/slides-bonus-grokmuse',
    index: 'index.ts',
    order: /title: '([^']+)'/g,
    terms: [
      'Muse Network', 'Sentinel', 'Muse Spark', 'Muse Wonder',
      'Grok Build', 'Team Bot', 'Skill', 'Routine', 'Auto Review',
      'Firecracker', 'microVM', '虛擬機', '沙箱', 'Limitless', 'Moltbook',
      'Dreamer', 'Manus', 'Scale AI', 'Llama', 'Superintelligence Labs',
    ],
  },
};

/** 畫面上會印出來的字。註解不算，那是寫給維護的人看的。 */
function visible(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

/**
 * 這一頁有沒有把這個詞交代清楚。兩種算數：
 *   1. 包在 <Src to="…"> 裡，點一下就開官方頁
 *   2. 同一句裡有定義的句型（是、叫、指的是、也就是、＝、冒號後面接解釋）
 */
function grounded(text, term) {
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // 寫死在 JSX 裡的連結
  if (new RegExp(`<Src[^>]*>[^<]*${esc}`).test(text)) return 'Src 連結';
  // 資料驅動的連結：同一個物件裡既有這個詞、也有 to: 'srcKey'
  // （`<Src to={b.to}>{b.name}</Src>` 這種寫法，名字在資料裡，正則看不到它被包起來）
  if (new RegExp(`to: '\\w+'[^}]{0,160}${esc}|${esc}[^}]{0,160}to: '\\w+'`).test(text)) {
    return 'Src 連結（資料驅動）';
  }
  // 定義句。名詞在前或在後都算，因為資料常寫成 { term: '虛擬機', body: '想成一台遠端電腦⋯' }
  if (new RegExp(`${esc}[^。！？\\n]{0,16}(是|叫做|叫|指的是|也就是|想成|＝)`).test(text)) return '定義句';
  if (new RegExp(`(是|叫做|叫|想成)[^。！？\\n]{0,16}${esc}`).test(text)) return '定義句';
  if (new RegExp(`${esc}'?,?\\s*(what|body|v):`).test(text)) return '相鄰欄位解釋';
  if (new RegExp(`${esc}\\s*[：:]`).test(text)) return '冒號解釋';
  return null;
}

const only = process.argv[2];
let bad = 0;
let checked = 0;

for (const [name, cfg] of Object.entries(DECKS)) {
  if (only && only !== name) continue;
  const idx = readFileSync(join(cfg.dir, cfg.index), 'utf8');
  const titles = [...idx.matchAll(cfg.order)].map((m) => m[1]);
  const files = [...idx.matchAll(/from '\.\/([\w.]+)'/g)].map((m) => m[1]);
  const pages = files.map((f, i) => ({
    n: i + 1,
    title: titles[i] ?? '',
    text: visible(readFileSync(join(cfg.dir, `${f}.tsx`), 'utf8')),
  }));

  console.log(`\n${name}　${pages.length} 頁`);
  for (const term of cfg.terms) {
    const first = pages.find((p) => p.text.includes(term));
    if (!first) continue;
    checked += 1;
    const how = grounded(first.text, term);
    if (how) {
      console.log(`  ✓ ${term.padEnd(22)} 第 ${String(first.n).padStart(2)} 頁　${how}`);
    } else {
      bad += 1;
      console.log(`  ✗ ${term.padEnd(22)} 第 ${String(first.n).padStart(2)} 頁　沒有定義也沒有連結　（${first.title}）`);
    }
  }
}

console.log(`\n檢查 ${checked} 個名詞，${bad} 個第一次出現時沒有落地。`);
if (bad) {
  console.log('修法二選一：在那一頁給一句定義，或用 <Src to="…"> 連到官方頁。');
  process.exit(1);
}
console.log('通過');
