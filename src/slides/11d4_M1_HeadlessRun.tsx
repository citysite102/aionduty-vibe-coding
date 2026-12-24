import { Terminal, FileInput, SquareTerminal, FileOutput } from 'lucide-react';
import { OptionalTag } from '../components/OptionalTag';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 2026-11-22 新增。2026-12-25 整章九重錄，所以這一頁也會有影片，不掛任何記號。
 *
 * ── 為什麼加這一頁（B-5b）────────────────────────────────────
 * 這一章原本列的三個「終端機才有的」裡，只有 Shell 模式（`!`）是真的獨有：
 * `Shift + Tab` 桌面版有選單可以換，`Esc Esc` 等同 `/rewind`，兩邊都能用。
 * 真正只有終端機版做得到、而且這門課用得到的是 `claude -p`：
 * 它讓 Claude 可以被腳本、排程與別的程式呼叫，桌面版要有人坐在前面按。
 * 章節七講的自動迭代要固定自己跑一次，靠的就是這個指令。
 *
 * ── 出處（C-1）────────────────────────────────────────────
 * 最後查證：2026-11-22，對照 code.claude.com/docs/en/headless。當時的現況：
 *   - 「Add the `-p` (or `--print`) flag to any `claude` command to run it
 *     non-interactively.」成功 exit code 0，失敗非零。
 *   - 讀 stdin：官方例子是 `cat build-error.txt | claude -p '...' > output.txt`，
 *     並且註明管線輸入上限 10MB。
 *   - 包進專案指令：官方的 `package.json` 例子就是 `git diff main | claude -p "..."`。
 *   - `--output-format` 三種：`text`（預設）、`json`、`stream-json`；
 *     JSON 的文字結果在 `result` 欄位，另附 `total_cost_usd`。
 *   - `--allowedTools "Bash,Read,Edit"` 讓列到的工具免問。
 *     v2.1.302 以後，沒有指定權限模式的 `-p` 一律從 Manual 開始，
 *     也就是**沒有列到又需要核准的動作會被擋掉**，不是偷偷放行。
 * 排程那一格講的 cron 是作業系統的東西，不在 Claude 的文件裡，
 * 畫面上只寫「交給系統的排程工具」，不要寫成 Claude 的功能。
 *
 * 2026-12-25 重查同一頁（它現在叫 Run Claude Code programmatically）。上面每一條都還成立：
 * `-p`／`--print`、10MB 管線上限、`package.json` 的 `lint:claude` 例子、三種
 * `--output-format`、`result` 與 `total_cost_usd`、`--allowedTools "Bash,Read,Edit"`、
 * 以及 v2.1.302 之後 `-p` 從 Manual 開始，都一字不差。
 * 新增了一個 `--bare`（跳過 hooks、Skill、MCP 與 CLAUDE.md 的快速啟動，官方說它
 * 之後會變成 `-p` 的預設）。**這一頁刻意不收**：這一章的學員還沒有 hook 也沒有 MCP，
 * 寫上去等於先解釋一個他沒有的東西。等它真的變成預設再回來改這一頁。
 * 下次改版前先重查那一頁，不要憑印象改。
 *
 * 用色：三段指令的標籤 sky、注意事項 amber，合計兩種（A-1）。
 * `claude -p`、`--allowedTools` 這些是 Claude Code 自己的東西，orange 不計入額度。
 */

/** 一行指令拆成三段。順序就是指令從左到右的順序。 */
const PARTS = [
  {
    icon: FileInput,
    code: 'cat 客訴清單.txt |',
    name: '把資料送進去',
    v: 'cat 會印出這個檔案的內容。中間那條直線叫管線，作用是把左邊印出來的東西接給右邊的指令。',
  },
  {
    icon: SquareTerminal,
    code: 'claude -p "分成退款、物流、功能三類，整理成表格"',
    name: '把指示寫在指令裡',
    v: '-p 是印出結果（print）的意思。Claude 讀完前面送進來的內容，做完直接把答案印出來，不進入對話畫面。',
  },
  {
    icon: FileOutput,
    code: '> 分類結果.csv',
    name: '把答案存成檔案',
    v: '大於符號的作用是把印出來的東西寫進這個檔案。不寫這一段，結果就只出現在畫面上。',
  },
];

/** 三個用得到的地方。每一個都要寫得出「什麼時候會用」，不要只列語法。 */
const USES = [
  {
    name: '當成專案的檢查器',
    cmd: 'git diff main | claude -p "逐行回報錯字"',
    v: '把這一行寫進 package.json 的 scripts，之後打 npm run lint:claude 就跑一次。',
  },
  {
    name: '固定時間自己跑',
    cmd: '每天 07:00 執行同一行指令',
    v: '交給系統的排程工具（macOS 與 Linux 是 cron），早上進辦公室就有一份昨天的錯誤記錄摘要。',
  },
  {
    name: '把答案交給別的程式',
    cmd: 'claude -p "..." --output-format json',
    v: '答案會包成 JSON，文字結果在 result 這個欄位，後面的程式直接取用，不必自己剪字串。',
  },
];

export default function SlideHeadlessRun() {
  return (
    <SlideLayout
      title="選修：一行指令叫 Claude 做事，不用開介面"
      subtitle={<><OptionalTag /> Headless Mode</>}
      icon={Terminal}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <p className="text-slate-300 text-base leading-relaxed">
            前面兩頁的操作都要你坐在畫面前面打字。
            <code className="font-mono text-orange-300">claude -p</code> 是另一種用法：
            指示寫在指令裡，Claude 做完把答案印出來，不進入對話畫面。
          </p>
          <p className="text-slate-400 text-base leading-relaxed mt-2">
            差別在於這樣它就能被別的東西呼叫：一個腳本、一個排程、專案裡的一行指令。
            <strong className="text-slate-200">桌面版沒有這個用法</strong>，它需要有人坐在前面按。
          </p>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2} className="rounded-2xl border border-slate-800 bg-slate-950 px-6 py-4">
          <h3 className="text-slate-100 text-base font-bold mb-3">這一行指令在做什麼</h3>
          <div className="space-y-3">
            {PARTS.map((p) => (
              <div key={p.code} className="flex gap-3 items-start">
                <p.icon aria-hidden="true" size={17} className="text-sky-400 shrink-0 mt-1" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <code className="font-mono text-sm text-slate-200 bg-slate-900 border border-slate-800 rounded px-2 py-0.5">
                      {p.code}
                    </code>
                    <span className="text-sky-300 text-sm font-bold">{p.name}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mt-1">{p.v}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {USES.map((u) => (
            <div key={u.name} className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">
              <h3 className="text-slate-100 text-base font-bold mb-1.5">{u.name}</h3>
              <code className="font-mono text-xs text-slate-300 bg-slate-950 border border-slate-800 rounded px-2 py-1 block mb-2 break-words">
                {u.cmd}
              </code>
              <p className="text-slate-400 text-sm leading-relaxed">{u.v}</p>
            </div>
          ))}
        </AnimatedBlock>

        <Callout tone="warn" stepIndex={4} label="沒有人在旁邊的時候，兩件事要先設定好">
          <ul className="space-y-1">
            <li>
              需要核准的動作沒有人可以按，所以要先講好它能用哪些工具：
              <code className="font-mono text-orange-300">--allowedTools "Read,Edit"</code>{' '}
              列到的才免問，沒列到又需要核准的會被擋下來。
            </li>
            <li>每跑一次都算用量。排進排程就是每天都在算，接上去之後要回頭看一次花了多少。</li>
          </ul>
        </Callout>

      </div>
    </SlideLayout>
  );
}
