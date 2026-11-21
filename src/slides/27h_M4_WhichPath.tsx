import { Route, ArrowDown, CornerDownLeft } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 單元 7-5「用 Prompt 規劃工作流程」的第一頁，整個單元六頁都是 2026-11 新增。
 *
 * **這一支還沒錄，所以六頁都不掛 `updated` 的日期記號**，理由同 `27g_M4_GraphLayer`
 * 檔頭那一段（A-5）：那個記號的用途是告訴學員「這一頁比你手上的影片新」，
 * 而這一整支根本沒有影片。**錄完之前不要補掛，錄完之後也不用。**
 *
 * ── 這個單元為什麼存在 ────────────────────────────────────────────
 * 前面兩支（Loop 與 Graph）已經把機制教完了。這一支不重教定義，只做一件事：
 * **拿 Prompt 把一件工作規劃成流程**，從拆分、依賴、交接條件一路到人工審核。
 * 六頁各自的職務是：
 *   這一頁   用計時器那個案例建立問題情境：四塊工作該怎麼安排
 *   第二頁   四種流程結構的名字、使用時機與案例
 *   第三頁   營運週報從取資料到寄送的完整流程
 *   第四頁   交接規格的四個欄位，並示範「資料驗證」那一塊的完整規格
 *   第五頁   一段完整的規劃 Prompt，含 Mermaid 與人工確認
 *   第六頁   三個情境的練習，參考答案放講師備註
 *
 * ── 這一頁的職務 ────────────────────────────────────────────
 * 承接計時器專案，把「一次只交一件事」換成「一次四件事」，讓學員自己撞到
 * 那四個要決定的問題。**不要在這裡重講 Loop 與 Graph 的定義**（`27g_M4_GraphLayer`
 * 已經做完），也不要重講四種節點（`27g4_M4_GraphNodes`）。
 *
 * ⚠ 這張圖跟 `27g5_M4_GraphMap` 的全景圖形狀相近，**這是刻意的**（2026-11-17 講師指定）：
 * 那一頁用電商三塊示範 Graph 長什麼樣，這一頁用學員自己做過的計時器專案問
 * 「你會怎麼排」。差別在這一頁的重點是依賴判斷與四個決定，不是介紹節點種類。
 * 要合併兩頁之前先看這一段。
 *
 * ⚠ 測試那一塊掛在需求底下，**不要改成掛在 UI 與功能後面**。測試案例要寫什麼，
 * 看的是驗收條件，不是看別人改完的程式；真正要等三塊的是整合測試。
 * 這條線正是下一頁「哪幾塊可以同時做」的依據。
 *
 * 用色：閘門與人工審核 sky，沒過與通過是 rose／emerald 成對算一種，合計兩種（A-1）。
 */

/** 三塊同時開工的工作。each 的 needs 都是驗收條件，所以它們彼此不用等。 */
const BRANCHES = [
  { name: '改 UI 與 RWD', out: '調整後的樣式檔，與手機尺寸的檢查結果' },
  { name: '檢查計時與狀態邏輯', out: '修正後的功能，與各狀態切換的結果' },
  { name: '補自動化測試', out: '照驗收條件寫出來的測試案例' },
];

/** 四個要決定的問題，這一頁的收尾。 */
const DECISIONS = [
  { q: '哪幾塊可以同時做', a: '三塊的輸入都是驗收條件，誰都不用讀別人的產出，所以可以一起開工。' },
  { q: '哪一塊非等不可', a: '整合測試要三塊的修改都進來才驗得到，它只能排在最後。' },
  { q: '失敗退回哪一塊', a: '看紅字落在樣式還是計時邏輯，退那一塊，另外兩塊不要動。' },
  { q: '誰說可以交', a: '整合測試過了只代表功能沒壞，部署之前還要你看一次。' },
];

export default function SlideWhichPath() {
  return (
    <SlideLayout
      title="一個工作有好幾條路，該怎麼安排？"
      subtitle="Arranging One Job"
      icon={Route}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        {/* 一、銜接：同一個計時器，這次一起交四件事 */}
        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <p className="text-slate-300 text-base leading-relaxed">
            回到計時器那個專案。前面每一輪我們交給 AI 的都是一件事情，不論是加一個功能、跑一次測試，或是修到測試通過為止。
            <strong className="text-slate-100">這次要同時交出四件：改介面與手機版、檢查計時與狀態邏輯、補自動化測試、整合之後驗收。</strong>
          </p>
          <p className="text-slate-400 text-base leading-relaxed mt-2">
            這四件事不會自己排好。誰先動手、誰要等誰做完、哪一塊壞了退回哪裡，都要你先講清楚。
          </p>
        </AnimatedBlock>

        {/* 二、主視覺：四塊工作的依賴 */}
        <AnimatedBlock stepIndex={2} className="rounded-2xl border border-slate-800 bg-slate-950 px-6 py-5">
          <div className="flex flex-col items-center">

            <div className="w-full rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-center">
              <div className="text-slate-100 text-base font-bold">確認需求與驗收條件</div>
              <div className="text-slate-400 text-xs mt-0.5">要改哪些畫面、哪些狀態要正確、哪些檔案不准動</div>
            </div>

            <ArrowDown aria-hidden="true" size={14} className="text-slate-600 my-1.5" />
            <div className="w-full text-center text-slate-500 text-xs mb-1">
              三塊的輸入都是驗收條件，所以可以同時開工
            </div>

            <div className="w-full grid grid-cols-3 gap-3">
              {BRANCHES.map((b) => (
                <div key={b.name} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
                  <div className="text-slate-100 text-sm font-bold text-center">{b.name}</div>
                  <div className="text-slate-500 text-xs text-center mt-1 leading-relaxed">{b.out}</div>
                </div>
              ))}
            </div>

            <ArrowDown aria-hidden="true" size={14} className="text-slate-600 my-1.5" />

            <div className="w-full rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-center">
              <div className="text-slate-100 text-base font-bold">整合：把三邊的修改合起來</div>
              <div className="text-slate-400 text-xs mt-0.5">先講好各自改哪些檔案，碰到同一個檔案的部分留到這裡才合</div>
            </div>

            <ArrowDown aria-hidden="true" size={14} className="text-slate-600 my-1.5" />

            <div className="w-full rounded-xl border border-sky-500/30 bg-sky-500/5 px-5 py-2 text-center">
              <div className="text-sky-300 text-base font-bold">執行整合測試</div>
              <div className="text-slate-400 text-xs mt-0.5">三塊的修改都進來之後，這裡才驗得到</div>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 mt-2">
              <div className="rounded-xl border border-dashed border-rose-500/40 bg-rose-500/5 px-4 py-2">
                <div className="flex items-center gap-1.5">
                  <CornerDownLeft aria-hidden="true" size={13} className="text-rose-300 shrink-0" />
                  <span className="text-rose-300 text-sm font-bold">沒過</span>
                </div>
                <div className="text-slate-400 text-xs mt-0.5">
                  看紅字落在樣式還是計時邏輯，只退那一塊，最多三次
                </div>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-2">
                <div className="text-emerald-300 text-sm font-bold">通過</div>
                <div className="text-slate-400 text-xs mt-0.5">交出成果摘要，等人看過才部署</div>
              </div>
            </div>
          </div>
        </AnimatedBlock>

        {/* 三、四個要決定的問題 */}
        <AnimatedBlock stepIndex={3} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <h3 className="text-slate-100 text-base font-bold mb-3">這張圖要你先回答的四件事</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
            {DECISIONS.map((d, i) => (
              <div key={d.q} className="flex gap-3 items-start">
                <span className="font-mono text-sm text-slate-500 shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <p className="text-slate-100 text-base font-bold">{d.q}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{d.a}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <Callout tone="muted" stepIndex={4}>
          這四題問的都是塊跟塊之間怎麼接，
          <strong className="text-slate-300">所以把每一塊的指令寫得再清楚，也回答不了它們</strong>。
          四題要在開工之前就排出來。做到一半才發現兩塊根本不用等，前面等掉的時間拿不回來。
        </Callout>

      </div>
    </SlideLayout>
  );
}
