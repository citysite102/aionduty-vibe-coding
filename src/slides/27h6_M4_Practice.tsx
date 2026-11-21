import { PencilRuler } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 單元 7-5 第六頁，也是最後一頁。2026-11 新增，影片裡還沒有這一段。
 * 單元的職務分工寫在 `27h_M4_WhichPath` 檔頭。
 *
 * ── 這一頁的職務 ────────────────────────────────────────────
 * 練習頁。三個不同領域的情境，每一個只給「手上有什麼、要做哪幾件事」，
 * **不給排好的流程**，讓學員自己回答那四個問題。
 *
 * ⚠ **參考答案一律放講師備註，不要印在這一頁**（2026-11-17 講師指定）。
 * 印上去這一頁就變成第三個範例，學員會用看的而不是用想的。
 * 答案寫在 `逐字稿/7-5_*.md` 這一頁的講師備註裡。
 *
 * 第一個情境（營運週報）是前面排過的那一個，標著「前面排過」當對照組：
 * 學員可以先拿它確認自己的四個答案對不對，再去做另外兩個。
 * **不要把它換掉**，少了對照組，另外兩個情境對沒有流程經驗的學員太空。
 *
 * 三個情境的工作清單刻意**沒有排順序**，裡面同時混著可以並行的、有依賴的、
 * 會分兩條路的，以及一定要人看的。改清單的時候要維持這四種都在。
 *
 * 用色：四個問題與收尾的 focus 框 sky，其餘灰階，合計一種（A-1）。
 */

/** 練習要回答的四個問題。順序跟這個單元教的順序一致。 */
const QUESTIONS = [
  '哪幾件可以同時做？',
  '哪幾件有先後，是誰的產出傳給誰？',
  '哪裡會因為結果不同而走兩條路？',
  '哪一步一定要人看過才算數？',
];

/**
 * 三個情境。每一個只給手上有的東西與要做的事，順序刻意打散。
 * 參考答案在逐字稿的講師備註，不要搬上來。
 */
const CASES = [
  {
    title: '每週營運報告',
    tag: '前面排過',
    have: '三個部門的數字、上週的報告格式、主管週一早上要看',
    todo: ['拿銷售數字', '拿流量數字', '拿客服數字', '檢查三份對不對得起來', '分析變化', '寫成草稿', '寄給主管'],
  },
  {
    title: '新產品上線前的檢查',
    have: '功能清單、測試案例、文案與圖片、價格與方案設定、預定上線時間',
    todo: ['逐項驗功能', '校對文案與圖片', '確認價格與方案設定', '準備客服問答集', '安排上線後要看哪些數字', '決定是否上線'],
  },
  {
    title: '客戶意見蒐集與問題處理',
    have: '表單回覆、客服信件、App 評論，每週各給產品與客服一份清單',
    todo: ['收表單回覆', '收客服信件', '收 App 評論', '分類與去掉重複', '挑出當天要回的客訴', '整理成產品端的清單', '寫客服回覆範本', '送出前請人看過'],
  },
];

export default function SlidePractice() {
  return (
    <SlideLayout
      title="練習：三種日常工作，你會怎麼安排？"
      subtitle="Your Turn"
      icon={PencilRuler}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-sky-500/25 bg-sky-500/5 px-6 py-4">
          <h3 className="text-sky-300 text-base font-bold mb-2.5">每個情境要回答的四個問題</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
            {QUESTIONS.map((q, i) => (
              <div key={q} className="flex gap-3 items-baseline">
                <span className="font-mono text-sm text-slate-500 shrink-0">{i + 1}</span>
                <span className="text-slate-200 text-base leading-relaxed">{q}</span>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2} className="space-y-3">
          {CASES.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-800 bg-slate-950 px-6 py-4">
              <div className="flex items-baseline gap-3 flex-wrap mb-1.5">
                <h3 className="text-slate-100 text-base font-bold">{c.title}</h3>
                {c.tag && (
                  <span className="rounded-md border border-slate-700 px-2 py-0.5 text-slate-400 text-xs">
                    {c.tag}
                  </span>
                )}
                <span className="text-slate-500 text-sm">手上有：{c.have}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.todo.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-slate-200 text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </AnimatedBlock>

        <Callout tone="focus" stepIndex={3} label="這個月可以做的一件事">
          每個情境的工作項目都沒有排順序，由你自己安排。第一個情境前面排過，
          可以先用它核對自己的四個答案，再做另外兩個。
          <span className="block mt-2">
            接著挑一件這個月至少還會再做兩次的工作，照前面那段指令讓 AI 先提問、再排一次流程。
            <strong className="text-slate-100">排完先不要執行</strong>，
            拿到流程之後確認兩件事：哪些步驟每次都在等別人回覆，以及哪一個步驟沒有人驗收。
          </span>
        </Callout>

      </div>
    </SlideLayout>
  );
}
