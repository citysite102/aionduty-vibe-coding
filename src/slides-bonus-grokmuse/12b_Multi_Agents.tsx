import { Share2, Bot, Package, Truck, Headset } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { SourceFoot, SRC } from './_Source';

/**
 * Grok Bot 的多個 Bot 協作：主要的 Bot 分派給三個專責 Bot，它們在同一個群組裡對話。
 *
 * **2026-12-27 新增（講師）。** 這件事原本只有 `13_Multi_Or_Team` 第一張卡的一句話，
 * 但它是 Grok Bot 跟單一對話框最大的差別，一句話帶過等於沒講。
 * 這一頁用同一張訂單把它演一次，`13` 那一頁才回到「要不要跟同事共用」。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 13 頁那幾條（Grok Bot 1.0 的共用與追蹤、群組對話），
 * 製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **三個專責 Bot 的分工要互相不重疊。** 三個都去查庫存就不是分工，是重工；
 * 畫面上這三塊分別是「有沒有貨」「幾天到」「客人收不收」，彼此拿不到對方的答案。
 *
 * **最後那一句「一個就夠的時候不要拆」要留著。** 這一頁很容易被讀成「越多 Bot 越好」，
 * 而前面那張單從頭到尾只用了一個。
 */
const WORKERS = [
  { icon: Package, name: '庫存 Bot', ask: '120 箱湊不湊得齊？', from: '要的是本倉與其他倉的庫存表' },
  { icon: Truck, name: '物流 Bot', ask: '分兩批送，各幾天到？', from: '要的是配送天數與地區加天的表' },
  { icon: Headset, name: '客服 Bot', ask: '客人接不接受分批？', from: '要的是這個客人過去的往來紀錄' },
];

const PROMPT = `客人把這批從 30 箱加到 120 箱，仍然要週五前到。請分成三件事同時查：一、120 箱湊不湊得齊，不夠的話差多少。二、如果分兩批送，各自幾天到。三、過去這個客人接不接受分批到貨。三邊查完再彙整成一句判斷，缺資料就列出要問誰。只做模擬，不聯絡任何人、不回覆客人。`;

export default function SlideGmMultiAgents() {
  return (
    <SlideLayout title="一張急單三件事，三個 Bot 分頭查" subtitle="Multi-Bot" icon={Share2}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-3">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          客人把這批從 30 箱加到 120 箱，交期不變。
          <strong className="text-slate-100">這時候有三件事要確認，而且誰都不用等誰的答案</strong>
          ，一件一件問只會把時間拖長。
        </AnimatedBlock>

        <AnimatedBlock
          stepIndex={2}
          className="flex items-center gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-3"
        >
          <Bot size={18} className="text-sky-300 shrink-0" aria-hidden="true" />
          <span className="text-base font-bold text-sky-100">主要的 Bot</span>
          <span className="text-sm text-slate-300">只有它跟我對話，把這張單拆成三件事，派給我先建好的三個專責 Bot。</span>
        </AnimatedBlock>

        {/*
          分派那一段要看得出來是一條線。原本只放一個轉角箭頭的 icon，
          縮到 18px 之後在深底上幾乎看不見，讀起來像上下兩塊沒有關係的卡片。
        */}
        <AnimatedBlock stepIndex={3} className="flex flex-col items-center">
          <span aria-hidden="true" className="h-3 w-px bg-slate-700" />
          <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-0.5 font-mono text-xs text-slate-500">
            分派
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-slate-700" />
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {WORKERS.map((w) => (
            <div key={w.name} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-2">
                <w.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-200">{w.name}</span>
              </div>
              <p className="mt-2 text-sm font-bold leading-relaxed text-slate-100">{w.ask}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">{w.from}</p>
            </div>
          ))}
        </AnimatedBlock>

        <AnimatedBlock
          stepIndex={4}
          className="rounded-xl border border-slate-800 bg-slate-950 px-5 py-3 text-sm leading-relaxed text-slate-300"
        >
          三個 Bot 在 Grok Bot 的同一個群組裡交接，
          <strong className="text-slate-100">主要的 Bot 把三邊的答案併成一句判斷回給我</strong>
          ：90 箱今天出得掉，剩下 30 箱要從別的倉調過來，客人過去接受過分批。
          <span className="mt-2 block text-sm text-slate-400">
            這三個 Bot 一樣只讀得到你給它的東西。上面這一句是把三份模擬資料併起來的結果，
            <strong className="text-slate-200">不是它自己去倉庫查的</strong>
            。要它自己去查，得先把對應的系統接給每一個 Bot。
          </span>
        </AnimatedBlock>

        <Callout tone="warn" label="什麼時候不用拆" stepIndex={5}>
          前面那張 30 箱的單只要核對時間，
          <strong className="text-slate-100">一個 Bot 就夠</strong>
          。官方文件的建議是一段工作只指定一個 Bot：同時派下去，它們會各做一次同樣的事。拆開之後，確認三邊沒有互相矛盾的那一步要你自己做。
        </Callout>

        <AnimatedBlock stepIndex={6}>
          <CopyBlock label="示範文字" note="一次交代三件事，請它分頭查再彙整" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot
          links={[SRC.grokBot10, SRC.grokChat, SRC.grokBotDocs]}
          secondhand="Gary Chen 的教學影片（05:20 多個 Bot 的分工、20:43 群組對話與權限）"
        />
      </div>
    </SlideLayout>
  );
}
