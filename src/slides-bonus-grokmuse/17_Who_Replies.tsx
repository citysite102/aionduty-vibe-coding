import { MailQuestion, UserRound, Users, Database, ArrowRightLeft, Send } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 回到最前面那則訊息：哪一半交給自己的助理，哪一半要留在同事找得到的地方。
 *
 * 這一頁是案例的收斂，沒有新的外部事實，所以不掛 `SourceFoot`（見 `_Source.tsx`）。
 *
 * **「這是我這次的分法」那一句要留著。** 少了它，這一頁會變成在規定兩套都要訂，
 * 而 Grok Bot 可以自己用，Muse 也能跟別人的 Muse 對時間。
 *
 * 三個問題是這一頁真正要帶走的東西，所以它們排在分法下面而不是上面：
 * 先看過一個具體的分法，那三個問題才有東西可以套。
 */
const SPLIT = [
  {
    icon: UserRound,
    side: '只在我這邊的',
    items: ['我的收藏與行事曆', '我手上這張單幾點做得完'],
    mine: true,
  },
  {
    icon: Users,
    side: '同事要找得到的',
    items: ['庫存與截單的狀態', '配送天數與到貨日'],
    mine: false,
  },
];

const QUESTIONS = [
  { icon: Database, q: '資料放在哪裡？' },
  { icon: ArrowRightLeft, q: '誰要接手？' },
  { icon: Send, q: '最後這個回覆誰負責發？' },
];

export default function SlideGmWhoReplies() {
  return (
    <SlideLayout title="這個回覆，最後由誰發？" subtitle="The split" icon={MailQuestion}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          客人只問了週五到不到，
          <strong className="text-slate-100">而這件事要分兩邊確認</strong>。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SPLIT.map((s, i) => (
            <AnimatedBlock
              key={s.side}
              stepIndex={i + 2}
              className={`rounded-xl border p-5 ${
                s.mine ? 'border-sky-500/30 bg-sky-500/10' : 'border-slate-800 bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <s.icon size={16} className={s.mine ? 'text-sky-300' : 'text-slate-500'} aria-hidden="true" />
                <span className={`text-base font-bold ${s.mine ? 'text-sky-100' : 'text-slate-100'}`}>
                  {s.side}
                </span>
              </div>
              <ul className="mt-2 space-y-1">
                {s.items.map((it) => (
                  <li key={it} className="text-sm leading-relaxed text-slate-300">
                    {it}
                  </li>
                ))}
              </ul>
            </AnimatedBlock>
          ))}
        </div>

        <AnimatedBlock stepIndex={4}>
          <p className="mb-2 text-sm font-bold text-slate-200">選工具的時候，先問這三題</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {QUESTIONS.map((q) => (
              <div
                key={q.q}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3"
              >
                <q.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-200">{q.q}</span>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <Callout tone="muted" label="這是這一次的分法" stepIndex={5}>
          Grok Bot 也可以自己用，Muse 也能跟別人的 Muse 對時間，
          <strong className="text-slate-200">不一定要訂兩套</strong>。
        </Callout>
      </div>
    </SlideLayout>
  );
}
