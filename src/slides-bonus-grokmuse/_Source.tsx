import type React from 'react';

/**
 * 出處列。這一疊的每一個「有外部事實」的頁面都掛一條。
 *
 * 跟 `src/slides-bonus/_Source.tsx` 的差別有兩個，不要把它們合併成同一個檔案：
 *
 * 1. **查證日期是「逐字稿整理那一份來源清單的月份」，不是重新查過的日期。**
 *    這一疊的 37 條網址抄自逐字稿〈各頁資料來源〉，製作投影片時沒有逐條重開一次，
 *    所以畫面上印的是 `2026-12`，不印到日。要宣稱查到日，先真的去開那幾頁（C-1）。
 * 2. **這一疊有一半的頁面是模擬案例**（改期那封信、四則訊息、兩次更新），
 *    那幾頁沒有外部事實可以掛，所以不掛出處。bonus 那一疊「每一頁都要掛」的理由是
 *    整個單元講的都是別人家產品，這一疊只有講產品的那幾頁適用。
 *
 * `secondhand` 標的是「這一條不是從官方文件抄來的」。這一疊有三類：
 *   新聞轉述（Reuters、TechCrunch、AP、The Information）
 *   第三方轉載（紐約時報那篇是從 indianexpress 讀到的）
 *   教學影片（Gary Chen 那一支，拿它當示範順序的參考，操作名稱以官方文件為準）
 */
/**
 * 行內的專有名詞連結。`Muse Network`、`Sentinel`、`Skills` 這種名字，
 * 點一下就開官方頁。
 *
 * **跟 `SourceFoot` 不衝突，兩個都要留。** 底下那一條給的是「這一頁的事實是哪幾頁來的、
 * 什麼時候查的」，行內連結給的是「我讀到這個名字，想立刻知道它是什麼」。
 * 學員拿到的是一份會繼續更新的網頁版，這兩種需求都真的會發生。
 *
 * **樣式刻意很安靜**：字色沿用上下文（不染 sky），只有一條虛線底線，滑過去才變色。
 * 整頁二十幾個名詞如果每一個都是藍字，畫面會變成一片連結，而且會吃掉
 * 一頁兩個強調色的額度（A-1）。
 *
 * **一頁同一個名詞只連第一次。** 同一個字出現三次就連三次，讀起來像廣告。
 *
 * 網址一律從 `SRC` 取，不要在頁面裡手打，理由跟 `SourceFoot` 同一條。
 */
export function Src({ to, children }: { to: keyof typeof SRC; children: React.ReactNode }) {
  return (
    <a
      href={SRC[to].url}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-dotted decoration-slate-600 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-400"
    >
      {children}
    </a>
  );
}

export function SourceFoot({
  links,
  checked = '2026-12',
  secondhand,
}: {
  links: { label: string; url: string }[];
  checked?: string;
  secondhand?: string;
}) {
  return (
    <div className="mt-4 border-t border-slate-800 pt-3 text-xs text-slate-500 flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className="font-mono">出處整理 {checked}</span>
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        出處：
        {links.map((l) => (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 hover:underline font-mono"
          >
            {l.label}
          </a>
        ))}
      </span>
      {secondhand && <span className="text-slate-600">二手來源：{secondhand}</span>}
    </div>
  );
}

/** 逐字稿〈各頁資料來源〉那一份清單。各頁從這裡取，不要各自手打網址。 */
export const SRC = {
  museIntro: {
    label: 'about.fb.com：Muse 個人代理',
    url: 'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/',
  },
  museSafety: {
    label: 'muse.ai：雲端電腦與授權',
    url: 'https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse',
  },
  museTaiwan: {
    label: 'Meta 台灣：Muse 在台功能',
    url: 'https://zh-tw.facebook.com/business/news/muse-is-now-available-in-taiwan',
  },
  museNetwork: {
    label: 'about.fb.com：Muse Network',
    url: 'https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/',
  },
  museNetworkBuild: {
    label: 'muse.ai：連線和分享規則',
    url: 'https://muse.ai/blog/how-we-built-muse-network',
  },
  museSecurity: { label: 'muse.ai/security-and-privacy', url: 'https://muse.ai/security-and-privacy' },
  llamaModels: {
    label: 'dev.meta.ai：Llama 模型下載',
    url: 'https://dev.meta.ai/llama/docs/getting-the-models/meta',
  },
  metaFuture: {
    label: 'about.fb.com：個人超級智慧',
    url: 'https://about.fb.com/news/2026/08/the-future-is-for-everyone/',
  },
  museSpark: {
    label: 'about.fb.com：Muse Spark',
    url: 'https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/',
  },
  museWonder: {
    label: 'about.fb.com：Muse Wonder',
    url: 'https://about.fb.com/news/2026/10/introducing-muse-wonder-models/',
  },
  scaleNextPhase: {
    label: 'scale.com：投資與人事',
    url: 'https://scale.com/blog/scale-ai-announces-next-phase-of-company-evolution',
  },
  scaleTrust: {
    label: 'scale.com：獨立營運聲明',
    url: 'https://scale.com/blog/customer-trust-scale-meta-deal',
  },
  reutersScale: {
    label: 'Reuters：主管分工',
    url: 'https://www.reuters.com/business/meta-deepens-ai-push-with-superintelligence-lab-source-says-2025-06-30/',
  },
  nytMuseTeam: {
    label: '紐時報導（indianexpress 轉載）',
    url: 'https://indianexpress.com/article/technology/artificial-intelligence/inside-mark-zuckerbergs-decision-to-pull-the-trigger-on-metas-ai-agent-10917423/',
  },
  metaWang: {
    label: 'meta.com：Alexandr Wang',
    url: 'https://www.meta.com/about/leadership/alexandr-wang/',
  },
  metaEnterprise: {
    label: 'about.fb.com：企業平台',
    url: 'https://about.fb.com/news/2026/09/launching-meta-enterprise-platform/',
  },
  limitless: { label: 'limitless.ai', url: 'https://www.limitless.ai/' },
  reutersLimitless: {
    label: 'Reuters：穿戴裝置',
    url: 'https://www.reuters.com/business/meta-acquires-ai-wearables-startup-limitless-2025-12-05/',
  },
  tcMoltbook: {
    label: 'TechCrunch：Moltbook',
    url: 'https://techcrunch.com/2026/03/10/meta-acquired-moltbook-the-ai-agent-social-network-that-went-viral-because-of-fake-posts/',
  },
  dreamer: { label: 'dreamer.ai：community letter', url: 'https://dreamer.ai/community-letter' },
  apManus: { label: 'AP：Manus 交易宣布', url: 'https://apnews.com/article/aaf01029923011a403ceeb949cf3db5e' },
  reutersManus: {
    label: 'Reuters：Manus 恢復獨立',
    url: 'https://www.reuters.com/world/china/ai-startup-manus-resume-independent-operations-deal-with-meta-unwinds-2026-08-11/',
  },
  infoManus: {
    label: 'The Information：撤銷完成',
    url: 'https://www.theinformation.com/briefings/manus-raises-500-million-unwinding-meta-deal/',
  },
  grokBotIntro: { label: 'grok.com：Grok Bot 工作環境', url: 'https://grok.com/news/introducing-grok-bot' },
  grokBotDocs: { label: 'docs.grok.com/grok-bot/bots', url: 'https://docs.grok.com/grok-bot/bots' },
  grokPricing: {
    label: 'docs.grok.com：X 訂閱價目',
    url: 'https://docs.grok.com/x-subscription/pricing',
  },
  grokBotFaq: { label: 'docs.grok.com：Grok Bot FAQ', url: 'https://docs.grok.com/grok-bot/faq' },
  grokBotOverview: {
    label: 'docs.grok.com：Grok Bot 總覽',
    url: 'https://docs.grok.com/grok-bot/overview',
  },
  grokBotPrimary: {
    label: 'learn.grok.com：設定主要 Bot',
    url: 'https://learn.grok.com/learn/course/introduction-to-grok-bot/meet-grok-bot/set-up-your-primary-bot',
  },
  grokSkills: {
    label: 'docs.grok.com：Skills 與 Routines',
    url: 'https://docs.grok.com/grok-bot/skills-routines-and-automations',
  },
  grokTriggers: {
    label: 'docs.grok.com：Routine 觸發條件',
    url: 'https://docs.grok.com/grok-bot/routine-triggers',
  },
  grokBot10: { label: 'grok.com：Grok Bot 1.0', url: 'https://grok.com/news/grok-bot-1-0' },
  grokTeamBots: { label: 'docs.grok.com：Team Bots', url: 'https://docs.grok.com/grok-bot/team-bots' },
  grokChangelog: { label: 'grok.com：Bot changelog', url: 'https://grok.com/product/bot/changelog' },
  grokChat: {
    label: 'docs.grok.com：群組對話',
    url: 'https://docs.grok.com/grok-bot/chat-and-collaboration',
  },
  grokTeams: {
    label: 'docs.grok.com：雲端電腦與隔離',
    url: 'https://docs.grok.com/grok-bot/teams-and-enterprises',
  },
  grokApprovals: {
    label: 'docs.grok.com：審核設定',
    url: 'https://docs.grok.com/grok-bot/security/approvals-and-auto-review',
  },
  garyChen: {
    label: 'Gary Chen：Grok Bot 新手教學',
    url: 'https://www.youtube.com/watch?v=nnTqbMhKr3E',
  },
} as const;
