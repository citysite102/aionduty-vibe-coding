import { Split, UserRound, Bot } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { AskFirst } from '../components/AskFirst';
import { Callout } from '../components/Callout';

/**
 * 這一頁把整個單元的兩個案例並排放出來：一件日常，一件工作。
 *
 * **2026-12-27 改成兩個案例（講師）。** 原本整疊只有一個訂單案例，Muse 被拿去算出貨時間，
 * 那不是一般人會拿個人助理做的事，也完全用不到 Meta 自家服務連動的優勢。
 * 現在是 **Muse 走日常（`03`、`04`），Grok Bot 走工作（`08` 之後）**，
 * 兩邊各自有自己的案例，最後在 `17_Who_Replies` 用同一組問題收回來。
 *
 * 這一頁沒有外部事實，所以不掛 `SourceFoot`（理由見 `_Source.tsx`）。
 *
 * **訂單那一邊的細節刻意不在這裡展開**，只放三個待確認的項目。
 * 完整條件（今天是週二、30 箱、週五下班前、截單 16:00）在 `08` 交代，
 * 那裡才是 Grok Bot 那一段的起點，提早講學員記不住。
 */
const SIDES = [
  {
    icon: UserRound,
    tag: '日常情境',
    tool: 'Meta Muse',
    head: '週日想跟朋友吃一頓飯',
    items: [
      '我在 Instagram 收藏過七家店，哪一家週日有開',
      '從家裡過去要多久',
      '朋友那天中午有沒有空',
    ],
    why: '前兩件在我自己的帳號裡，第三件問朋友一句就有，不用經過公司任何人。',
    mine: true,
  },
  {
    icon: Bot,
    tag: '工作情境',
    tool: 'Grok Bot',
    head: '客人問這批貨週五到不到',
    items: [
      '倉庫還有沒有 30 箱',
      '今天的截單趕不趕得上',
      '收件地區要幾個工作天',
    ],
    why: '答案散在三四個人手上。Bot 不會知道庫存，它的工作是核對回來的答案夠不夠、還缺誰。',
    mine: false,
  },
];

export default function SlideGmCase() {
  return (
    <SlideLayout title="同一天的兩件事：週末的飯局與客人的訂單" subtitle="Two cases" icon={Split}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          今天是週二。手機上同時有兩件事等著處理，
          <strong className="text-slate-100">一件是我自己的，一件要跟公司裡的人對過才算數</strong>。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SIDES.map((s, i) => (
            <AnimatedBlock
              key={s.tag}
              stepIndex={i + 2}
              className={`flex flex-col gap-2 rounded-xl border p-5 ${
                s.mine ? 'border-sky-500/30 bg-sky-500/10' : 'border-indigo-500/30 bg-indigo-500/10'
              }`}
            >
              <div className="flex items-center gap-2">
                <s.icon
                  size={16}
                  className={`shrink-0 ${s.mine ? 'text-sky-300' : 'text-indigo-300'}`}
                  aria-hidden="true"
                />
                <span className={`font-mono text-xs tracking-widest ${s.mine ? 'text-sky-300' : 'text-indigo-300'}`}>
                  {s.tag}
                </span>
                <span className="ml-auto text-xs text-slate-400">{s.tool}</span>
              </div>
              <p className={`text-base font-bold ${s.mine ? 'text-sky-100' : 'text-indigo-100'}`}>{s.head}</p>
              <ul className="space-y-1">
                {s.items.map((it) => (
                  <li key={it} className="text-sm leading-relaxed text-slate-300">
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-1 border-t border-slate-100/10 pt-2 text-sm leading-relaxed text-slate-400">
                {s.why}
              </p>
            </AnimatedBlock>
          ))}
        </div>

        <AnimatedBlock stepIndex={4}>
          <AskFirst note="這兩件事，你會交給同一個助理嗎？" />
        </AnimatedBlock>

        {/*
          **2026-12-27 重寫兩次（講師說太 AI、copy-reviewer 複查）。** 原本那一塊犯了三件事：
          開頭是一句抽象的判斷依據，讀起來像結論但沒有內容；接著是一組左右對照的對仗；
          而且用位置代稱指上面的卡片，版面一換就指錯（D-2 的空心的詞）。
          現在直接講那兩件事本身，兩半刻意不對稱。
          原本還掛了一條「兩邊都可以反過來用」的 footnote，**那一句搬去 `17_Who_Replies` 了**：
          兩頁寫得幾乎一字不差（B-5），而它放在學員看過一個完整分法之後才有用。
        */}
        <Callout tone="focus" label="為什麼這兩件要分開" stepIndex={5}>
          週末吃飯那幾件，
          <strong className="text-slate-100">我自己查得到，頂多再問一個朋友</strong>
          。訂單那邊要等倉庫、出貨組、物流各回一句話，少一個人就卡住。
        </Callout>
      </div>
    </SlideLayout>
  );
}
