import { CalendarClock, UserRound, Bot, Split } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, SRC } from './_Source';

/**
 * 補充單元 4-9 的封面。這一疊不在主簡報的九個章節裡，用 `?deck=grokmuse` 單獨播，
 * 理由與用法寫在 `src/slides-bonus-grokmuse/index.ts` 的檔頭。
 *
 * **第三塊的小標 2026-12-27 從「兩邊怎麼分」改成「資料會分到哪裡去」**（講師）。
 * 原本那四個字加上一串沒有主詞的問句，單獨看不出在講什麼（D-2 的空心的詞）。
 *
 * **封面刻意不放兩個產品的介紹卡**（2026-12 改）。去年單元 4-7 的結構是
 * 「封面 → 一家一頁的四格名片」，這一疊把那兩頁接回來（`01b`、`01c`），
 * 封面再放一次產品卡就是同一件事講兩遍。封面只留三塊路線與那句但書。
 *
 * 路線用三塊圖，不要寫成「接下來會講⋯」那種句子（D-2 的後設導覽句）。
 *
 * **`body` 要寫「讀者認得出自己的那個時刻」，不是寫動作**（2026-12-27 講師，
 * 他的原話是「這兩句話聽起來好不吸引人喔」）。第一版寫的是
 * 「把 Instagram 收藏的店整理成地圖清單」「一類工作固定交給一個 Bot」 ⸺
 * 兩句都只描述了這個工具做什麼動作，讀者沒有理由停下來。
 * 現在的寫法是**先點出那個每個人都有的狀態，再講它變成什麼**
 * （收藏裡那一堆店 → 一份週末打得開的地圖；每次都要追四個人 → 下一張單照同一套跑）。
 * **不要靠形容詞補救**，這一疊禁浮誇修辭（D-2），吸引力要從具體的情境來。
 *
 * **每一塊是「一句定位（`lead`）＋ 一個具體的例子（`body`）」**（2026-12-27 講師）。
 * 舊版三塊都直接從案例開始寫（「日常那一邊：把 Instagram 收藏的店整理成地圖清單⋯」），
 * 但案例後面每一頁都會講，**封面要給的是定位**：Muse 主打日常生活的情境，
 * Grok Bot 主打工作上的助手。例子留一句就夠，長度也回到三塊一樣高。
 *
 * **開場那一句 2026-12-27 重寫（講師說太 AI）。** 原本是「今年換兩件真的會做的事：
 * 一個週末的飯局，跟一張客人在催的訂單。」三個毛病：「去年⋯今年⋯」是對仗的框；
 * 「真的會做的事」與「客人在催的」是修飾語不是資訊；而且那兩個案例底下三塊路線圖
 * 已經寫了，開場再講一次就是同一件事講兩遍。現在這一句只負責交代去年與今年的差別，
 * **案例交給底下三塊，不要再寫回開場。**
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 3、8 頁那幾條（見 `_Source.tsx`）。
 *
 * 封面是 D-5 的四種例外之一，標題只開一個名字，不套「說得出這一頁有什麼」那條。
 *
 * **兩個產品的 icon 全疊固定**：Muse 是 `UserRound`（一個人的助理），
 * Grok Bot 是 `Bot`（建得出好幾個的助理）。同一個概念在不同頁用同一個 icon（A-1），
 * 顏色留給語意，不要拿來當產品的識別色。
 */
const ROUTE = [
  {
    icon: UserRound,
    head: 'Meta Muse',
    lead: '主打日常生活的情境',
    body: '它把 Instagram 收藏裡那一堆店，變成一份週末打得開的地圖。',
  },
  {
    icon: Bot,
    head: 'Grok Bot',
    lead: '主打工作上的助手',
    body: '每次都要追四個人才回得了的那件事，教它一次，下一張單照同一套跑。',
  },
  {
    icon: Split,
    head: '兩邊各有各的雲端電腦',
    lead: '檔案不會自動共用',
    body: '我的收藏與行程留在我這邊，庫存與到貨日要讓同事查得到。',
  },
];

export default function SlideGmCover() {
  return (
    <SlideLayout title="Grok Bot 與 Meta Muse" subtitle="Unit 4-9" icon={CalendarClock}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-slate-300 text-base leading-relaxed">
          去年這個單元講的是 Grok 與 Meta 的開源模型。這一年兩家都做出了
          <strong className="text-slate-100">可以直接打開來用的助理</strong>
          。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ROUTE.map((r, i) => (
            <AnimatedBlock
              key={r.head}
              stepIndex={i + 2}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-2 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800">
                  <r.icon size={18} className="text-slate-300" aria-hidden="true" />
                </span>
                <span className="text-slate-100 font-bold text-base">{r.head}</span>
              </div>
              <p className="text-slate-100 text-sm font-bold leading-relaxed">{r.lead}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{r.body}</p>
            </AnimatedBlock>
          ))}
        </div>

        <Callout tone="warn" label="模擬資料與版本提醒" stepIndex={5}>
          課程裡的<strong className="text-slate-100">案例與對話都是模擬的</strong>
          ，收藏與行事曆都是自己打的資料，沒有連上我平常在用的任何帳號。
          另外這兩個產品都還在改版，
          <strong className="text-slate-100">畫面上寫的跟你的螢幕不一樣時，以官方文件為準</strong>。
        </Callout>

        <SourceFoot links={[SRC.museIntro, SRC.grokBotIntro]} />
      </div>
    </SlideLayout>
  );
}
