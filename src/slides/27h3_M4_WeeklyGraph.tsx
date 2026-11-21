import type React from 'react';
import { GitMerge, ArrowDown, ArrowRight, CornerDownLeft } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';

/**
 * 單元 7-5 第三頁。2026-11 新增，影片裡還沒有這一段。
 * 單元的職務分工寫在 `27h_M4_WhichPath` 檔頭。
 *
 * ── 這一頁的職務 ────────────────────────────────────────────
 * 整個單元唯一一張完整的流程圖，而且題目是不用寫程式的工作。
 * 上半是現在的做法（一條直線，每一步都等人推），下半是同一件事排成流程。
 *
 * **這張圖的形狀刻意跟 `27g5_M4_GraphMap` 的全景圖一樣**（分出去、合併、閘門、
 * 三個去處），因為最後那張對照表就是要讓學員看出那兩件事是同一個形狀。
 * 要改這一頁的形狀，先看那一頁（B-6）。
 *
 * ⚠ 三件不要刪的：
 *   1. **資料檢查是一個閘門，不是一個步驟。** 缺漏的時候要退回那一個來源，
 *      而不是三個來源全部重收，也不是直接拿不完整的資料去生報告。
 *   2. **寄送之前要人點頭。** 週報會寄給主管，寄出去就收不回來，
 *      這正是 7-2 那五道邊界裡「要你點頭的動作」。
 *   3. **對照表不要拿掉。** 不寫程式的學員認得週報那一邊，認不出計時器那一邊，
 *      兩欄並排才看得出兩件事排起來是同一套東西。
 *
 * 週報這個題目跟 7-2〈交代一輪工作的五個步驟〉右欄那個行銷週報是同一條線：
 * 那一輪算的是「匯出檔已經在手上」之後的一塊，這一頁把拿資料與審閱都排進來。
 * **改那一頁的週報例子要回來看這一頁。**
 *
 * 用色：閘門與人工審閱 sky，通過與退回是 emerald／rose 成對算一種，合計兩種（A-1）。
 * 左邊那幾個形狀標籤走 `text-xs`，那是圖表註記不是內文（A-4）。
 */

/** 三個來源，彼此不用讀誰的東西。順序跟第二頁並行那一格一致（B-6）。 */
const SOURCES = [
  { name: '銷售資料', out: '營收、訂單數、客單價' },
  { name: '流量資料', out: '訪客、轉換率、流量來源' },
  { name: '客服資料', out: '客訴件數、退款、常見問題' },
];

/** 現在的做法，五步一條直線。 */
const MANUAL = ['跟三個部門要數字', '看銷售與流量', '找出異常', '寫報告與建議', '寄給主管'];

/** 同一套東西，兩邊各自長什麼樣。 */
const MAPPING = [
  { dev: 'UI、功能、測試三塊同時做', ops: '銷售、流量、客服三份資料同時收' },
  { dev: '合併之後的整合測試', ops: '資料檢查：期間、缺漏、指標定義' },
  { dev: '只退回沒過的那一塊', ops: '只退回缺漏的那一個來源' },
  { dev: '部署之前要你點頭', ops: '寄出之前要主管點頭' },
];

/** 流程圖左邊那一欄的形狀標籤。 */
function ShapeTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-widest text-slate-500 w-20 shrink-0 text-right">
      {children}
    </span>
  );
}

export default function SlideWeeklyGraph() {
  return (
    <SlideLayout
      title="實作拆解：一份營運週報如何變成 Graph？"
      subtitle="From a Straight Line to a Graph"
      icon={GitMerge}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        {/* 一、現在的做法 */}
        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <h3 className="text-slate-100 text-base font-bold mb-3">每週一那份營運週報，現在是這樣做的</h3>
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {MANUAL.map((s, i, arr) => (
              <div key={s} className="flex items-center gap-2">
                <div className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-slate-200 text-sm">
                  {s}
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight aria-hidden="true" size={14} className="text-slate-600 shrink-0" />
                )}
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-base leading-relaxed">
            五步排成一條線，每一步都要你回來推一次。
            中間「寫報告」那一步丟給 AI 就做得動，
            <strong className="text-slate-200">但一週下來最花時間的是前面跟三個部門要數字，
            以及後面一個一個對數字。</strong>
          </p>
        </AnimatedBlock>

        {/* 二、排成流程 */}
        <AnimatedBlock stepIndex={2} className="rounded-2xl border border-slate-800 bg-slate-950 px-6 py-5">
          <div className="space-y-1.5">

            {/* 三個來源：並行 */}
            <div className="flex items-start gap-4">
              <ShapeTag>並行</ShapeTag>
              <div className="grid grid-cols-3 gap-3 flex-1">
                {SOURCES.map((s) => (
                  <div key={s.name} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
                    <div className="text-slate-100 text-sm font-bold text-center">{s.name}</div>
                    <div className="text-slate-500 text-xs text-center mt-1 leading-relaxed">{s.out}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ShapeTag> </ShapeTag>
              <div className="flex-1 flex justify-center">
                <ArrowDown aria-hidden="true" size={14} className="text-slate-600" />
              </div>
            </div>

            {/* 閘門 */}
            <div className="flex items-start gap-4">
              <ShapeTag>條件</ShapeTag>
              <div className="flex-1 rounded-xl border border-sky-500/30 bg-sky-500/5 px-5 py-2 text-center">
                <div className="text-sky-300 text-base font-bold">資料檢查</div>
                <div className="text-slate-400 text-xs mt-0.5">
                  三份是同一個期間嗎　有沒有缺漏　同一個指標是同一套算法嗎　有沒有明顯異常
                </div>
              </div>
            </div>

            {/* 兩個去處 */}
            <div className="flex items-stretch gap-4">
              <ShapeTag> </ShapeTag>
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-dashed border-rose-500/40 bg-rose-500/5 px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <CornerDownLeft aria-hidden="true" size={13} className="text-rose-300 shrink-0" />
                    <span className="text-rose-300 text-sm font-bold">缺漏或對不上</span>
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">
                    退回缺的那一個來源補齊，另外兩份不用重收
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-2">
                  <div className="text-emerald-300 text-sm font-bold">三份都齊了</div>
                  <div className="text-slate-400 text-xs mt-0.5">往下走，進到分析</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ShapeTag> </ShapeTag>
              <div className="flex-1 flex justify-center">
                <ArrowDown aria-hidden="true" size={14} className="text-slate-600" />
              </div>
            </div>

            {/* 分析與撰寫：循序 */}
            <div className="flex items-start gap-4">
              <ShapeTag>循序</ShapeTag>
              <div className="flex-1 flex items-stretch gap-2">
                <div className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-center">
                  <div className="text-slate-100 text-sm font-bold">分析指標變化</div>
                  <div className="text-slate-500 text-xs mt-0.5">哪些數字動了、動多少</div>
                </div>
                {/* 分析完成才寫得了草稿，這條箭頭是這一段唯一的依賴，不要拿掉 */}
                <ArrowRight aria-hidden="true" size={14} className="text-slate-600 self-center shrink-0" />
                <div className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-center">
                  <div className="text-slate-100 text-sm font-bold">寫成週報草稿</div>
                  <div className="text-slate-500 text-xs mt-0.5">讀分析的結果，事實與推論分開寫</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ShapeTag> </ShapeTag>
              <div className="flex-1 flex justify-center">
                <ArrowDown aria-hidden="true" size={14} className="text-slate-600" />
              </div>
            </div>

            {/* 人工審閱 */}
            <div className="flex items-start gap-4">
              <ShapeTag>要人點頭</ShapeTag>
              <div className="flex-1 rounded-xl border border-sky-500/30 bg-sky-500/5 px-5 py-2 text-center">
                <div className="text-sky-300 text-base font-bold">你或主管審閱</div>
                <div className="text-slate-400 text-xs mt-0.5">
                  數字跟來源對得上嗎　結論有證據嗎　推論有標出來嗎
                </div>
              </div>
            </div>

            <div className="flex items-stretch gap-4">
              <ShapeTag>循環</ShapeTag>
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-dashed border-rose-500/40 bg-rose-500/5 px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <CornerDownLeft aria-hidden="true" size={13} className="text-rose-300 shrink-0" />
                    <span className="text-rose-300 text-sm font-bold">要改</span>
                  </div>
                  <div className="text-slate-400 text-xs mt-0.5">回到草稿那一塊，最多兩次</div>
                </div>
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-2">
                  <div className="text-emerald-300 text-sm font-bold">通過</div>
                  <div className="text-slate-400 text-xs mt-0.5">這一步才寄出去</div>
                </div>
              </div>
            </div>

          </div>
        </AnimatedBlock>

        {/* 三、兩邊的對照 */}
        <AnimatedBlock stepIndex={3} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <h3 className="text-slate-100 text-base font-bold mb-3">同一套排法，兩種工作</h3>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-2 gap-6 pb-2 border-b border-slate-800 font-mono text-xs text-slate-500">
                <span>計時器那種開發工作</span>
                <span>每週的營運週報</span>
              </div>
              {MAPPING.map((m) => (
                <div
                  key={m.ops}
                  className="grid grid-cols-2 gap-6 py-2 border-b border-slate-800/70 last:border-0 items-baseline"
                >
                  <span className="text-slate-400 text-sm leading-relaxed">{m.dev}</span>
                  <span className="text-slate-200 text-sm leading-relaxed">{m.ops}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedBlock>

      </div>
    </SlideLayout>
  );
}
