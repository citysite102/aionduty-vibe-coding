import { Users, Cpu, AppWindow, Building2 } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 要做出那個排課助理，Meta 找了三組人：模型、產品、企業平台。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 6 頁那六條，製作時沒有重新開過（見 `_Source.tsx`）。
 * 紐約時報那一篇是從 indianexpress 的轉載讀到的，所以畫面上標成二手來源（C-2）。
 *
 * **三張卡用 icon 分類，不要一人一色**（A-1）。三個人是平等的三個職務，
 * 沒有誰是重點，顏色上去只會變成調色盤。
 *
 * 「Scale AI 仍然獨立經營」這一句留著，因為投資與收購常常被寫成同一件事，
 * 而下一頁正好在講真的收購與沒有成立的收購。
 */
const PEOPLE = [
  {
    icon: Cpu,
    area: '模型',
    name: 'Alexandr Wang',
    from: <>訓練資料服務公司 <Src to="scaleNextPhase">Scale AI</Src> 創辦人</>,
    role: <>擔任 Meta 第一任 AI 長，帶領 Meta 的 AI 研究單位 <Src to="metaWang">Meta Superintelligence Labs</Src>。Meta 投資了 Scale AI，而 Scale AI 仍然獨立經營。</>,
  },
  {
    icon: AppWindow,
    area: '產品',
    name: 'Nat Friedman',
    from: 'GitHub 前執行長',
    role: '到 Meta 負責 AI 產品與應用研究。剛才拿來整理清單的 Muse，就是他帶團隊開發的。',
  },
  {
    icon: Building2,
    area: '企業平台',
    name: 'CJ Desai',
    from: '資料庫公司 MongoDB 前執行長',
    role: <>負責<Src to="metaEnterprise">企業平台</Src>，也就是公司要怎麼把 Muse 這類服務用在自己的工作裡。</>,
  },
];

export default function SlideGmMetaPeople() {
  return (
    <SlideLayout title="Meta 找誰來做模型、產品與企業平台？" subtitle="Who built it" icon={Users}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          一個助理要能用，有人得負責模型，
          <strong className="text-slate-100">也要有人決定一般人打開軟體之後怎麼用</strong>。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PEOPLE.map((p, i) => (
            <AnimatedBlock
              key={p.name}
              stepIndex={i + 2}
              className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="flex items-center gap-2">
                <p.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-slate-500">{p.area}</span>
              </div>
              <div className="text-base font-bold text-slate-100">{p.name}</div>
              <div className="text-sm text-slate-400">{p.from}</div>
              <p className="mt-1 border-t border-slate-800 pt-2 text-sm leading-relaxed text-slate-300">
                {p.role}
              </p>
            </AnimatedBlock>
          ))}
        </div>

        <SourceFoot
          links={[SRC.scaleNextPhase, SRC.scaleTrust, SRC.metaWang, SRC.metaEnterprise]}
          secondhand="Reuters 的主管分工，以及 indianexpress 轉載的紐時報導"
        />
      </div>
    </SlideLayout>
  );
}
