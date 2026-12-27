import { Hash, MessageSquare, Server } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 同一個 Team Bot，私訊跟頻道用的不是同一台雲端電腦。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 13、14 頁那幾條（Team Bots 與雲端電腦隔離），
 * 製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **這一頁不用 indigo。** 比的是同一個 Bot 的兩個位置，不是兩個產品，
 * 所以兩格維持灰階，只有結論那一塊上 sky（第 14 頁的 sky／indigo 另有分配）。
 *
 * **「為什麼私訊裡找得到、換到頻道就找不到」是這一頁要解釋的現象**，
 * 不是補充說明。學員真的會撞到，而且撞到的時候會以為是檔案不見了。
 */
const PLACES = [
  {
    icon: MessageSquare,
    where: <>在 Slack 私訊 <Src to="grokTeamBots">Team Bot</Src></>,
    which: '用我自己的 Grok Bot 雲端電腦',
  },
  {
    icon: Hash,
    where: '在大家都在的出貨頻道',
    which: 'Team Bot 用它自己的共用電腦',
  },
];

export default function SlideGmDmOrChannel() {
  return (
    <SlideLayout title="Team Bot 的私訊和頻道，用哪台電腦？" subtitle="Two places" icon={Server}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PLACES.map((p, i) => (
            <AnimatedBlock
              key={p.where}
              stepIndex={i + 1}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center gap-2">
                <p.icon size={16} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="text-base font-bold text-slate-100">{p.where}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.which}</p>
            </AnimatedBlock>
          ))}
        </div>

        <Callout
          tone="focus"
          label="為什麼頻道裡找不到那份檔案"
          stepIndex={3}
          footnote="官方文件寫的是「通常」，但沒有列出例外，實際以你畫面上的為準。另外，管理員特別加給 Team Bot 的共用檔案和服務，其他能用這個 Bot 的同事也可能用得到。"
        >
          私訊裡找得到一份檔案，
          <strong className="text-slate-100">換到頻道可能就找不到</strong>
          ，因為那兩邊用的不是同一台電腦。
        </Callout>

        <AnimatedBlock stepIndex={4} as="p" className="text-base leading-relaxed text-slate-300">
          回到這張單：大家只需要知道這批週五到不到，
          <strong className="text-slate-100">沒有必要把客人的聯絡資料跟報價一起傳給所有人</strong>。
        </AnimatedBlock>

        <SourceFoot links={[SRC.grokTeamBots, SRC.grokTeams]} />
      </div>
    </SlideLayout>
  );
}
