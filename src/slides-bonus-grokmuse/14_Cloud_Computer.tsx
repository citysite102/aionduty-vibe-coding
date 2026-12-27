import { Server, HardDrive, Lock, UserRound, Bot } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 雲端電腦配給誰：Muse 是一人一台，同一個帳號的兩個個人 Bot 則共用一台。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 14 頁那三條，製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **兩個名詞要先定義再比較。** 這門課一半的學員不寫程式，虛擬機與沙箱沒有解釋的話，
 * 底下兩欄對他等於空白（D-2 那條「只有工程師看得懂的字」）。
 *
 * **兩欄的界線要守住，不要互相推論**（逐字稿的錄製提示就是在講這件事）：
 * Grok Bot 的文件說明不同使用者各有 Firecracker microVM；
 * Muse Network 的沙箱限制的是對話處理，不能由此推論每個任務都會建立一台新的虛擬機。
 * 這兩句寫在 footnote，刪掉就會變成一頁看起來很確定、但其實超出出處的比較。
 *
 * Muse 用 sky、Grok Bot 用 indigo，這是這一疊裡兩個產品成對出現時的配色（A-1 的成對豁免），
 * 第 15 頁沿用同一個分配，不要對調。第 16、17 頁比的不是這兩個產品，所以那兩頁不用 indigo。
 */
const TERMS = [
  { icon: HardDrive, term: '虛擬機', body: '想成一台遠端電腦，裡面有瀏覽器跟檔案。' },
  { icon: Lock, term: '沙箱', body: '把程式可以操作的範圍限制起來。同一台電腦裡可以有不同的沙箱。' },
];

export default function SlideGmCloudComputer() {
  return (
    <SlideLayout title="雲端電腦是配給人，還是配給 Bot？" subtitle="Where it runs" icon={Server}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1}>
          <p className="text-base leading-relaxed text-slate-300">
            兩套工具都有雲端電腦。
            <strong className="text-slate-100">筆電闔上之後，交代出去的工作在雲端那一台上繼續跑</strong>。
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            {TERMS.map((t) => (
              <div key={t.term} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <div className="flex items-center gap-2">
                  <t.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold text-slate-200">{t.term}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.body}</p>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <AnimatedBlock stepIndex={2} className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-5">
            <div className="flex items-center gap-2">
              <UserRound size={16} className="text-sky-300 shrink-0" aria-hidden="true" />
              <span className="text-base font-bold text-sky-100">Muse：我一台，朋友一台</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              兩個 Muse 在對時間的時候，對方傳來的訊息
              <strong className="text-slate-100">在受限制的環境裡處理</strong>
              ，要回出去的內容也要先通過分享規則的檢查。
            </p>
          </AnimatedBlock>

          <AnimatedBlock stepIndex={3} className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-5">
            <div className="flex items-center gap-2">
              <Bot size={16} className="text-indigo-300 shrink-0" aria-hidden="true" />
              <span className="text-base font-bold text-indigo-100">Grok Bot：兩個個人 Bot 共用一台</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              同一個帳號底下開兩個個人 Bot，它們用的是同一台雲端電腦。
              <strong className="text-slate-100">上一個 Bot 留在<Src to="grokTeams">那台電腦</Src>上的客人名單，要當作另一個也可能拿得到</strong>。
            </p>
          </AnimatedBlock>
        </div>

        <Callout
          tone="warn"
          label="要分開處理私人和公司資料"
          stepIndex={4}
          footnote="出處的界線：Grok Bot 的文件說明每一個使用者各有一台自己的虛擬機（文件上寫的是 Firecracker microVM，就是上面說的那種遠端電腦）；Muse Network 的沙箱限制的是對話處理，不能由此推論每個任務都會建立一台新的虛擬機。"
        >
          靠「開兩個 Bot」分不開。真的要分開，
          <strong className="text-slate-100">用公司核准的獨立帳號和環境</strong>。
        </Callout>

        <SourceFoot
          links={[SRC.grokTeams, SRC.museSecurity]}
          secondhand="Gary Chen 的教學影片（10:20 雲端電腦示範）"
        />
      </div>
    </SlideLayout>
  );
}
