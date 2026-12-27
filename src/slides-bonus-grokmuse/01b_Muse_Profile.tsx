import { UserRound, Crosshair, Zap, ClipboardList, Boxes } from 'lucide-react';
import type React from 'react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { SourceFoot, Src, SRC } from './_Source';
import museMascot from '../../assets/grokmuse/muse-mascot.jpg';

/**
 * 產品名片頁（一）：Meta Muse。
 *
 * **版型沿用去年單元 4-7 那一份簡報**（`單元4-7.pdf`）：左欄放產品名與一句定位，
 * 右邊 2×2 四格。四格的名字也照著那一版，只有第二格從「關鍵優勢」改成「關鍵能力」，
 * 因為原版那一格放的是跑分（ARC-AGI-2 15.9% 那一類），這門課的規範不收沒有可查證來源的
 * 數字（D-2），改成列得出來的能力比較誠實，而且學員拿得去對自己的畫面。
 *
 * **每一格是「一句結論（`point`）＋ 撐住它的例子（`items`）」，不是三條並列的清單。**
 * 2026-12-27 改的，講師的回饋是後兩格「只是放了幾個情境」，讀完不知道什麼時候該用它。
 * 所以第三格的結論寫的是**判斷依據**（資料在誰手上），而且同時給「合的」與「不合的」；
 * 第四格的結論寫的是**它接到哪一邊**，跟 Grok Bot 那一頁剛好成對：
 * Muse 接的是你的生活帳號，Grok Bot 接的是你的工作軟體。**改一邊要回去看另一邊。**
 *
 * **最後查證：2026-12-27**，真的開過 about.fb.com 2026-09 那一篇。抄回來的原文（C-1）：
 *   「a secure, private personal AI agent that proactively helps with people's goals
 *    and suggests ideas」
 * 官方自己舉的例子就是**把 Instagram 收藏的食譜 reels 變成購物清單**；
 * WhatsApp 可以直接跟它對話；權限是一個 app 一條，可以只給讀不給寄，
 * 隨時改得掉或斷得開，也可以選擇不讓互動拿去訓練模型。
 *
 * `museSafety`（muse.ai 的安全那一篇）同日補開，原文：「You and your Muse share your own
 * dedicated computer in the cloud」「a real up-to-date Chromium based browser」，
 * 權限可以是「one-time, session-scoped, task-scoped, time-bounded, or perpetual」。
 *
 * 兩個模型的差別同日查自官方頁（C-1）：
 *   Muse Spark　about.fb.com 2026-04：「the first model in our new Muse series」，
 *               「small and fast by design」，推理面向科學、數學、健康。
 *   Muse Wonder about.fb.com 2026-10：「built on the groundwork we laid with Muse Spark」，
 *               多了 Active Memory（「carry what matters to you across conversations」）
 *               與 Active Focus（「keep working toward your goal when a task gets hard,
 *               try other approaches, recover from errors」）。
 *
 * **那一篇沒有提到 Threads 與 Facebook，所以畫面上不要寫這兩個。**
 * 要加回去，先找到官方寫明的那一句（C-2）。
 *
 * 「把收藏的店整理成一份地圖清單」是講師給的例子，官方沒有逐字寫過，
 * 但它跟官方那個食譜清單是同一個形狀（讀收藏、產出一份清單），所以留著。
 *
 * 左欄那張圖是 Muse 的官方形象照（講師提供，2026-12-27）。
 * 放在 `assets/grokmuse/`，不要改成外部網址（A-4）。
 *
 * **這一頁跟 `01c_GrokBot_Profile` 是一對，版型要一模一樣。** 改其中一邊的欄位、
 * 字級或順序，另一邊要跟著改，否則兩頁並排看就會像在講不同層級的東西。
 */
type Cell = {
  icon: typeof Crosshair;
  head: string;
  tag?: string;
  point: string;
  items: React.ReactNode[];
  lead?: boolean;
};

const CELLS: Cell[] = [
  {
    icon: Crosshair,
    head: '核心定位',
    tag: '日常情境',
    point: '只服務你一個人的助理。你說過想做的事，它會主動提下一步。',
    items: [
      '處理的是我一個人的事：行程、收藏、要買的東西',
      '哪些 app 連進來、連到什麼程度，一條一條自己選，隨時改得掉',
      '要動到別人之前，先回來問你',
    ],
    lead: true,
  },
  {
    icon: Zap,
    head: '關鍵能力',
    point: '說一句話交代，它在自己的雲端電腦上把事情做完。',
    items: [
      '在 WhatsApp 裡就能直接跟它講，不用再開一個 app',
      <>經你同意之後，看得到 <Src to="museIntro">Instagram 的收藏</Src></>,
      '有自己的瀏覽器會去查資料，筆電闔上之後也還在查',
      <>
        <Src to="museNetwork">Muse Network</Src>：兩個人的 Muse 可以互相聯絡
      </>,
    ],
  },
  {
    icon: ClipboardList,
    head: '最佳應用情境',
    point: '資料本來就在你自己的帳號裡，而且做完只給你一個人看。',
    items: [
      '合的：把收藏的食譜整理成購物清單、把收藏過的店整理成地圖清單',
      '不合的：要三個同事各回一句才有答案的事，它問不到那三個人',
    ],
  },
  {
    icon: Boxes,
    head: '生態系整合',
    point: '它接的是你的生活帳號，所以那些資料不用再貼一次給它。',
    items: [
      '資料來源：Instagram 的收藏、WhatsApp 的對話，都是 Meta 自家的',
      <>
        底層模型：<Src to="museSpark">Spark</Src> 小而快；
        <Src to="museWonder">Wonder</Src> 會跨對話記住重點，卡住的時候換個方法再試
      </>,
      <>
        權限檢查：每一個對外的動作都要過 <Src to="museSecurity">Sentinel</Src>，
        它跟 Muse 是分開的兩支
      </>,
    ],
  },
];

export default function SlideGmMuseProfile() {
  return (
    <SlideLayout title="Meta Muse：會主動提議的個人 AI 代理" subtitle="Profile" icon={UserRound}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-4">
          <AnimatedBlock stepIndex={1} className="flex flex-col justify-center gap-3">
            <img
              src={museMascot}
              alt="Meta Muse 的形象照：一個戴著耳機、坐在筆電前的毛絨角色"
              className="w-full rounded-xl border border-slate-800 object-cover"
            />
            <div className="text-2xl font-bold text-slate-100">Meta Muse</div>
          </AnimatedBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CELLS.map((c, i) => (
              <AnimatedBlock
                key={c.head}
                stepIndex={i + 2}
                className={`rounded-xl border p-4 ${
                  c.lead ? 'border-sky-500/30 bg-sky-500/10' : 'border-slate-800 bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 border-b border-slate-100/10 pb-2">
                  <c.icon
                    size={16}
                    className={c.lead ? 'text-sky-300 shrink-0' : 'text-slate-500 shrink-0'}
                    aria-hidden="true"
                  />
                  <span className={`text-sm font-bold ${c.lead ? 'text-sky-100' : 'text-slate-200'}`}>
                    {c.head}
                  </span>
                  {c.tag && (
                    <span className="ml-auto rounded-full border border-sky-500/30 px-2 py-0.5 font-mono text-xs text-sky-300">
                      {c.tag}
                    </span>
                  )}
                </div>
                {/*
                  `point` 是這一格的結論，`items` 是撐住它的例子。兩層的字級與灰階要有差，
                  不然又會變回四條並列的清單（2026-12-27 講師回饋）。
                */}
                <p className={`mt-2 text-sm font-bold leading-relaxed ${c.lead ? 'text-sky-100' : 'text-slate-100'}`}>
                  {c.point}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {c.items.map((it, k) => (
                    <li key={k} className="text-sm leading-relaxed text-slate-400">
                      {it}
                    </li>
                  ))}
                </ul>
              </AnimatedBlock>
            ))}
          </div>
        </div>

        <SourceFoot
          links={[SRC.museIntro, SRC.museSafety, SRC.museNetwork, SRC.museSecurity, SRC.museSpark, SRC.museWonder]}
          checked="2026-12-27"
        />
      </div>
    </SlideLayout>
  );
}
