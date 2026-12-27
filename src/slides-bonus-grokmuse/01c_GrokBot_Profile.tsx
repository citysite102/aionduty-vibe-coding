import { Bot, Crosshair, Zap, ClipboardList, Boxes } from 'lucide-react';
import type React from 'react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { SourceFoot, Src, SRC } from './_Source';
import grokBotLogo from '../../assets/grokmuse/grok-bot-logo.jpg';

/**
 * 產品名片頁（二）：Grok Bot。
 *
 * 版型與四格的名字跟 `01b_Muse_Profile` 一模一樣，理由寫在那一頁的檔頭。
 * **兩頁要一起改**，單改一邊就會變成兩種版型。
 * 核心定位那一格的膠囊是「工作情境」，Muse 那一頁是「日常情境」，
 * 這條線在 `02_Case` 會再用一次。
 *
 * **核心定位那三條各自要講別格沒講的事**（2026-12-27，copy-reviewer 連兩輪指出）：
 * 「有自己的電腦」已經在頁標題與生態系那一格出現過兩次，所以第二條講的是它帶來的結果
 * （你的電腦關著也不影響），不是再講一次它有電腦；
 * 第三條的「先問你」交給關鍵能力的 Approvals 那一行，這裡只留「不會每一步停下來問」。
 *
 * **每一格是「一句結論（`point`）＋ 撐住它的例子（`items`）」。**
 * 第三格的結論是判斷依據（這件事會不會一直重複、答案散不散），同時給「合的」與「不合的」；
 * 第四格的結論是它接到哪一邊，**跟 Muse 那一頁成對**：
 * Muse 接的是你的生活帳號，Grok Bot 接的是你的工作軟體。改一邊要回去看另一邊。
 *
 * **最後查證：2026-12-27**，真的開過 `docs.grok.com/grok-bot/overview` 與 `/bots`。
 * 抄回來的原文（C-1）：
 *   「Grok Bot is your proactive AI teammate.」
 *   「A durable AI teammate with a name, a job, its own conversation, and working
 *    context that develops over time.」
 *   行銷頁：「a new kind of colleague with its own computer: give it a role and tools,
 *    and hand off the work」
 * 官方命名的能力是 Skills、Routines、Team Bots、Computer、Approvals；
 * 官方舉的工作例子是 Google Drive 做簡報、Google Calendar 排週計畫、Gmail 分信、
 * Granola 會議記錄轉待辦、Slack 盯 mention、Notion 更新進度。
 *
 * **標題 2026-12-27 從「可以建好幾個的工作助理」換掉**（講師）。
 * 原本那一句的問題是它沒有講到這個產品特別在哪，幾乎每一家都可以建好幾個。
 * 官方自己的代稱是 teammate 與 colleague，而且一定帶上「有自己的電腦」，
 * 所以改成「有自己電腦的 AI 同事」。**要再換說法的話，先回官方頁看它怎麼自稱。**
 *
 * 左欄那張圖是 Grok Bot 的官方識別（講師提供，2026-12-27），放在 `assets/grokmuse/`，
 * 不要改成外部網址（A-4）。
 */
type Cell = {
  icon: typeof Crosshair;
  head: string;
  tag?: string;
  point: string;
  items: React.ReactNode[];
  lead?: boolean;
};

const CELLS: Cell[] = [
  {
    icon: Crosshair,
    head: '核心定位',
    tag: '工作情境',
    point: '職務固定下來，同一類工作每次都找同一個 Bot。',
    items: [
      '有名字、有職務、有自己的對話，用久了會記得這份工作的慣例',
      '交代出去的工作在它那台電腦上跑，你的電腦關著也不影響',
      '它自己把事情做到底，不會每一步停下來問',
    ],
    lead: true,
  },
  {
    icon: Zap,
    head: '關鍵能力',
    point: '一次交代清楚，之後它可以照同一套重複跑。',
    items: [
      <>
        <Src to="grokSkills">Skills</Src>：把做法存起來，下次照同一套走
      </>,
      <>
        <Src to="grokTriggers">Routines</Src>：固定時間、或某個訊息出現時自己啟動
      </>,
      <>
        <Src to="grokApprovals">Approvals</Src>：寄出去、改系統這種動作之前先問你
      </>,
      <>
        <Src to="grokTeamBots">Team Bots</Src>：整個團隊共用同一個 Bot
      </>,
    ],
  },
  {
    icon: ClipboardList,
    head: '最佳應用情境',
    point: '同一類工作會一直重複，而且答案散在好幾個人或好幾個工具上。',
    items: [
      '合的：每天分信、把會議記錄轉成待辦、盯著團隊頻道被 tag 到才處理',
      '不合的：只做一次、做完就結束的事，開一個對話問完就好',
    ],
  },
  {
    icon: Boxes,
    head: '生態系整合',
    point: '它接的是你的工作軟體，用自己那台電腦登入進去做事。',
    items: [
      '連得進去的工具：雲端硬碟、行事曆、信箱、Slack、Notion，跟人一樣用介面操作',
      <>
        <Src to="grokTeams">同帳號的其他 Bot</Src>：共用一台電腦，檔案彼此看得到
      </>,
      '自家的 X 平台：即時的貼文與討論，去年示範的就是這個',
    ],
  },
];

export default function SlideGmGrokProfile() {
  return (
    <SlideLayout title="Grok Bot：有自己電腦的 AI 同事" subtitle="Profile" icon={Bot}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-4">
          <AnimatedBlock stepIndex={1} className="flex flex-col justify-center gap-3">
            <img
              src={grokBotLogo}
              alt="Grok Bot 的識別：淺藍底上的圓形標誌與 Grok Bot 字樣"
              className="w-full rounded-xl border border-slate-800 object-cover"
            />
            <div className="text-2xl font-bold text-slate-100">Grok Bot</div>
          </AnimatedBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CELLS.map((c, i) => (
              <AnimatedBlock
                key={c.head}
                stepIndex={i + 2}
                className={`rounded-xl border p-4 ${
                  c.lead ? 'border-sky-500/30 bg-sky-500/10' : 'border-slate-800 bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 border-b border-slate-100/10 pb-2">
                  <c.icon
                    size={16}
                    className={c.lead ? 'text-sky-300 shrink-0' : 'text-slate-500 shrink-0'}
                    aria-hidden="true"
                  />
                  <span className={`text-sm font-bold ${c.lead ? 'text-sky-100' : 'text-slate-200'}`}>
                    {c.head}
                  </span>
                  {c.tag && (
                    <span className="ml-auto rounded-full border border-sky-500/30 px-2 py-0.5 font-mono text-xs text-sky-300">
                      {c.tag}
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm font-bold leading-relaxed ${c.lead ? 'text-sky-100' : 'text-slate-100'}`}>
                  {c.point}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {c.items.map((it, k) => (
                    <li key={k} className="text-sm leading-relaxed text-slate-400">
                      {it}
                    </li>
                  ))}
                </ul>
              </AnimatedBlock>
            ))}
          </div>
        </div>

        <SourceFoot
          links={[SRC.grokBotOverview, SRC.grokBotDocs, SRC.grokSkills, SRC.grokTeamBots]}
          checked="2026-12-27"
        />
      </div>
    </SlideLayout>
  );
}
