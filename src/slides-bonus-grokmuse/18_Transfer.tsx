import { Handshake, FileSignature, ReceiptText } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { AskFirst } from '../components/AskFirst';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';

/**
 * 換一個領域的同一個題目：業務說「客戶 OK 了」，跟倉庫說「有現貨」是同一種句子。
 *
 * **2026-12-26 換過題材。** 主線改成訂單到貨之後，原本放在這一頁的購物例子
 * （倉庫說有現貨）就跟案例重複了，所以這一頁換成合約與採購，確保學員看到的是
 * **同一個句型出現在另一個部門**，不是同一件事講兩遍（B-5）。
 *
 * 這一頁是模擬案例與練習，沒有外部事實，所以不掛 `SourceFoot`（見 `_Source.tsx`）。
 *
 * **練習的題目要學員自己挑一件事，不要替他預設一個工作情境**（D-2）。
 * 所以寫的是「找一件最近追過好幾次才確認的事」。
 *
 * **兩則回覆的設計是這個練習的重點**：一則看起來已經處理完，一則才真的可以答應對方。
 * 只寫一則的話，判斷不出助理是真的抓到缺口，還是剛好保守。
 */
const BLOCKERS = [
  { icon: FileSignature, head: '合約還沒用印', body: '口頭同意了，但正式文件還沒回簽。' },
  { icon: ReceiptText, head: '採購單還沒開', body: '沒有單號，進場當天刷不了門禁，也請不了款。' },
];

const PROMPT = `我負責專案排程。業務說客戶已經口頭同意這個月開始，要我先排人進場。請列出目前能確認的事、還要問誰、需要哪些資料，再擬一段沒有承諾開工日的回覆。不要送出。`;

export default function SlideGmTransfer() {
  return (
    <SlideLayout title="業務說「客戶 OK 了」，就能排人嗎？" subtitle="Same shape" icon={Handshake}>
      <div className="min-h-full max-w-5xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="font-mono text-xs uppercase tracking-widest text-slate-500">用人主管問</div>
            <p className="mt-2 text-base leading-relaxed text-slate-200">「這個月就能開始嗎？」</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="font-mono text-xs uppercase tracking-widest text-slate-500">業務回</div>
            <p className="mt-2 text-base leading-relaxed text-slate-200">「客戶說 OK 了。」</p>
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2}>
          <AskFirst note="這跟「30 箱都有現貨」像不像？" />
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {BLOCKERS.map((b, i) => (
            <AnimatedBlock
              key={b.head}
              stepIndex={i + 3}
              className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4"
            >
              <div className="flex items-center gap-2">
                <b.icon size={15} className="text-amber-300 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-100">{b.head}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.body}</p>
            </AnimatedBlock>
          ))}
        </div>

        <Callout tone="focus" label="回去可以做的練習" stepIndex={5}>
          找一件最近追過好幾次才確認的事，寫兩則回覆：
          <strong className="text-slate-100">一則看起來已經處理完，另一則才可以答應對方</strong>。
          請助理各判斷一次，看它有沒有問到原本還得追的那一句。
        </Callout>

        <AnimatedBlock stepIndex={6}>
          <CopyBlock label="示範文字" note="換成自己的情境再貼一次" text={PROMPT} size="xs" />
        </AnimatedBlock>
      </div>
    </SlideLayout>
  );
}
