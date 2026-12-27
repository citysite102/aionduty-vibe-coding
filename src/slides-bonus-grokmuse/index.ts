/**
 * 補充單元 4-9：Grok Bot 與 Meta Muse（AI On Duty 第一堂課程的補充單元）。
 *
 * **這一疊不在主簡報裡**，用網址參數單獨播：
 *
 *   npm run dev    然後開 http://localhost:5173/?deck=grokmuse
 *   錄製模式        ?deck=grokmuse&clean=1
 *   指定頁與步驟    ?deck=grokmuse&slide=10&step=5
 *   線上            https://citysite102.github.io/aionduty-vibe-coding/?deck=grokmuse
 *
 * 做法照 `src/slides-bonus/` 那一疊（三家工具的這一年），理由也一樣：主簡報的頁碼、
 * `REPLACEMENTS` 的 key、`UNIT_DEFS` 的 `live` 與四十份逐字稿的絕對頁碼全部靠 index 對齊（B-1），
 * 插 23 頁進去要推的東西比這一疊本身還多，而這一疊跟那九個章節沒有依賴關係。
 * 所以它走自己的陣列，`App.tsx` 的 `DECKS` 多一筆就好。
 *
 * 套用的規範：A 章（色彩、節奏、Tailwind）、C 章（會過期的內容）、D 章（中文寫作）全套。
 * 不套的只有 B 章那些 index 推移的規則，因為這一疊沒有 `REPLACEMENTS`、沒有分節頁、
 * 也沒有錄製單元，`npm run check:slides` 與 `check:rec` 都不會掃到它。
 *
 * ## 內容來源
 *
 * 整疊是從 `AI-On-Duty-Grok-Bot-Meta-Muse.md` 這份逐字稿做出來的，一頁對一頁，
 * 標題沿用逐字稿的小標。**出處是抄逐字稿的〈各頁資料來源〉，製作時沒有逐條重開一次**，
 * 所以 `SourceFoot` 印的是「出處整理 2026-12」而不是查證日（C-1，細節寫在 `_Source.tsx`）。
 * 要宣稱查證過，先真的去開那 37 條網址。
 *
 * ## 結構沿用去年的單元 4-7
 *
 * 去年那一份（`單元4-7.pdf`）只有三頁：封面，加上一家一頁的四格名片
 * （核心定位／關鍵優勢／最佳應用場景／生態系整合）。**那個骨架留著**：
 * 第 2、3 頁就是 Meta Muse 與 Grok Bot 的名片頁，版型與四格的名字照抄，
 * 只有第二格改成「關鍵能力」（原版放的是跑分，這門課不收沒有可查證來源的數字，D-2），
 * 第三格的「場景」照 D-3 改成「情境」。
 * 名片頁之後才是今年新增的教學內容：一個改期的案例從頭走到尾。
 *
 * **兩頁名片要一起改。** 版型、欄位、順序只動一邊，兩頁並排看就會像在講不同層級的東西。
 *
 * ## 三件刻意的事，不要當成違規去改掉
 *
 * 1. **問句標題有十一頁。** D-5 寫的是提問句與情境開場「同一節各最多兩頁」，
 *    而這一疊整疊就是一節。這裡刻意不照那一條，因為這個單元的教法本身就是
 *    一頁拋一個學員會撞到的問題再解答，而逐字稿的口白是照著那些標題寫的，
 *    改標題等於要重寫口白。要收斂的話，該動的是哪幾頁合併，不是把問句換成名詞短語。
 * 2. **只有「有外部事實」的頁面掛 `SourceFoot`。** bonus 那一疊每一頁都掛，
 *    因為它整個單元在講別人家的產品；這一疊有一半是模擬案例（那封信、四則訊息、
 *    兩次更新、最後那個練習），那幾頁沒有外部事實可以掛。
 * 3. **兩個產品用 icon 區分，不用品牌色。** `BrandLogos` 裡沒有 Grok 與 Meta 的字形，
 *    而憑印象補 SVG 路徑會畫出一個看不出是誰的圖形。所以 Muse 固定用 `UserRound`、
 *    Grok Bot 固定用 `Bot`，整疊同一個 icon 對同一個產品（A-1）。
 *    要補品牌 Logo 的話，去 simple-icons 取實際路徑內嵌進 `BrandLogos.tsx`，
 *    不要 import 套件也不要連外部網址。
 *
 * ## 2026-12-26 案例從「改課」換成「訂單到貨」
 *
 * 講師指定。原本的版本用教室、助教、30 組實作帳號當條件，那是講師自己的工作，
 * 一般職場的學員對不上。**教學骨架一步都沒變**，只換題材：
 * 一句「看起來已經可以答應」的回覆，底下還缺一個條件。
 *
 * **逐字稿（`~/Desktop/AI-On-Duty-Grok-Bot-Meta-Muse.md`）2026-12-27 跟著重寫了**，
 * 21 頁一頁對一頁，小標與這裡的 `title` 一字不差。改投影片的標題時那一份要一起改（B-6c），
 * 它不在 `逐字稿/` 底下，所以 `npm run check:transcripts` 掃不到，只能靠人對。
 *
 * ## 案例的數字綁在一起，改一個要回頭對
 *
 * 訂單案例從 `02_Case` 一路用到 `11_Update_Confirmed`，同一組條件出現在好幾頁：
 * **今天是週二**、這張單 15:00 確認完、包裝與貼單 40 分鐘、物流 16:30 取件
 * （`03` 的時間軸與它的示範文字）、客人要週五下班前、一般件兩個工作天、
 * 收件地區多一天、倉庫先說明天早上備好再更正成今天備好
 * （`09`、`10`、`11` 與 `19` 的驗收表）。
 * 推算鏈是：今天出貨 ＋ 兩天 ＝ 週四，多一天 ＝ **週五**（趕得上）；
 * 明天出貨 ＋ 兩天 ＝ 週五，多一天 ＝ **週六**（差一天）。
 * **動任何一個數字，上面每一處都要跟著改**，而且畫面上印的要跟複製鈕拿到的是同一份（A-4）。
 *
 * 加頁就在 `GROKMUSE_SLIDES` 加一筆，順序就是播放順序，沒有別的地方要同步。
 */
import type React from 'react';

import Cover from './01_Cover';
import MuseProfile from './01b_Muse_Profile';
import GrokProfile from './01c_GrokBot_Profile';
import Setup from './01d_Setup';
import Case from './02_Case';
import MuseSaves from './03_Muse_Saves';
import MuseNetwork from './04_Muse_Network';
import LlamaToMuse from './05_Llama_To_Muse';
import MetaPeople from './06_Meta_People';
import MetaAcquisitions from './07_Meta_Acquisitions';
import GrokSetup from './08_GrokBot_Setup';
import GrokAsk from './09_GrokBot_Ask';
import UpdateHalfHour from './10_Update_Half_Hour';
import UpdateConfirmed from './11_Update_Confirmed';
import SkillRoutine from './12_Skill_Routine';
import MultiAgents from './12b_Multi_Agents';
import MultiOrTeam from './13_Multi_Or_Team';
import CloudComputer from './14_Cloud_Computer';
import ReadOrSend from './15_Read_Or_Send';
import DmOrChannel from './16_DM_Or_Channel';
import WhoReplies from './17_Who_Replies';
import Transfer from './18_Transfer';
import Appendix from './19_Appendix';

/** 操作列的分組名與單元名都用這一個。 */
export const GROKMUSE_TITLE = '補充單元 4-9：Grok Bot 與 Meta Muse';

/** 標題要跟各頁 `SlideLayout` 的 `title` 一字不差，那是下拉選單用的副本（D-5）。 */
export const GROKMUSE_SLIDES: { Component: React.ComponentType; title: string }[] = [
  { Component: Cover, title: 'Grok Bot 與 Meta Muse' },
  { Component: MuseProfile, title: 'Meta Muse：會主動提議的個人 AI 代理' },
  { Component: GrokProfile, title: 'Grok Bot：有自己電腦的 AI 同事' },
  { Component: Setup, title: '兩個工具各自要什麼帳號與方案' },
  { Component: Case, title: '同一天的兩件事：週末的飯局與客人的訂單' },
  { Component: MuseSaves, title: '把 IG 收藏的店，整理成一份地圖清單' },
  { Component: MuseNetwork, title: '直接問他就好，為什麼要讓助理去問？' },
  { Component: LlamaToMuse, title: '去年介紹 Llama，今年為什麼講 Muse？' },
  { Component: MetaPeople, title: 'Meta 找誰來做模型、產品與企業平台？' },
  { Component: MetaAcquisitions, title: 'Meta 收購了哪些公司？' },
  { Component: GrokSetup, title: '建立一個專門查到貨的「訂單助理」' },
  { Component: GrokAsk, title: '如果只請它整理訊息，會漏掉什麼？' },
  { Component: UpdateHalfHour, title: '「30 箱都有現貨，明天早上備好」' },
  { Component: UpdateConfirmed, title: '「30 箱今天備好，趕得上截單」' },
  { Component: SkillRoutine, title: '下次又有人問到貨，怎麼讓 Bot 自己查？' },
  { Component: MultiAgents, title: '一張急單三件事，三個 Bot 分頭查' },
  { Component: MultiOrTeam, title: '我需要多個 Bot，還是需要和同事共用？' },
  { Component: CloudComputer, title: '雲端電腦是配給人，還是配給 Bot？' },
  { Component: ReadOrSend, title: '我讓助理讀信，它就能替我寄信嗎？' },
  { Component: DmOrChannel, title: 'Team Bot 的私訊和頻道，用哪台電腦？' },
  { Component: WhoReplies, title: '這個回覆，最後由誰發？' },
  { Component: Transfer, title: '業務說「客戶 OK 了」，就能排人嗎？' },
  { Component: Appendix, title: '三則模擬更新與預期判斷（附錄）' },
];
