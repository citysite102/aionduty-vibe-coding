import { Users2, Split, Share2 } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 兩種不同的需求：建好幾個 Bot 分工，跟跟同事共用同一個 Bot。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 13 頁那四條，製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **這一頁刻意不用 sky／indigo 成對。** 兩邊都是 Grok Bot 自己的功能，
 * 不是兩個產品在對照，上色會讓人以為其中一邊是建議做法。分組靠 icon（A-1）。
 *
 * **第一張卡不要再講一次「一張單拆成三件事」**，那是 `12b_Multi_Agents` 整頁在演的東西（B-5）。
 * 這一頁的第一張卡講的是另一個維度：好幾張單同時在跑。
 */
const NEEDS = [
  {
    icon: Split,
    head: '十幾張單同時在跑，每一張都要有人追進度',
    body: '剛才那是一張單拆成三件事。這裡是每一張單各有一個 Bot 跟著，我只跟主要的那一個對話。',
  },
  {
    icon: Share2,
    head: '我休假，客服同事也要查進度',
    body: '這時候才會用到 Team Bot，讓有權限的同事用同一個 Bot。共用的是助理，私訊還是各自的，所以結果要放回出貨頻道。',
  },
];

export default function SlideGmMultiOrTeam() {
  return (
    <SlideLayout title="我需要多個 Bot，還是需要和同事共用？" subtitle="Bots & Team Bots" icon={Users2}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {NEEDS.map((n, i) => (
            <AnimatedBlock
              key={n.head}
              stepIndex={i + 1}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center gap-2">
                <n.icon size={16} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="text-base font-bold text-slate-100">{n.head}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{n.body}</p>
            </AnimatedBlock>
          ))}
        </div>

        <Callout
          tone="muted"
          label="用 Team Bot 之前"
          stepIndex={3}
          footnote="在 Slack 裡輸入個人的 @Bot 可能叫來各自的 Bot，示範時確認選到的是指定的那一個 Team Bot。"
        >
          <Src to="grokTeamBots">Team Bot</Src> 需要 Team 或 Enterprise 方案。
        </Callout>

        <SourceFoot
          links={[SRC.grokBot10, SRC.grokTeamBots, SRC.grokChangelog, SRC.grokChat]}
          secondhand="Gary Chen 的教學影片（20:43 群組對話與權限）"
        />
      </div>
    </SlideLayout>
  );
}
