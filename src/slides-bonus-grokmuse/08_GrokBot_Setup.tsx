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
    head: '第一次登入會有一個主要的 Bot',
    body: '偶爾查一次到貨，用它就夠，不必另外建。',
    },
  {
    icon: Plus,
    head: '常常接到貨查詢，就在左邊按加號',
    body: '另外建一個叫「訂單助理」的 Bot，之後跟出貨有關的事都找它。',
  },
  {
    icon: Inbox,
    head: '先不連訂單系統或通訊軟體',
    body: '把四則模擬訊息直接貼給它，請它判斷能不能答應客人。',
  },
];

const PROMPT = `請擔任訂單助理。今天是週二，客人問這批 30 箱能不能在週五下班前送到。請只讀我接下來貼的訊息，檢查庫存是否足夠、今天出不出得了貨、配送要幾個工作天，以及收件地區會不會多一天。還不能確定的話，請告訴我要問誰、問什麼。只做模擬，不聯絡任何人、不修改系統、不回覆客人。`;

export default function SlideGmGrokSetup() {
  return (
    <SlideLayout title="建立一個專門查到貨的「訂單助理」" subtitle="Grok Bot" icon={Bot}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          去年講 Grok 的時候，示範的是去 X 上面找最近在討論什麼。今天要建的是
          <strong className="text-slate-100">一個只負責到貨查詢的 Bot</strong>。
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
          label="交代工作的時候要寫進去的"
          stepIndex={3}
          footnote="按鈕名稱看方案：桌面版可以選 New Bot，團隊帳號按加號之後選 Create a Bot。以你螢幕上的為準。"
        >
          要檢查哪幾件事、
          <strong className="text-slate-100">不確定的時候要告訴我去問誰</strong>
          ，還有這一輪只做模擬、不聯絡任何人。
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
