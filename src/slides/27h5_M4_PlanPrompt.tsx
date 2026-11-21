import { Bot, SearchCheck, ArrowDown, CornerDownLeft } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { CopyBlock } from '../components/CopyBlock';
import { Callout } from '../components/Callout';

/**
 * 單元 7-5 第五頁。2026-11 新增，影片裡還沒有這一段。
 * 單元的職務分工寫在 `27h_M4_WhichPath` 檔頭。
 *
 * ── 這一頁跟 `27g8_M4_GraphBuild` 的分工（B-5，很重要）────────────
 * 那一頁也有可以複製的 Prompt，但兩頁的前提不一樣，**不要把其中一頁併掉**：
 *   `27g8`   題目已經講得清楚（40 支影片、要 SRT、要對時間軸），
 *            所以第一段直接叫它排出 Graph，第二段照著開工。
 *   這一頁   題目在學員自己的工作裡，而且連他自己都還沒想清楚，
 *            所以整段 Prompt 的第一步是叫它反問，排完還要等人確認才動手。
 *
 * ⚠ Prompt 是這一頁的本體，**不要改成摘要**（A-4：複製鈕吃的那個字串單獨讀一遍
 * 要自己說得通）。它的四個步驟各自對應前面教過的東西：
 *   一 先問我     → 規格寫不清楚，後面每一塊都會照著錯的走
 *   二 排流程     → 工作節點、依賴、交接與驗收（這個單元前四頁）
 *   二之4 失敗    → 7-4 的退回單與重試上限
 *   二之5 點頭    → 7-4 人不只站在最後一步
 *   三 Mermaid    → 條件要標觸發條件、循環要標停止條件
 * 改哪一條都要回去對（B-6）。
 *
 * Mermaid 第一次在這門課出現，所以底下那一行小字是它的白話解釋（D-2：
 * 只有工程師看得懂的字要嘛換掉、要嘛當場解釋）。**那一行不要刪。**
 *
 * ⚠ 最後那個 Callout 不要刪（2026-11-17 講師指定）：學員很容易把「它畫出一張圖」
 * 當成「這套流程已經會自己跑了」。怎麼讓它真的跑起來，7-4 最後一頁給過三種做法
 * （你自己當閘門、workflow、/schedule），**這裡只回指，不要重列**。
 *
 * 用色：CopyBlock 自帶 sky，中間那一塊也是 sky，合計一種（A-1）。
 */

/** 一段完整的規劃指令。學員照抄，只換第一行的題目。 */
const PROMPT_PLAN = [
  '我每個月都要做一次這件事：（這裡換成你的工作，一句話就好）。',
  '我想把它排成一套固定的流程，下個月照著跑。',
  '',
  '請照這個順序做，而且先不要動手執行。',
  '',
  '一、先問我問題',
  '一次最多三題，只問會改變流程怎麼排的事：東西從哪裡來、現在在誰手上、',
  '誰驗、多久要交、哪一步做錯很難收回。',
  '我回答完，把你聽到的重講一次給我確認。',
  '',
  '二、確認完再排流程，輸出這五樣',
  '1. 工作節點：每一塊的名字、它要讀誰的什麼、交出什麼',
  '2. 依賴關係：哪幾塊可以同時做、哪幾塊必須排前後（指名哪個產出傳給下一塊）、',
  '   哪裡會因為結果不同而走兩條路',
  '3. 交接與驗收：每一塊一條完成條件，要能用程式判定，或我看一眼就能確認。',
  '   寫不出來的標成「要人看」',
  '4. 失敗怎麼辦：沒過要回報哪些欄位、退回哪一塊、最多重試幾次、',
  '   超過之後停下來等我',
  '5. 要我點頭的地方至少兩個：開工之前一個，交出去之前一個',
  '',
  '三、把這份流程畫成一張 Mermaid 流程圖',
  '條件分支要標出觸發條件，循環要標出停止條件。',
  '',
  '四、以上三步給我看過、我說可以之後，才開始執行。',
].join('\n');

/**
 * Mermaid 的示意。這四行是真的可以貼進支援 Mermaid 的編輯器跑出圖的最小例子，
 * **不要改成虛構的語法**：旁邊那張小圖畫的就是這四行，兩邊要對得起來（A-4 的同一條道理）。
 * 例子用週報的資料檢查，跟這個單元前面那張流程圖同一塊。
 */
const MERMAID_SAMPLE = [
  'flowchart TD',
  '  A[收資料] --> B{資料齊了嗎}',
  '  B -- 否 --> A',
  '  B -- 是 --> C[分析]',
].join('\n');

/** 它交回來之後，你自己要看的三件事。 */
const REVIEW = [
  {
    q: '它問的問題裡，有沒有你也答不出來的',
    a: '那一題就是這件工作真正還沒決定的地方。先去問得出答案的那個人，不要讓它猜一個填進流程裡。',
  },
  {
    q: '條件分支有沒有寫出觸發條件，循環有沒有寫出停止條件',
    a: '「視情況退回」「必要時重試」這種要退回去重寫。寫不出條件的那一條，跑起來就會變成它自己決定。',
  },
  {
    q: '要你點頭的那兩個位置，你還改得動嗎',
    a: '寄出去、付款、對外公開之後才看到，你只能事後補救。點頭要放在還收得回來的那一步。',
  },
];

export default function SlidePlanPrompt() {
  return (
    <SlideLayout
      title="讓 Agent 先規劃流程，再執行工作"
      subtitle="Plan First, Then Run"
      icon={Bot}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <p className="text-slate-300 text-base leading-relaxed">
            我第一次把每週的營運週報交給 AI 規劃，輸入的第一句話是
            <strong className="text-slate-100">「幫我把每週營運週報這件事，排成一套每週照著跑的流程」</strong>。
          </p>
          <p className="text-slate-400 text-base leading-relaxed mt-2">
            它回了一份步驟完整、順序也合理的流程。但是看第二遍會發現，其中有幾項是它自行假設的：
            數字向哪個部門取得、由誰驗收、週一幾點前要交，這些我都沒有說明，它直接填了一個答案進去。
          </p>
          <p className="text-slate-400 text-base leading-relaxed mt-2">
            下面這段指令改變了執行順序：先請它提問，把問到的條件整理成一份規劃讓我確認，
            確認之前不要開始執行。
          </p>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <CopyBlock
            label="規劃流程的指令"
            note="第一行換成你自己的工作，其餘照抄"
            text={PROMPT_PLAN}
            size="xs"
          />
          <div className="mt-3 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Mermaid 是用文字寫出來的流程圖。左邊這四行貼進支援它的筆記軟體或編輯器，
              就會畫成右邊那張圖；手邊沒有工具可以畫的時候，那幾行字本身也讀得懂。
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
              <pre className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                {MERMAID_SAMPLE}
              </pre>
              <div className="flex flex-col items-center">
                <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-1.5 text-slate-200 text-sm">
                  收資料
                </div>
                <ArrowDown aria-hidden="true" size={13} className="text-slate-600 my-1" />
                <div className="rounded-lg border border-sky-500/40 bg-sky-500/5 px-4 py-1.5 text-sky-200 text-sm">
                  資料齊了嗎
                </div>
                <div className="mt-1 grid grid-cols-2 gap-2 w-full max-w-xs">
                  <div className="flex items-center gap-1.5 rounded-lg border border-dashed border-slate-700 bg-slate-900/60 px-3 py-1.5">
                    <CornerDownLeft aria-hidden="true" size={12} className="text-slate-500 shrink-0" />
                    <span className="text-slate-400 text-xs">否：回去收資料</span>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-center">
                    <span className="text-slate-300 text-xs">是：往下分析</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3} className="rounded-2xl border border-sky-500/25 bg-sky-500/5 px-6 py-4">
          <div className="flex items-center gap-2 mb-2.5">
            <SearchCheck aria-hidden="true" size={17} className="text-sky-300 shrink-0" />
            <h3 className="text-sky-300 text-base font-bold">它交回來之後，你自己看這三件事</h3>
          </div>
          <div className="space-y-2">
            {REVIEW.map((r, i) => (
              <div key={r.q} className="flex gap-3 items-start">
                <span className="font-mono text-sm text-slate-500 shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <p className="text-slate-100 text-base leading-relaxed font-bold">{r.q}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{r.a}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <Callout tone="muted" stepIndex={4} label="流程圖排好之後，還缺什麼才會自己跑">
          它交回來的是一張圖跟一份文件，這兩樣是給人看的。
          <strong className="text-slate-300">真的要它每個月自己跑一次，還需要有人按下開始、有地方記著這次跑到哪、
          有人在失敗的時候收到通知。</strong>
          那三種做法前面講 Graph 那一段給過（你自己當閘門、交給 workflow、用排程定時跑），
          先把圖排對，再決定要交給哪一種。
        </Callout>

      </div>
    </SlideLayout>
  );
}
