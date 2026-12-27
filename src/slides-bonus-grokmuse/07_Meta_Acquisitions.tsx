import { ShoppingCart, Mic, MessagesSquare, Wrench, Undo2 } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * Meta 這一年的四筆案子：兩筆是收購，兩筆常被寫成收購但不是。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 7 頁那六條，製作時沒有重新開過（見 `_Source.tsx`）。
 * 其中 Reuters、TechCrunch、AP、The Information 四條是新聞，畫面上標成二手來源（C-2）。
 *
 * **第二組不要用 `tone="bad"` 或紅色。** 團隊加入與交易撤銷不是壞事，
 * 它們只是容易跟收購記混，所以用 icon 分組（A-1），兩組都維持灰階。
 *
 * **「Muse 裡的功能是不是直接用到他們的技術，從新聞還看不出來」這一句不要刪掉。**
 * 買了一家做錄音裝置的公司，跟那個功能已經進到產品裡，是兩件事；
 * 少了這一句，學員會直接把 Limitless 的功能當成 Muse 現在就有的。
 */
const BOUGHT = [
  {
    icon: Mic,
    to: 'limitless' as const,
    name: 'Limitless',
    what: '穿戴裝置',
    body: '會議錄下來之後，可以回去把對方講過的那一段找出來。',
  },
  {
    icon: MessagesSquare,
    to: 'tcMoltbook' as const,
    name: 'Moltbook',
    what: 'AI 代理的社群',
    body: '讓 AI 代理彼此互動的平台，2026 年初因為大量假貼文爆紅。',
  },
];

const MIXED_UP = [
  {
    icon: Wrench,
    to: 'dreamer' as const,
    name: 'Dreamer',
    what: '團隊加入＋技術授權',
    body: '做 AI 代理的新創，上線成 beta 才一個月。創辦團隊整組進了 Meta Superintelligence Labs，技術授權給 Meta，公司本身沒有被買下來。',
  },
  {
    icon: Undo2,
    to: 'apManus' as const,
    name: 'Manus',
    what: '宣布後撤銷',
    body: 'Meta 確實宣布過收購，後來交易撤銷，Manus 恢復獨立營運。',
  },
];

export default function SlideGmMetaAcquisitions() {
  return (
    <SlideLayout title="Meta 收購了哪些公司？" subtitle="Acquisitions" icon={ShoppingCart}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          Meta 這一年有四筆案子常被混在一起，
          <strong className="text-slate-100">其中只有兩筆是真的收購</strong>
          。
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <div className="mb-2 flex items-center gap-2">
            <ShoppingCart size={15} className="text-slate-500" aria-hidden="true" />
            <span className="text-sm font-bold text-slate-200">這兩家買了</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BOUGHT.map((b) => (
              <div key={b.name} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <div className="flex items-baseline gap-2">
                  <b.icon size={15} className="translate-y-0.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold text-slate-100">
                    <Src to={b.to}>{b.name}</Src>
                  </span>
                  <span className="text-sm text-slate-500">{b.what}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.body}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3}>
          <div className="mb-2 flex items-center gap-2">
            <Undo2 size={15} className="text-slate-500" aria-hidden="true" />
            <span className="text-sm font-bold text-slate-200">這兩筆常被寫成收購</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MIXED_UP.map((m) => (
              <div key={m.name} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex items-baseline gap-2">
                  <m.icon size={15} className="translate-y-0.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-base font-bold text-slate-100">
                    <Src to={m.to}>{m.name}</Src>
                  </span>
                  <span className="text-sm text-slate-500">{m.what}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{m.body}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <Callout tone="warn" label="買下來的技術進到 Muse 了嗎？" stepIndex={4}>
          Muse 裡的功能是不是直接用到這兩家的技術，
          <strong className="text-slate-100">從新聞還看不出來</strong>。
        </Callout>

        <SourceFoot
          links={[SRC.limitless, SRC.dreamer]}
          secondhand="Reuters（穿戴裝置、Manus 恢復獨立）、TechCrunch（Moltbook）、AP（交易宣布）、The Information（Dreamer 團隊加入、Manus 撤銷完成）"
        />
      </div>
    </SlideLayout>
  );
}
