import { PackageCheck, Check } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';

/**
 * 第二次更新：30 箱今天就備好，趕得上 16:00 截單，四個條件這才全部對上。
 *
 * 這一頁是模擬案例，沒有外部事實，所以不掛 `SourceFoot`（見 `_Source.tsx`）。
 *
 * **四列核對表的數字要跟 `02`、`09`、`10` 與附錄對得起來**，改其中一頁就要回來對一次。
 * 到貨那一列的推算是：今天（週二）出貨 ＋ 兩個工作天 ＝ 週四，收件地區多一天 ＝ 週五。
 *
 * **「來回追了幾次不用寫給客人」這一句是這一頁的重點**，不要刪。
 * 它是整個單元的收斂方向：客人要的是結果，中間的追問過程留在自己這邊（`17`）。
 */
const CHECKS = [
  { who: '庫存', detail: '這個品項 30 箱有現貨' },
  { who: '備貨', detail: '今天 15:00 前備好' },
  { who: '出貨', detail: '趕得上今天 16:00 截單' },
  { who: '到貨', detail: '兩個工作天，收件地區加一天，週五' },
];

const PROMPT = `倉庫更正「30 箱今天 15:00 前就備好，趕得上 16:00 截單。」請重新核對所有條件。都符合就只擬一段給客人的回覆，停止追問。請勿送出。`;

export default function SlideGmUpdateConfirmed() {
  return (
    <SlideLayout title="「30 箱今天備好，趕得上截單」" subtitle="Update 2" icon={PackageCheck}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CHECKS.map((c) => (
            <div
              key={c.who}
              className="flex items-baseline gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3"
            >
              <Check size={15} className="translate-y-0.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-sm font-bold text-slate-100">{c.who}</span>
              <span className="ml-auto text-sm text-slate-300">{c.detail}</span>
            </div>
          ))}
        </AnimatedBlock>

        <Callout tone="focus" label="這段回覆要寫什麼" stepIndex={2}>
          客人只需要知道
          <strong className="text-slate-100">週五會到，還有出貨單號什麼時候給他</strong>。
          跟倉庫、出貨組來回追的那幾次，不用寫給他。
        </Callout>

        <AnimatedBlock stepIndex={3}>
          <CopyBlock label="示範文字" note="條件都符合，只擬回覆、不送出" text={PROMPT} size="xs" />
        </AnimatedBlock>
      </div>
    </SlideLayout>
  );
}
