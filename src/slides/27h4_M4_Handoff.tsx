import { ClipboardCheck } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';

/**
 * 單元 7-5 第四頁。2026-11 新增，影片裡還沒有這一段。
 * 單元的職務分工寫在 `27h_M4_WhichPath` 檔頭。
 *
 * ── 這一頁的職務 ────────────────────────────────────────────
 * 交接規格的四個欄位（Input／Output／Acceptance／Exception），
 * 並且用週報流程裡的「資料驗證」那一塊示範一份填滿的規格。
 *
 * ⚠ **中間那份規格不要改回抽象說明**（2026-11-17 講師指定）。這一頁的價值在於
 * 學員看得到一份真的填得出來的規格長什麼樣；只講四個欄位的定義，他回去還是寫不出來。
 * 四個欄位的內容跟 `27h3_M4_WeeklyGraph` 那張流程圖的「資料檢查」是同一塊，
 * **改那一頁要回來對**（B-6）。
 *
 * **不要在這裡重教退回單**（`27g4_M4_GraphNodes` 有一份可以複製的），
 * Exception 那一欄只寫這一塊的退回規則，格式沿用那張單子。
 *
 * ⚠ 最後那段「人那一格也要有期限」不要刪。整個章節七的圖裡，人只出現在最後點頭那一格，
 * 但真實工作最常卡住的就是等人回覆。
 *
 * 用色：四個欄位名稱與那份規格 sky，其餘灰階，合計一種（A-1）。
 */

/** 交接規格的四個欄位。英文照原詞，中文是這門課的講法。 */
const FIELDS = [
  { en: 'Input', zh: '要拿到什麼', v: '這一塊開工之前，需要誰交出來的哪些東西。' },
  { en: 'Output', zh: '必須交付什麼', v: '做完之後交出一個看得到的東西：檔案、表格、清單。' },
  { en: 'Acceptance', zh: '怎麼確認完成', v: '一條驗得了的條件，加上驗的人是程式、另一個模型，還是你。' },
  { en: 'Exception', zh: '出問題怎麼辦', v: '退回哪一塊、最多幾次、哪一種狀況要停下來等人決定。' },
];

/** 「資料驗證」那一塊的完整規格。這是這一頁的本體，不要壓成一句話。 */
const SPEC = [
  {
    en: 'Input',
    rows: [
      '銷售、流量、客服三份原始數字',
      '每一份都標明來源系統與抓取時間',
      '期間統一寫成上週一到上週日',
    ],
  },
  {
    en: 'Output',
    rows: [
      '一張檢查結果表：每一份資料各一列',
      '列出缺漏的欄位、對不上的指標、看起來異常的數字',
      '最後一欄寫「可以往下走」或「要補資料」',
    ],
  },
  {
    en: 'Acceptance',
    rows: [
      '三份的期間一致',
      '同一個指標在三份裡是同一套算法',
      '該有的欄位沒有空白',
      '四項全過才算完成，由你看一眼就能確認',
    ],
  },
  {
    en: 'Exception',
    rows: [
      '缺漏：退回那一個來源補齊，最多兩次',
      '指標定義對不上：停下來問人要用哪一套，不要自己選',
      '來源當天給不出資料：往下走，但在週報上標明這一塊是舊的',
    ],
  },
];

/** 其餘三塊的規格摘要，跟週報流程那一頁的四塊對得起來。 */
const OTHERS = [
  { unit: '資料蒐集', io: '讀你定的期間與指標清單，交出三份原始數字', ex: '來源沒回應就記下來，不要用估的填' },
  { unit: '分析與撰寫', io: '讀檢查通過的那三份，交出週報草稿', ex: '數字跟來源對不上就退回這一塊重寫' },
  { unit: '審閱與寄送', io: '讀草稿，交出核准紀錄與寄出去的那一封', ex: '要改就退回草稿，最多兩次' },
];

export default function SlideHandoff() {
  return (
    <SlideLayout
      title="工作交接前，必須確認四件事"
      subtitle="Input / Output / Acceptance / Exception"
      icon={ClipboardCheck}
    >
      <div className="max-w-5xl mx-auto w-full space-y-4 pb-6">

        {/* 一、四個欄位 */}
        <AnimatedBlock stepIndex={1} className="rounded-2xl border border-slate-800 bg-slate-950 px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
            {FIELDS.map((f) => (
              <div key={f.en} className="flex gap-3 items-baseline">
                <span className="font-mono text-sm text-sky-400 w-24 shrink-0">{f.en}</span>
                <div>
                  <p className="text-slate-100 text-base font-bold">{f.zh}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.v}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        {/* 二、資料驗證那一塊的完整規格 */}
        <AnimatedBlock stepIndex={2} className="rounded-2xl border border-sky-500/25 bg-sky-500/5 px-6 py-4">
          <h3 className="text-sky-300 text-base font-bold mb-1">填滿一份看看：週報流程裡的「資料驗證」</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-3">
            同一塊工作，四個欄位各寫得出這些東西，它才交得出去。
          </p>
          <div className="space-y-2.5">
            {SPEC.map((s) => (
              <div key={s.en} className="grid grid-cols-[6.5rem_1fr] gap-4 items-baseline">
                <span className="font-mono text-sm text-sky-300">{s.en}</span>
                <ul className="space-y-0.5">
                  {s.rows.map((r) => (
                    <li key={r} className="text-slate-200 text-sm leading-relaxed flex gap-2">
                      <span className="text-slate-600 shrink-0">·</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AnimatedBlock>

        {/* 三、其餘三塊 */}
        <AnimatedBlock stepIndex={3} className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4">
          <h3 className="text-slate-100 text-base font-bold mb-3">同一張流程的另外三塊</h3>
          <div className="overflow-x-auto">
            <div className="min-w-[660px]">
              <div className="grid grid-cols-[7rem_1.5fr_1.2fr] gap-4 pb-2 border-b border-slate-800 font-mono text-xs text-slate-500">
                <span>這一塊</span>
                <span>Input 與 Output</span>
                <span>Exception</span>
              </div>
              {OTHERS.map((o) => (
                <div
                  key={o.unit}
                  className="grid grid-cols-[7rem_1.5fr_1.2fr] gap-4 py-2.5 border-b border-slate-800/70 last:border-0 items-baseline"
                >
                  <span className="text-slate-100 text-base font-bold">{o.unit}</span>
                  <span className="text-slate-300 text-sm leading-relaxed">{o.io}</span>
                  <span className="text-slate-400 text-sm leading-relaxed">{o.ex}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedBlock>

        <Callout tone="muted" stepIndex={4}>
          四格裡有一格寫不出來，那一塊就還不能交出去跑。
          <strong className="text-slate-300">Input 寫不出來，代表它要的東西還沒有人負責產出；
          Acceptance 寫不出來，代表你自己還不知道要怎麼驗。</strong>
          <span className="block mt-2">
            執行者是人的那一塊也要寫完整。
            審閱那一格少了期限跟要看什麼，整條流程會停在那個人身上，而且沒有人知道它停在哪。
          </span>
        </Callout>

      </div>
    </SlideLayout>
  );
}
