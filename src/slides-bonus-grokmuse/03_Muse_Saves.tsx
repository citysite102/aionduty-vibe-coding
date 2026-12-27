import { Bookmark, MessageSquare, Instagram, Server, MapPin, Clock, Filter, ListChecks } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { AskFirst } from '../components/AskFirst';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { LiveDemo } from '../components/LiveDemo';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * Muse 的日常示範：把 Instagram 收藏的店，整理成一份地圖清單。
 *
 * **2026-12-27 整頁換過（講師）。** 這一頁原本是拿 Muse 去算出貨時間，
 * 但那不是一般人會交給個人助理的事，而且完全用不到 Meta 自家服務連動的那一塊。
 *
 * **官方自己舉的例子就是這個形狀**：about.fb.com 2026-09 那一篇寫的是
 * 把 Instagram 收藏的食譜 reels 變成購物清單。整理地點、產出地圖清單是講師給的版本，
 * 同一個形狀（讀收藏、去查、產出一份清單），所以成立。
 * **那一篇沒有提到 Threads 與 Facebook，畫面上不要寫這兩個**（C-2）。
 *
 * 最後查證：2026-12-27，開過 about.fb.com 2026-09 與 muse.ai 的雲端電腦那一篇。
 *
 * **`PROMPT` 裡要有住址**（2026-12-27，product-truth）。官方那一篇把權限模型寫得很細，
 * 也寫了它有瀏覽器可以自己上網查，但**全篇沒有位置、住址、地圖或車程**。
 * 少了起點，學員按複製貼過去，Muse 只會反問「你家在哪」（A-4 最後一條）。
 * 而這一頁的 `AskFirst` 問的正是「要它篩得出來，你得先給哪些條件」，住址就是答案之一。
 *
 * **四個步驟要維持「讀 → 查 → 篩 → 產出」的順序。** 它是這一頁真正要教的東西：
 * 收藏本身只是一堆連結，中間那兩步（自己去查、照條件篩）才是助理在做的事。
 * 第三步掛在 `AskFirst` 後面，讓學員先想一次要給哪些條件。
 */
const ABILITIES = [
  { icon: MessageSquare, title: '用說的交代事情', body: '在 WhatsApp 裡就能直接跟它講。' },
  { icon: Instagram, title: '經你同意看得到收藏', body: <>哪些 app 連進來、連到什麼程度，<Src to="museSafety">一條一條自己選</Src>。</> },
  { icon: Server, title: '自己的雲端電腦', body: '裡面有瀏覽器，它自己去查營業時間，筆電闔上之後也還在查。' },
];

const STEPS = [
  { icon: Bookmark, n: '01', head: '讀收藏', body: '我在 Instagram 存了七家店，大多只有一張照片和店名。' },
  { icon: MapPin, n: '02', head: '自己去查', body: '一家一家查地址、營業時間、價位。' },
  { icon: Filter, n: '03', head: '照條件篩', body: '週日中午有開、從我給的那個地址開車 30 分鐘內，剩下兩家。' },
  { icon: ListChecks, n: '04', head: '產出清單', body: '店名、地址、營業時間、車程，排成一份打得開的地圖清單。' },
];

const PROMPT = `我在 Instagram 收藏了一些餐廳。我住在台北市大安區捷運科技大樓站附近。請整理成一份清單，每一家列出店名、地址、營業時間，以及從我家開車過去的時間，並標出週日中午有營業的那幾家。整理好之後做成一份我可以直接打開的地圖清單。先給我看清單，不要訂位，也不要分享給任何人。`;

export default function SlideGmMuseSaves() {
  return (
    <SlideLayout title="把 IG 收藏的店，整理成一份地圖清單" subtitle="Muse" icon={Bookmark}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-3">
        <AnimatedBlock stepIndex={1}>
          <LiveDemo kind="browser" note="收藏是自己打的模擬資料" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ABILITIES.map((a) => (
              <div key={a.title} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <div className="flex items-center gap-2">
                  <a.icon size={16} className="text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold text-slate-200">{a.title}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{a.body}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <AskFirst note="要它篩得出來，你得先給哪些條件？" />
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className={`rounded-xl border p-4 ${
                i === STEPS.length - 1 ? 'border-sky-500/30 bg-sky-500/10' : 'border-slate-800 bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-600">{s.n}</span>
                <s.icon
                  size={15}
                  className={i === STEPS.length - 1 ? 'text-sky-300 shrink-0' : 'text-slate-500 shrink-0'}
                  aria-hidden="true"
                />
                <span
                  className={`text-sm font-bold ${i === STEPS.length - 1 ? 'text-sky-100' : 'text-slate-200'}`}
                >
                  {s.head}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
          ))}
        </AnimatedBlock>

        <Callout
          tone="focus"
          icon={Clock}
          label="這一輪給它的權限到哪裡"
          stepIndex={4}
          footnote="權限可以只給讀不給寫，也隨時改得掉或斷得開。官方還提供一個選項，讓互動不要被拿去訓練模型。"
        >
          收藏在我自己的帳號裡，整理出來的清單也只有我看得到。
          <strong className="text-slate-100">要訂位、要分享出去，那是另一種權限</strong>
          ，這一輪我在指令裡先擋掉。
        </Callout>

        <AnimatedBlock stepIndex={5}>
          <CopyBlock label="示範文字" note="可以貼到 Muse 的對話框" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot links={[SRC.museIntro, SRC.museSafety, SRC.museTaiwan]} checked="2026-12-27" />
      </div>
    </SlideLayout>
  );
}
