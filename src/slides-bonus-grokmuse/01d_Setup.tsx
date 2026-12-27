import { KeyRound, UserRound, Bot, CreditCard, DoorOpen, Hash } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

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
 *   方案價格　 docs.grok.com/x-subscription/pricing：Free 0、Plus 8、Premium 30、
 *              Super 100、Ultra 200 美元一個月。
 *   誰有 Bot　 docs.grok.com/grok-bot/faq：「Grok Bot is included on Premium, Super,
 *              and Ultra, for individuals and team seats; Plus and Free don't include it.」
 *              同一條還寫著舊制也算：「and with legacy Grok Build Pro, Pro+, Ultra, and
 *              self-serve Teams」，後面接「On The X Subscription, where new customers
 *              start」。**所以畫面上要寫「新辦的話」**，否則手上已經有 Grok Build Pro
 *              的學員會被告知要升級，而他其實已經有了。
 *   年繳　　　 同一張 pricing 表：Plus 80、Premium 300、Super 1000、Ultra 2000 美元一年，
 *              原文「Individual paid plans can be billed monthly or annually」，
 *              Team 方案「billed monthly per seat and do not offer annual billing」。
 *   Team Bot　 docs.grok.com/grok-bot/team-bots：「a Team or Enterprise plan and at least
 *              one other person on your team」
 *   Slack　　　docs.grok.com/grok-bot/routine-triggers：「For Slack, invite the Grok Build
 *              app to the channel, or the Bot itself if it has its own Slack app;
 *              without it, the trigger never runs.」同一頁還有一句**一定要寫上畫面**：
 *              「Slack, GitHub, Microsoft Teams, Linear, Sentry, and PagerDuty triggers
 *              use apps connected to your Grok Build account, **which are separate from
 *              the apps a Bot uses to read and post**.」
 *              Bot 已經接了 Slack 會貼文，不代表觸發就會動，那是另一個連接。
 *
 * **Grok Build 不等於 Grok Bot，也不等於 Routine**（2026-12-27 講師問的）：
 *   Grok Build　　帳號平台，Bot 跑在它上面，app 的連接掛在這個帳號底下
 *                 （舊方案 legacy Grok Build Pro／Pro+／Ultra 講的就是它）
 *   Routine　　　 你在 Bot 裡建的自動化，由觸發條件加指示組成
 *   Grok Build 的 Slack app　裝在工作區的連接器，事件先經過它才到得了觸發
 * 一句話：**app 是管道，Routine 是跑在管道那一頭的自動化。**
 *
 * **2026-12-27 這一頁修過一次大的，別再犯：** 第一版寫「個人方案的價格、免費能不能建 Bot，
 * 官方文件都沒有寫」，而那兩件在 `x-subscription/pricing` 與 `grok-bot/faq` 上寫得清清楚楚。
 * 「文件沒有寫」是個很好用的句型，但**用之前要真的開過那幾頁**，否則它會把學員推去問業務
 * 一件官方頁第一行就寫著的事，而他一點進去就知道講義在亂講。
 * 現在整疊真的「沒有寫」的只剩一件：可以建幾個 Bot（bots、faq、x-subscription/grok-bot 三頁都沒有）。
 *
 * **Free 與 Plus 沒有 Grok Bot 這件事要留在「怎麼開」那一列。** 它是整疊 Grok Bot
 * 那一半的入口，學員照舊版「登入就有一個主要的 Bot」去開，畫面上什麼都不會有。
 */
const SIDES = [
  {
    icon: UserRound,
    name: 'Meta Muse',
    mine: true,
    rows: [
      { icon: DoorOpen, k: '怎麼開', v: <>iOS 或 Android App，也可以用官網 <Src to="museTaiwan">muse.ai</Src>。台灣已經開放。</> },
      { icon: CreditCard, k: '費用', v: '多數日常功能免費，另外有付費訂閱方案。官方沒有公布價格。' },
      { icon: Hash, k: '要先連什麼', v: '一開始不用。要它看行事曆或 Instagram 收藏時，一個 app 一條權限分開給。' },
    ],
  },
  {
    icon: Bot,
    name: 'Grok Bot',
    mine: false,
    rows: [
      { icon: DoorOpen, k: '怎麼開', v: '新辦的話方案要到 Premium 以上，登入才有那個主要的 Bot，Free 與 Plus 沒有。手上已經有舊的 Grok Build 付費方案也算。' },
      {
        icon: CreditCard,
        k: '費用',
        v: (
          <>
            {/* 價格那一串不要跨行寫，JSX 的換行會在「Super 100、」後面多一個空格 */}
            <Src to="grokPricing">X 訂閱五階</Src>
            ，月繳 Free 0、Plus 8、Premium 30、Super 100、Ultra 200 美元；年繳便宜一些，Premium 是 300 美元一年。
            <Src to="grokTeamBots">Team Bot</Src>
            另外要 Team 或 Enterprise 方案，團隊裡至少要有另一個人，其中 Team 方案只能月繳。可以建幾個 Bot，官方文件沒有寫。
          </>
        ),
      },
      {
        icon: Hash,
        k: '要先連什麼',
        v: (
          <>
            要讓 Routine 讀 Slack，得先把{' '}
            <Src to="grokTriggers">Grok Build 的 app</Src>{' '}
            邀進那個頻道，沒有邀進去觸發就不會跑。它連的是你的 Grok Build 帳號，
            <strong className="text-slate-100">跟 Bot 平常用來讀寫 Slack 的那一個是分開的兩套</strong>
            。公司的 Slack 多半要工作區管理員才裝得了 app。
          </>
        ),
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
          。價格會改，這一頁的數字是 2026 年 12 月抄的。
        </Callout>

        <SourceFoot
          links={[SRC.museTaiwan, SRC.grokPricing, SRC.grokBotFaq, SRC.grokTeamBots, SRC.grokTriggers]}
          checked="2026-12-27"
        />
      </div>
    </SlideLayout>
  );
}
