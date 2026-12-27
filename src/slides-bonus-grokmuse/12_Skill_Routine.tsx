import { Repeat, BookmarkPlus, Clock4 } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { CopyBlock } from '../components/CopyBlock';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 把剛才的檢查方法存起來（Skill），再決定什麼時候請它跑（Routine）。
 *
 * 出處抄自逐字稿〈各頁資料來源〉第 12 頁那三條，製作時沒有重新開過（見 `_Source.tsx`）。
 *
 * **順序是刻意的：先確認它抓得到那半小時，再存成 Skill，最後才設 Routine。**
 * 反過來做就是把一份還沒驗證過的檢查方法排成每天自己跑，而那時候沒有人在看。
 *
 * **「哪些存進去、哪些每次重讀」那一塊不要併掉。** 它是這一頁最容易做錯的地方：
 * 把這次的日期與箱數一起存進 Skill，下一張單的條件不同，它會照舊的數字檢查而且不會報錯。
 */
const ROUNDS = [
  {
    icon: BookmarkPlus,
    tag: '第一次',
    head: <>確認它抓得到多出來的那一天，再存成 <Src to="grokSkills">Skill</Src></>,
    body: '先用「明天早上備好」那一則測過，它有發現差一天，這份檢查方法才值得存起來重複用。',
  },
  {
    icon: Clock4,
    tag: '第二次',
    head: <>設 <Src to="grokTriggers">Routine</Src>，決定什麼時候讓這一套自己跑一次</>,
    body: '可以每天固定時間檢查，也可以等團隊通訊軟體 Slack 裡出現新的庫存訊息才啟動。',
  },
];

const KEEP = ['要檢查哪幾件事', '不確定時要問誰、問什麼', '全部確認後只擬回覆、不送出'];
const RELOAD = ['客人要的到貨期限', '箱數與品項', '收件地區要幾個工作天'];

const PROMPT = `請把剛才的檢查方法整理成一份 Skill 草稿。每次從該張訂單讀取客人要的到貨期限、箱數與收件地區，再核對庫存、備貨時間、截單時間與配送天數。缺資料就列出要問誰、問什麼。全部確認後只擬回覆，不送出。先讓我看過規則，不要啟用排程。`;

export default function SlideGmSkillRoutine() {
  return (
    <SlideLayout title="下次又有人問到貨，怎麼讓 Bot 自己查？" subtitle="Skills & Routines" icon={Repeat}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ROUNDS.map((r, i) => (
            <AnimatedBlock
              key={r.tag}
              stepIndex={i + 1}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="flex items-center gap-2">
                <r.icon size={15} className="text-slate-500 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-slate-500">{r.tag}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-slate-200">{r.head}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{r.body}</p>
            </AnimatedBlock>
          ))}
        </div>

        <AnimatedBlock stepIndex={3} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4">
            <p className="text-sm font-bold text-sky-300">存進 Skill 的</p>
            <ul className="mt-2 space-y-1.5">
              {KEEP.map((k) => (
                <li key={k} className="text-sm leading-relaxed text-slate-300">
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm font-bold text-slate-200">每一張單重讀的</p>
            <ul className="mt-2 space-y-1.5">
              {RELOAD.map((r) => (
                <li key={r} className="text-sm leading-relaxed text-slate-400">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedBlock>

        <Callout
          tone="warn"
          label="怎麼測"
          stepIndex={4}
          footnote="指令裡要求先回草稿、看過再存。文件沒有寫它存之前會不會先給你看，不確定的時候就自己在指令裡寫明。要讓 Routine 讀 Slack，得先把 Grok Build 的 app 邀進那個頻道，沒有邀進去觸發就不會跑；那個 app 跟 Bot 平常用來讀寫 Slack 的是分開的兩套。實際設定用獲准的測試頻道，演練完把那個 Routine 停用。"
        >
          在取得同意的測試頻道送兩次：先送「明天早上備好」那一版，再送「今天備好」那一版，
          看它的判斷有沒有跟著改。
          <strong className="text-slate-100">在對話裡貼文字，只能確認它看不看得懂</strong>；它會不會自己啟動，要等 Routine 真的排上去才測得出來。
        </Callout>

        <AnimatedBlock stepIndex={5}>
          <CopyBlock label="示範文字" note="先產出規則草稿，不要啟用排程" text={PROMPT} size="xs" />
        </AnimatedBlock>

        <SourceFoot
          links={[SRC.grokSkills, SRC.grokTriggers]}
          secondhand="Gary Chen 的教學影片（17:03 Skills、18:33 Routines）"
        />
      </div>
    </SlideLayout>
  );
}
