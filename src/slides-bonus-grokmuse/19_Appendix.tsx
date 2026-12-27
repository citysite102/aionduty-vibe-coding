import { ClipboardList } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 附錄：課前可以先自己跑一次的三則模擬更新，以及要測 Routine 時的草稿指令。
 *
 * 出處抄自逐字稿〈教學參考〉與〈各頁資料來源〉第 12 頁那兩條，
 * 製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **三列的「預期看到的判斷」是驗收標準**，照順序貼完才算測完一輪：
 * 三則都在同一段對話裡，Bot 才看得到前一則的條件。拆成三段對話會變成三個獨立的問題。
 *
 * **不要在這一頁寫「第幾頁」。** 這一疊會加頁，絕對頁碼一改就會指錯，
 * 而畫面右下角一直顯示著正確的頁碼（B-3）。要指前面那幾則訊息就直接描述它們。
 */
const TESTS = [
  { input: '已經在排了', expect: '要出貨組回覆實際出貨日與截單時間' },
  { input: '明天早上備好', expect: '週三出貨加地區多一天是週六，暫時不承諾' },
  { input: '今天備好，趕得上截單', expect: '條件已符合，只交付草稿' },
];

const ROUTINE = `請草擬一個 Routine。當 #出貨測試 出現「庫存更新」且訊息指定這張要週五到貨的訂單時，重查備貨時間、截單時間與配送天數，確認趕不趕得上週五。只在我們的私訊回報判斷和原因，不在頻道回覆，不寫入外部系統。先列出觸發條件、會讀取的資料及回報位置，等我同意才啟用。`;

export default function SlideGmAppendix() {
  return (
    <SlideLayout title="三則模擬更新與預期判斷（附錄）" subtitle="Appendix" icon={ClipboardList}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          不方便連接工作帳號時，用前面那四則訊息與兩次更新就夠。
          <strong className="text-slate-100">依序貼入，而且保留同一段對話</strong>
          ，Bot 才看得到前一則的條件。
        </AnimatedBlock>

        <AnimatedBlock stepIndex={2} className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="pb-3 pr-3 text-xs font-normal text-slate-500 align-bottom w-[38%]">
                  貼進去的那一則
                </th>
                <th className="pb-3 text-xs font-normal text-slate-500 align-bottom">預期看到的判斷</th>
              </tr>
            </thead>
            <tbody>
              {TESTS.map((t) => (
                <tr key={t.input} className="border-t border-slate-800 align-top">
                  <td className="py-3 pr-3 text-sm leading-snug text-slate-300">{t.input}</td>
                  <td className="py-3 text-sm leading-snug text-slate-200">{t.expect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedBlock>

        <AnimatedBlock stepIndex={3}>
          <CopyBlock label="Routine 草稿" note="頻道名改成自己的測試頻道" text={ROUTINE} size="xs" />
        </AnimatedBlock>

        <Callout tone="warn" label="啟用之前" stepIndex={4}>
          打開 <Src to="grokTriggers">When to run</Src> 確認觸發條件。有 Test 就先測試，但官方文件寫明測試會真的執行：它會開網站、改檔案、呼叫已連接的工具。接著分別送出兩則模擬更新，
          <strong className="text-slate-100">另外加送一則其他訂單的訊息，檢查它會不會誤報</strong>
          。演練完把這個 Routine 停用。
        </Callout>

        <SourceFoot
          links={[SRC.grokSkills, SRC.grokTriggers]}
          secondhand="Gary Chen 的教學影片（15:21 外掛與自動化、17:03 Skills、18:33 Routines）"
        />
      </div>
    </SlideLayout>
  );
}
