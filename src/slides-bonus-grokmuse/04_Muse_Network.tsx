import { Network, Repeat2, EyeOff, UserCheck, TriangleAlert } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * Muse Network：兩個人的 Muse 互相聯絡。
 *
 * **2026-12-27 第三次改寫（講師）。** 前兩版都壞在同一個地方：
 * 第一版寫「跟倉管的助理對時間」，沒有人會為了備貨去約倉管的個人助理；
 * 第二版換成業務同事，那是工作，跟 Muse 的日常定位對不上；
 * 第三版換成朋友，講師問「為什麼是跟朋友的助理」，問得對，
 * **這一頁原本把那個疑問當成不存在的前提**，而它正是學員第一個會冒出來的念頭。
 *
 * 所以這一版整頁改成**正面回答那個疑問**：標題就是那一題，內容分成
 * 「它省掉的是什麼」（來回次數與攤開行事曆），以及「它的前提是什麼」（兩邊都要有，
 * 而且都要同意連線）。**前提那一塊不要刪掉改成賣點**，少了它這一頁又會變成
 * 一個沒有人用得到的功能介紹。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 6 頁那兩條，製作時沒有重新開過（見 `_Source.tsx`）。
 */
const GAINS = [
  {
    icon: Repeat2,
    head: '省掉來回',
    body: '「週日中午可以嗎」「我看一下喔」「那晚一點呢」。問一個時間常常要三五個來回，而且兩邊都得停下來翻行事曆。',
  },
  {
    icon: EyeOff,
    head: '不用攤開行事曆',
    body: '想省掉來回，常見的做法是互相開放行事曆，但那等於把整週的行程都給對方看。這裡交換的只有「那個時段能不能」。',
  },
];

const PROMPT = `我想約朋友這個週日中午吃飯。請只向已同意連線的測試朋友確認，他週日 11:00 到 14:00 之間哪個時段可以。只交換是否能配合，不提供我其他的行程，也先不要把餐廳清單傳給他。需要更多資料就先問我。`;

export default function SlideGmMuseNetwork() {
  return (
    <SlideLayout title="直接問他就好，為什麼要讓助理去問？" subtitle="Muse Network" icon={Network}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-3">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          清單上剩兩家，還要確認朋友週日中午有沒有空。
          <strong className="text-slate-100">十二月推出的 <Src to="museNetwork">Muse Network</Src>，讓兩個人的 Muse 直接對時間</strong>
          。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {GAINS.map((g, i) => (
            <AnimatedBlock
              key={g.head}
              stepIndex={i + 2}
              className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4"
            >
              <div className="flex items-center gap-2">
                <g.icon size={16} className="text-sky-300 shrink-0" aria-hidden="true" />
                <span className="text-base font-bold text-sky-100">{g.head}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{g.body}</p>
            </AnimatedBlock>
          ))}
        </div>

        <Callout
          tone="warn"
          icon={TriangleAlert}
          label="前提：兩邊都要有，而且都要同意"
          stepIndex={4}
          footnote="示範以模擬對話為主。真的要連線時，用雙方同意的測試帳號。"
        >
          對方沒有在用 Muse，這條路就走不通，
          <strong className="text-slate-100">還是回去傳那則訊息</strong>
          。所以現階段用得上的多半是家人、室友、固定一起行動的那幾個人。
        </Callout>

        <AnimatedBlock
          stepIndex={5}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3"
        >
          <span className="flex items-center gap-2 text-sm font-bold text-slate-200">
            <UserCheck size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
            連線之後，各自決定回答到什麼程度
          </span>
          <span className="text-sm leading-relaxed text-slate-400">
            他可以只讓我知道週日中午那幾個小時有沒有空，其他時段一律不回答。
          </span>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={6}>
          <CopyBlock label="示範文字" note="可以貼到 Muse 的對話框" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot links={[SRC.museNetwork, SRC.museNetworkBuild]} />
      </div>
    </SlideLayout>
  );
}
