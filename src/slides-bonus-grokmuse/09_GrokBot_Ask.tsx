import { ListChecks, Briefcase, Package, Truck, Headset } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { AskFirst } from '../components/AskFirst';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { SourceFoot, SRC } from './_Source';

/**
 * 同樣四則訊息，問法不一樣，拿回來的東西差很多。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 9 頁那一條（Gary Chen 05:20、07:35），
 * 它是教學影片，所以掛在二手來源那一欄（見 `_Source.tsx`）。
 *
 * **這一頁是全疊唯一用 `bad` 加 `good` 的地方**，因為左右兩邊真的是同一件事的正反面
 * （A-1 的成對豁免）。左邊那一句本身沒有錯，錯在它回答不了「能不能答應客人」，
 * 所以 label 寫的是「整理得很好，但是」，不要寫成錯誤示範。
 *
 * 四則訊息的順序與內容跟 `PROMPT` 裡貼的那四句一字不差（A-4）：
 * 學員按複製拿到的，就是畫面上這四格。
 *
 * **第四則刻意只說「已經在排了」。** 它是整段案例的缺口：排了不等於今天出得去，
 * 而後面兩則更新就是在補這一塊。改這四則的時候，`10`、`11` 與附錄的驗收表要一起對。
 */
const MESSAGES = [
  { icon: Briefcase, who: '業務', say: '客人要 30 箱，週五前要到。' },
  { icon: Package, who: '倉庫', say: '這個品項 30 箱有現貨。' },
  { icon: Truck, who: '物流', say: '一般件出貨後兩個工作天到。' },
  { icon: Headset, who: '出貨組', say: '今天截單 16:00，這批已經在排了。' },
];

const PROMPT = `業務說「客人要 30 箱，週五前要到。」
倉庫說「這個品項 30 箱有現貨。」
物流說「一般件出貨後兩個工作天到。」
出貨組說「今天截單 16:00，這批已經在排了。」
今天是週二。請先用一句話摘要，再另寫一句判斷是否可以答應客人，指出還要確認什麼。`;

export default function SlideGmGrokAsk() {
  return (
    <SlideLayout title="如果只請它整理訊息，會漏掉什麼？" subtitle="How you ask" icon={ListChecks}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          我先去問了四個人，
          <strong className="text-slate-100">把他們回的話整理成下面四則貼給 Bot</strong>
          。
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {MESSAGES.map((m) => (
            <div key={m.who} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-2">
                <m.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-200">{m.who}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{m.say}</p>
            </div>
          ))}
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3}>
          <AskFirst note="四則都讀完了，少了哪一個答案？" />
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Callout tone="bad" label="只說「幫我整理大家講了什麼」" stepIndex={4}>
            「庫存夠、物流兩個工作天，出貨組已經在排了。」
            <span className="mt-2 block text-sm text-slate-400">
              四則都在裡面，可是讀完還是得自己想一次：
              <strong className="text-slate-200">那我到底能不能答應週五</strong>？
            </span>
          </Callout>

          <Callout tone="good" label="把問題問明確" stepIndex={5}>
            「客人要週五下班前收到。今天幾點出得去？誰還沒給我確定的日期？」
            <span className="mt-2 block text-sm text-slate-400">
              拿回來的是一個名字：
              <strong className="text-slate-200">下一句該去問出貨組</strong>。
            </span>
          </Callout>
        </div>

        <AnimatedBlock stepIndex={6}>
          <CopyBlock label="示範文字" note="四則訊息與兩個要求，一起貼" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot
          links={[SRC.grokBotDocs]}
          secondhand="Gary Chen 的教學影片（05:20 多個 Bot 的分工、07:35 如何說明工作目標）"
        />
      </div>
    </SlideLayout>
  );
}
