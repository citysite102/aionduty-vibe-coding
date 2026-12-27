import { Package, AlertTriangle } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { AskFirst } from '../components/AskFirst';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';

/**
 * 第一次更新：「30 箱都有現貨」，但明天早上才備好，而這個地區要多一天。
 *
 * 這一頁是模擬案例，沒有外部事實，所以不掛 `SourceFoot`（見 `_Source.tsx`）。
 *
 * **日期軸的百分比是算出來的，不要手調到「看起來比較順」。**
 * 軸是週二（今天）到週六，五格四段，一天 25%：
 *   客人要的期限  週二 → 週五  左 0%、寬 75%
 *   這批的實際到貨 週二 → 週六  左 0%、寬 100%
 *   差的那一天    週五 → 週六  左 75%、寬 25%
 * 推算鏈是：明天（週三）出貨 ＋ 兩個工作天 ＝ 週五，收件地區再多一天 ＝ 週六。
 * **改任何一個條件，三條都要重算，`PROMPT` 與 `11`、`19` 的驗收表也要一起改**（A-4）。
 *
 * 差的那一天是這一頁唯一的 amber，`Callout` 的 warn 跟它是同一個語意，不算兩色。
 */
const AXIS = ['週二', '週三', '週四', '週五', '週六'];

const PROMPT = `倉庫更新「30 箱都有現貨，明天早上備好。」請沿用上面的訂單條件，說明現在能不能答應週五前送達，並列出需要再問的事項。`;

export default function SlideGmUpdateHalfHour() {
  return (
    <SlideLayout title="「30 箱都有現貨，明天早上備好」" subtitle="Update 1" icon={Package}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">
          <div className="flex items-center gap-2">
            <Package size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold text-slate-200">倉庫</span>
            <span className="ml-auto font-mono text-xs text-slate-600">模擬訊息</span>
          </div>
          <p className="mt-2 text-base leading-relaxed text-slate-200">
            「30 箱<strong className="text-slate-100">都有現貨</strong>，明天早上備好。」
          </p>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <AskFirst note="看到「都有現貨」，可以回客人了嗎？" />
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          {/*
            頭尾兩個刻度靠邊對齊，中間三個置中。全部用 -translate-x-1/2 的話，
            週二會凸出容器左邊、週六會被右邊切掉一半。
          */}
          <div className="relative mb-2 h-4">
            {AXIS.map((t, i) => {
              const last = i === AXIS.length - 1;
              return (
                <span
                  key={t}
                  className={`absolute font-mono text-xs text-slate-600 ${
                    i === 0 || last ? '' : '-translate-x-1/2'
                  }`}
                  style={last ? { right: 0 } : { left: `${i * 25}%` }}
                >
                  {t}
                  {i === 0 && '（今天）'}
                </span>
              );
            })}
          </div>

          <div className="space-y-3">
            <div>
              <div className="mb-1 text-xs text-slate-500">客人要的期限</div>
              <div className="relative h-7 rounded bg-slate-950">
                <div
                  className="absolute top-0 flex h-7 items-center justify-center rounded border border-sky-500/40 bg-sky-500/20"
                  style={{ left: '0%', width: '75%' }}
                >
                  <span className="font-mono text-xs text-sky-200">週五下班前</span>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-1 text-xs text-slate-500">明天才備好，實際到貨</div>
              <div className="relative h-7 rounded bg-slate-950">
                <div
                  className="absolute top-0 flex h-7 items-center justify-center rounded border border-slate-600 bg-slate-700/50"
                  style={{ left: '0%', width: '75%' }}
                >
                  <span className="font-mono text-xs text-slate-300">週三出貨，兩個工作天</span>
                </div>
                <div
                  className="absolute top-0 flex h-7 items-center justify-center rounded border border-amber-500/50 bg-amber-500/15"
                  style={{ left: '75%', width: '25%' }}
                >
                  <span className="font-mono text-xs text-amber-200">多一天</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedBlock>

        <Callout tone="warn" icon={AlertTriangle} label="週五到不了" stepIndex={4}>
          明天早上備好，代表週三才出得去。兩個工作天是週五，
          <strong className="text-slate-100">這個收件地區再多一天，實際上是週六</strong>
          ，所以這一則還不能拿來回客人。
        </Callout>

        <AnimatedBlock stepIndex={5}>
          <CopyBlock label="示範文字" note="拿這一則測訂單助理，看它有沒有算到多的那一天" text={PROMPT} size="xs" />
        </AnimatedBlock>
      </div>
    </SlideLayout>
  );
}
