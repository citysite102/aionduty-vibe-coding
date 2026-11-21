import { Shapes, ArrowRight, CornerDownLeft } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 單元 7-5 第二頁。2026-11 新增，影片裡還沒有這一段。
 * 單元的職務分工寫在 `27h_M4_WhichPath` 檔頭。
 *
 * ── 這一頁為什麼存在 ────────────────────────────────────────────
 * 前面教過依賴怎麼判斷、哪些能同時做、閘門怎麼分三個去處、重試幾次要設上限，
 * 但**那四件事從來沒有被放在一起當成四種可以挑的形狀**，所以學員排自己的工作時
 * 只想得到一條直線。這一頁補的是名字與形狀，不是機制。
 *
 * ⚠ 四個例子刻意**全部不用寫程式**（週報、三份資料、折扣授權、草稿改格式）。
 * 前一頁用計時器建立問題情境，這一頁換成不用寫程式的題目，兩種學員各接得到一邊。
 * 前面兩支的題目是計時器與字幕檔，那兩個例子這一頁一個都不要用：這一支要讓
 * 不寫程式的學員在自己的工作裡認出這四種形狀。
 *
 * **依賴怎麼判斷不要在這裡重教**（`27g3_M4_GraphDeps` 的「然後」不等於依賴那一段），
 * 這一頁只用一句回指。同理，重試上限在 7-2 教過，循環那一格只寫「一定要有次數」。
 *
 * 圖的要求（CLAUDE.md 圖表那一節）：四個形狀的圖**不要長得一樣**。
 * 循序是一條線、並行是分岔再收攏、條件是一個判斷點分兩條、循環有一條回去的線
 * 而且標著次數上限。畫錯形狀這一頁就白做了。
 *
 * 用色：每一格用 sky 標那個形狀真正的特徵（並行的三格、條件的判斷點、
 * 循環那條回去的線），循序那一格刻意沒有 sky，因為它的特徵就是沒有分岔。
 * 合計一種（A-1）。
 */

/** 並行那一格的三個來源。順序跟第三頁的週報一致，改那一頁要回來對（B-6）。 */
const SOURCES = ['銷售', '流量', '客服'];

export default function SlideFlowShapes() {
  return (
    <SlideLayout
      title="四種流程結構：循序、並行、條件、循環"
      subtitle="Four Ways To Arrange Work"
      icon={Shapes}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* 01 循序 */}
          <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="flex items-baseline gap-2.5 mb-3">
              <span className="font-mono text-xs text-slate-500">01</span>
              <span className="text-slate-100 text-base font-bold">循序</span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">Sequential</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap mb-3">
              {['核對本期數字', '算出增減', '寫結論'].map((s, i, arr) => (
                <div key={s} className="flex items-center gap-2">
                  <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 text-sm">
                    {s}
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight aria-hidden="true" size={14} className="text-slate-600 shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              下一步真的要讀上一步交出來的東西，才排成前後。
              <strong className="text-slate-300">數字還沒核對完，增減算出來也不能用。</strong>
            </p>
          </AnimatedBlock>

          {/* 02 並行 */}
          <AnimatedBlock stepIndex={2} className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="flex items-baseline gap-2.5 mb-3">
              <span className="font-mono text-xs text-slate-500">02</span>
              <span className="text-slate-100 text-base font-bold">並行</span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">Parallel</span>
            </div>

            <div className="flex items-center gap-2.5 mb-3">
              <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 text-sm shrink-0">
                定好期間
              </div>
              <div className="w-4 border-t border-slate-700 shrink-0" />
              <div className="space-y-1.5">
                {SOURCES.map((s) => (
                  <div
                    key={s}
                    className="rounded-lg border border-sky-500/40 bg-sky-500/5 px-3 py-1 text-sky-200 text-sm"
                  >
                    {s}資料
                  </div>
                ))}
              </div>
              <div className="w-4 border-t border-slate-700 shrink-0" />
              <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 text-sm shrink-0">
                合併
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              三份資料誰都不用讀誰，可以同時收，收完才合併。
              <strong className="text-slate-300">前提是它們不會寫到同一個檔案。</strong>
            </p>
          </AnimatedBlock>

          {/* 03 條件 */}
          <AnimatedBlock stepIndex={3} className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="flex items-baseline gap-2.5 mb-3">
              <span className="font-mono text-xs text-slate-500">03</span>
              <span className="text-slate-100 text-base font-bold">條件</span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">Conditional</span>
            </div>

            <div className="flex items-center gap-2.5 mb-3">
              <div className="rounded-lg border border-sky-500/40 bg-sky-500/5 px-3 py-1.5 text-sky-200 text-sm shrink-0">
                折扣幾成
              </div>
              <div className="w-4 border-t border-slate-700 shrink-0" />
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-500 w-20 shrink-0">在授權內</span>
                  <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-slate-200 text-sm">
                    直接出報價
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-500 w-20 shrink-0">超過授權</span>
                  <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-slate-200 text-sm">
                    停下來等主管
                  </div>
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              同一塊做完之後，結果會有兩種，後面就分兩條路。
              <strong className="text-slate-300">兩條路各自要走去哪，都要寫出來。</strong>
            </p>
          </AnimatedBlock>

          {/* 04 循環 */}
          <AnimatedBlock stepIndex={4} className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-4">
            <div className="flex items-baseline gap-2.5 mb-3">
              <span className="font-mono text-xs text-slate-500">04</span>
              <span className="text-slate-100 text-base font-bold">循環</span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">Loop</span>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                {['改草稿', '照格式檢查'].map((s, i, arr) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 text-sm">
                      {s}
                    </div>
                    {i < arr.length - 1 && (
                      <ArrowRight aria-hidden="true" size={14} className="text-slate-600 shrink-0" />
                    )}
                  </div>
                ))}
                <ArrowRight aria-hidden="true" size={14} className="text-slate-600 shrink-0" />
                <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-slate-200 text-sm">
                  過了就送審
                </div>
              </div>
              <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-dashed border-sky-500/40 bg-sky-500/5 px-3 py-1.5">
                <CornerDownLeft aria-hidden="true" size={14} className="text-sky-300 shrink-0" />
                <span className="text-sky-200 text-sm">沒過就回到改草稿，最多三次</span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              同一塊自己修到好。
              <strong className="text-slate-300">沒有次數上限的循環會一直跑下去</strong>，
              所以上限跟條件要一起寫。
            </p>
          </AnimatedBlock>

        </div>

        <Callout tone="muted" stepIndex={5}>
          一張流程通常四種都有。以週報為例：主線是一步接一步做下去（循序），
          開頭三份資料分出去同時收（並行），中間檢查完分兩條路（條件），
          草稿那一塊自己來回改幾次（循環）。
          <span className="block mt-2">
            要判斷兩塊有沒有先後，問一句就夠：
            <strong className="text-slate-300">B 要用到 A 做出來的哪一樣東西？</strong>
            講得出那樣東西（草稿要用分析算出來的數字），B 就排在 A 後面；
            講不出來（銷售數字跟客服數字誰都用不到對方），兩塊可以一起做。
          </span>
        </Callout>

      </div>
    </SlideLayout>
  );
}
