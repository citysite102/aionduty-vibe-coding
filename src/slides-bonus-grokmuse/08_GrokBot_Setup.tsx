import { Bot, Plus, Inbox } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { LiveDemo } from '../components/LiveDemo';
import { SourceFoot, SRC } from './_Source';

/**
 * Grok Bot 的第一次示範：建一個專門處理到貨查詢的「訂單助理」。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 8 頁那四條，製作時沒有重新開過（見 `_Source.tsx`）。
 * Gary Chen 那一支教學影片拿來當示範順序的參考，操作名稱以官方文件為準，
 * 所以它掛在二手來源那一欄。
 *
 * **2026-12-27 補上「它不會知道你的庫存」（講師）。** 他的原話是「我有點看不懂為什麼要用
 * Grok Bot，然後像是這種資訊為什麼 Grok 會知道呀」。前幾版從頭到尾沒有回答這一題：
 * 畫面上寫著「倉庫還有沒有 30 箱」「今天的截單趕不趕得上」，讀起來像 Bot 會去查，
 * 但這一疊刻意不連任何系統，它讀得到的只有貼進去的四則訊息。
 * **這一段不要刪掉改成賣點**，不然整個工作案例的前提就是假的。
 * 它真正做的事寫在那個 `Callout`：核對、指出還缺誰，而不是去知道。
 * 連進系統才會自己去看，那一步在 `12_Skill_Routine` 與 `19_Appendix`。
 *
 * **「偶爾查一次，用主要的 Bot 就可以」這一句要留著。** 少了它，
 * 整頁會變成在教每個人都去開第二個 Bot，而大部分學員根本用不到。
 *
 * **介面名稱在不同方案下不一樣**（桌面版的 New Bot、團隊帳號按加號之後的
 * Create a Bot），這種「有幾個選項、叫什麼名字」的事以實機為準（C-3），
 * 所以寫在 footnote 讓學員對得上自己的畫面，不要只寫其中一種。
 */
const STEPS = [
  {
    icon: Bot,
    head: '方案到 Premium 以上，登入就有一個主要的 Bot',
    body: '偶爾查一次到貨，用它就夠，不必另外建。Free 與 Plus 沒有這個 Bot。',
    },
  {
    icon: Plus,
    head: '常常接到貨查詢，就在左邊按加號',
    body: '另外建一個叫「訂單助理」的 Bot，之後跟出貨有關的事都找它。',
  },
  {
    icon: Inbox,
    head: '先不連訂單系統或通訊軟體',
    body: '把四則模擬訊息直接貼給它。這一輪要確認的是它會不會算，不是它查得多快。',
  },
];

const PROMPT = `請擔任訂單助理。今天是週二，客人問這批 30 箱能不能在週五下班前送到。請只讀我接下來貼的訊息，檢查庫存是否足夠、今天出不出得了貨、配送要幾個工作天，以及收件地區會不會多一天。還不能確定的話，請告訴我要問誰、問什麼。只做模擬，不聯絡任何人、不修改系統、不回覆客人。`;

export default function SlideGmGrokSetup() {
  return (
    <SlideLayout title="建立一個專門查到貨的「訂單助理」" subtitle="Grok Bot" icon={Bot}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          去年講 Grok 的時候，示範的是去 X 上面找最近在討論什麼。今天要建一個只負責到貨查詢的 Bot。
          先說清楚一件事：
          <strong className="text-slate-100">它不會知道你的庫存</strong>
          ，它讀得到的只有你貼給它的，或你之後授權它連進去的系統。
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <LiveDemo kind="browser" note="建完之後左邊會多一個可以點的 Bot" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {STEPS.map((s, i) => (
              <div key={s.head} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-600">0{i + 1}</span>
                  <s.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm font-bold text-slate-200">{s.head}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.body}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <Callout
          tone="focus"
          label="那它到底幫你做什麼"
          stepIndex={3}
          footnote="要它自己去看而不是等你貼，得把它接進訂單系統或出貨頻道，那是後面 Routine 在做的事。按鈕名稱看方案：桌面版可以選 New Bot，團隊帳號按加號之後選 Create a Bot。"
        >
          四個人都回了之後，拿客人要的那個條件回頭核對一次，
          <strong className="text-slate-100">講出還差哪一個、該去問誰</strong>
          。一張單自己對比較快；它划得來的地方是同一類的單一直來。
        </Callout>

        <AnimatedBlock stepIndex={4}>
          <CopyBlock label="示範文字" note="可以貼到 Grok Bot 的對話框" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot
          links={[SRC.grokBotIntro, SRC.grokBotDocs, SRC.grokBotPrimary]}
          secondhand="Gary Chen 的教學影片（02:34 建立 Bot），操作名稱以官方文件為準"
        />
      </div>
    </SlideLayout>
  );
}
