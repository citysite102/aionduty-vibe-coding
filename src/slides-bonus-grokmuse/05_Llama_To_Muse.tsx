import { Boxes, Cpu, UserRound } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 去年這門課介紹 Llama 講的是模型與自架服務，今年講的是一個每天打開來用的產品。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 5 頁那四條，製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **去年那一欄維持灰階，不是降級。** 它講的事情現在照樣成立（企業自己架一套服務），
 * 這一頁要講的是這一年多出來的那一層，所以只有今年那一欄上 sky。
 *
 * 名字那一塊是這一頁的第二件事，也是學員最容易問的：Spark 與 Wonder 是模型，
 * 打開來用的那個助理叫 Muse。三個名字一起列，不要只列對的那一個，
 * 因為學員在新聞上看到的通常是模型的名字。
 */
const NAMES = [
  { icon: Cpu, name: 'Muse Spark', what: '模型，小而快' },
  { icon: Cpu, name: 'Muse Wonder', what: '模型，會跨對話記住重點' },
  { icon: UserRound, name: 'Muse', what: '打開來用的那個助理', here: true },
];

export default function SlideGmLlamaToMuse() {
  return (
    <SlideLayout title="去年介紹 Llama，今年為什麼講 Muse？" subtitle="Llama → Muse" icon={Boxes}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <AnimatedBlock stepIndex={1} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="font-mono text-xs uppercase tracking-widest text-slate-500">去年講的</div>
            <p className="mt-2 text-base font-bold text-slate-200">模型下載與自己架一套服務</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              有人拿 <Src to="llamaModels">Llama</Src> 做了一套餐廳訂位系統。我每天打開的是那套 App，
              <strong className="text-slate-200">可能不知道底下跑的是哪個模型</strong>。
            </p>
          </AnimatedBlock>

          <AnimatedBlock stepIndex={2} className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-5">
            <div className="font-mono text-xs uppercase tracking-widest text-sky-400">今年多出來的</div>
            <p className="mt-2 text-base font-bold text-sky-100">Meta 自己做了一個我每天用的產品</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              祖克柏談的<Src to="metaFuture">「個人超級智慧」</Src>，拿剛才那頓飯來說就是：
              <strong className="text-slate-100">它知道我不吃辣、懶得開車超過半小時，也知道哪些事要先問過我</strong>。
            </p>
          </AnimatedBlock>
        </div>

        <AnimatedBlock stepIndex={3} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-bold text-slate-200">哪一個是模型，哪一個是打開來用的</p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            {NAMES.map((n) => (
              <div
                key={n.name}
                className={`rounded-lg border px-4 py-3 ${
                  n.here ? 'border-sky-500/30 bg-sky-500/10' : 'border-slate-800 bg-slate-950'
                }`}
              >
                <div className="flex items-center gap-2">
                  <n.icon size={15} className={n.here ? 'text-sky-300' : 'text-slate-500'} aria-hidden="true" />
                  <span className={`font-mono text-sm font-bold ${n.here ? 'text-sky-100' : 'text-slate-200'}`}>
                    {n.name}
                  </span>
                </div>
                <p className={`mt-1 text-sm ${n.here ? 'text-slate-200' : 'text-slate-500'}`}>{n.what}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <SourceFoot links={[SRC.llamaModels, SRC.metaFuture, SRC.museSpark, SRC.museWonder]} />
      </div>
    </SlideLayout>
  );
}
