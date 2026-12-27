import { KeyRound, UserRound, Bot, CreditCard, DoorOpen, Hash } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, SRC } from './_Source';

/**
 * 開始使用的條件：帳號、方案、要先接什麼。
 *
 * **2026-12-27 新增（學員 agent 第 3 輪）。** 他的原話是：整疊叫他建 Bot、存 Skill、
 * 設 Routine，有十段可以複製的文字，但「**沒有一個地方可以貼**」。
 * 22 頁預設讀者已經坐在產品前面，而他是回頭翻講義的人，翻完沒有辦法開始。
 * 他把這一條列為比任何一句文案都嚴重的問題，**所以這一頁不要為了縮短整疊把它拿掉。**
 *
 * **最後查證：2026-12-27**，逐條抄自官方頁（C-1）：
 *   Muse 台灣　zh-tw.facebook.com：「Muse 即日起在台灣推出，可透過 iOS 或 Android App，
 *              以及官方網站 Muse.ai 使用。」「多數日常功能可免費使用，另有付費訂閱方案。」
 *              **官方沒有公布價格**，所以畫面上也不要寫數字。
 *   Team Bot　 docs.grok.com/grok-bot/team-bots：「a Team or Enterprise plan and at least
 *              one other person on your team」。同一頁**沒有寫**個人方案的價格，
 *              也**沒有寫**可以建幾個 Bot 的上限，所以畫面上寫「文件沒有寫」，不要自己填。
 *   Slack　　　docs.grok.com/grok-bot/routine-triggers：「For Slack, invite the Grok Build
 *              app to the channel, or the Bot itself if it has its own Slack app;
 *              without it, the trigger never runs.」
 *
 * **「文件沒有寫」這幾個字要留著。** 寫「依方案而定」會讓讀者以為是他沒找到；
 * 寫明官方沒寫，他才知道要去問業務而不是繼續翻文件。
 */
const SIDES = [
  {
    icon: UserRound,
    name: 'Meta Muse',
    mine: true,
    rows: [
      { icon: DoorOpen, k: '怎麼開', v: 'iOS 或 Android App，也可以用官網 muse.ai。台灣已經開放。' },
      { icon: CreditCard, k: '費用', v: '多數日常功能免費，另外有付費訂閱方案。官方沒有公布價格。' },
      { icon: Hash, k: '要先連什麼', v: '一開始不用。要它看行事曆或 Instagram 收藏時，一個 app 一條權限分開給。' },
    ],
  },
  {
    icon: Bot,
    name: 'Grok Bot',
    mine: false,
    rows: [
      { icon: DoorOpen, k: '怎麼開', v: '登入就有一個主要的 Bot。左邊有沒有加號，就是你這個方案建不建得了專責的 Bot。' },
      {
        icon: CreditCard,
        k: '費用',
        v: '個人方案的價格、免費方案能不能建 Bot，官方文件都沒有寫。Team Bot 另外要 Team 或 Enterprise 方案，而且團隊裡至少要有另一個人。',
      },
      {
        icon: Hash,
        k: '要先連什麼',
        v: '要讓 Routine 讀 Slack，得先把 Grok Build 的 app 邀進那個頻道，沒有邀進去觸發就不會跑。公司的 Slack 多半要工作區管理員才裝得了 app。',
      },
    ],
  },
];

export default function SlideGmSetup() {
  return (
    <SlideLayout title="兩個工具各自要什麼帳號與方案" subtitle="Before you start" icon={KeyRound}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SIDES.map((s, i) => (
            <AnimatedBlock
              key={s.name}
              stepIndex={i + 1}
              className={`rounded-xl border p-5 ${
                s.mine ? 'border-sky-500/30 bg-sky-500/10' : 'border-indigo-500/30 bg-indigo-500/10'
              }`}
            >
              <div className="flex items-center gap-2 border-b border-slate-100/10 pb-2">
                <s.icon
                  size={16}
                  className={`shrink-0 ${s.mine ? 'text-sky-300' : 'text-indigo-300'}`}
                  aria-hidden="true"
                />
                <span className={`text-base font-bold ${s.mine ? 'text-sky-100' : 'text-indigo-100'}`}>
                  {s.name}
                </span>
              </div>
              <dl className="mt-3 space-y-2.5">
                {s.rows.map((r) => (
                  <div key={r.k} className="flex gap-2.5">
                    <dt className="flex w-24 shrink-0 items-start gap-1.5 text-sm font-bold text-slate-200">
                      <r.icon size={14} className="mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
                      {r.k}
                    </dt>
                    <dd className="text-sm leading-relaxed text-slate-300">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </AnimatedBlock>
          ))}
        </div>

        <Callout tone="warn" label="價格與開放地區會改" stepIndex={3}>
          <strong className="text-slate-100">要報價給主管之前，先回官方頁確認一次</strong>
          。這一頁沒有任何價格，不要拿它當報價依據。
        </Callout>

        <SourceFoot
          links={[SRC.museTaiwan, SRC.grokTeamBots, SRC.grokTriggers]}
          checked="2026-12-27"
        />
      </div>
    </SlideLayout>
  );
}
