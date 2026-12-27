/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Type, Timer, Wrench } from 'lucide-react';
import { SlideContext } from './components/SlideLayout';
import { CountdownOverlay } from './components/CountdownOverlay';
import { openCountdown } from './components/countdownBus';

import Slide01 from './slides/01_Cover';
import Slide01b from './slides/01b_PreFlight';
import Slide02 from './slides/02_Philosophy';
import Slide02a from './slides/02a_CoreAssets';
import Slide02b from './slides/02b_Div_Intro';
import Slide03 from './slides/03_Intro_Vibe';
import Slide03b from './slides/03b_Intro_Agentic';
import Slide04 from './slides/04_Intro_Spectrum';
import Slide04c from './slides/04c_Intro_VibeVsAgentic';
import Slide04b from './slides/04b_LLM_Math_Limits';
import Slide04b2 from './slides/04b2_LLM_Prompt';
import Slide04b3 from './slides/04b3_LLM_PromptDrill';
import Slide04b4 from './slides/04b4_LLM_PromptPractice';
import Slide05 from './slides/05_Intro_Cases';
import Slide04b5 from './slides/04b5_LLM_Expiry';
import Slide07 from './slides/07_Div_Terminal';
import Slide07b from './slides/07b_Div_TerminalTrack';
import Slide09 from './slides/09_M1_CodeIntro';
import Slide09a from './slides/09a_M1_Benchmarks';
import Slide09b from './slides/09b_M1_TopicsOverview';
import Slide10 from './slides/10_M1_TerminalBasics';
import Slide10a from './slides/10a_M1_WarpTerminal';
import Slide10b from './slides/10b_M1_API_Basics';
import Slide10b2 from './slides/10b2_M1_API_Agent';
import Slide10b3 from './slides/10b3_M1_API_Docs';
import Slide10c from './slides/10c_M1_WebArch';
import Slide10c2 from './slides/10c2_M1_WebArchDuties';
import Slide10c3 from './slides/10c3_M1_Deploy';
import Slide10d0 from './slides/10d0_M1_DatabaseWhat';
import Slide10d from './slides/10d_M1_Database';
import Slide10e from './slides/10e_M1_Git';
import Slide10e1 from './slides/10e1_M1_GitPlayground';
import Slide10f from './slides/10f_M1_DesktopFirst';
import Slide11 from './slides/11_M1_CodeSetup';
import Slide11b from './slides/11b_M1_ClaudeCodeUI';
import Slide11d2 from './slides/11d2_M1_TerminalKeys';
import Slide11d4 from './slides/11d4_M1_HeadlessRun';
import Slide11d3 from './slides/11d3_M1_WarpRichInput';
import Slide11e from './slides/11e_M1_ClaudeMenuTabs';
import Slide12 from './slides/12_M1_Example1';
import Slide12b from './slides/12b_M1_Challenge';
import Slide12c from './slides/12c_M1_ApiHandsOn';
import Slide13 from './slides/13_M1_Example2';
import Slide13b from './slides/13b_M1_Example3';
import Slide14 from './slides/14_M1_Boundaries';
import Slide11e2 from './slides/11e2_M1_PromptGuide';
import Slide15 from './slides/15_M1_Workflow';
import Slide17 from './slides/17_M1_Error';
import Slide18b from './slides/18b_M1_Quiz';
import Slide18c from './slides/18c_M1_Harvest';
import Slide19 from './slides/19_Div_Harness';
import Slide19a from './slides/19a_M2_SectionGoal';
import Slide19b from './slides/19b_Harness_Context';
import Slide19c from './slides/19c_Harness_Architecture';
import Slide19d from './slides/19d_Harness_Economics';
import Slide19d2 from './slides/19d2_M2_ModelTiers';
import Slide20 from './slides/20_M2_HarnessIntro';
import Slide30 from './slides/30_Cheat_Perms';
import Slide31 from './slides/31_Cheat_Dials';
import Slide21 from './slides/21_M2_Pillars';
import Slide21a from './slides/21a_M2_MCPSkills';
import Slide21a2 from './slides/21a2_M2_SkillDemoResume';
import Slide21a3 from './slides/21a3_M2_SkillDemoReference';
import Slide21a4 from './slides/21a4_M2_SkillInstall';
import Slide21a5 from './slides/21a5_M2_PopularSkills';
import Slide21b from './slides/21b_M2_HandsOn';
import Slide21b2 from './slides/21b2_M2_HandsOnPrompt';
import Slide21b3 from './slides/21b3_M2_ContextCheck';
import Slide21b4 from './slides/21b4_M2_BadRules';
import Slide21c from './slides/21c_M2_ClaudeMdLayers';
import Slide21d1 from './slides/21d1_M2_LoadAlways';
import Slide21d2 from './slides/21d2_M2_LoadOnDemand';
import Slide21d3 from './slides/21d3_M2_OutsideContext';
import Slide21d4 from './slides/21d4_M2_PartsMap';
import Slide21d5 from './slides/21d5_M2_FolderMap';
import Slide21e from './slides/21e_M2_Extensions_Cases';
import Slide21e2 from './slides/21e2_M2_Extensions_Cases2';
import Slide21e3 from './slides/21e3_M2_ProjectTypes';
import Slide21f from './slides/21f_M2_ClaudeMdRealWorld';
import Slide21f2 from './slides/21f2_M2_ThisDeck';
import SlideDivHandbook from './slides/21g_Div_Handbook';
import Slide21f6 from './slides/21f6_M2_ProblemMap';
import Slide21f3 from './slides/21f3_M2_RuleFailure';
import Slide21f4 from './slides/21f4_M2_RuleRouting';
import Slide21f5 from './slides/21f5_M2_ClaudeMdHealth';
import Slide21h2 from './slides/21h2_M2_ProjectsInPractice';
import Slide32 from './slides/32_Cheat_Tools';
import Slide32c from './slides/32c_M2_TransferQuiz';
import Slide32d from './slides/32d_M2_Recap';
import Slide32b from './slides/32b_MentalModels';
import SlideDivTeam from './slides/22_Div_MultiAgent';
import Slide23 from './slides/23_M3_MultiAgent';
import Slide24 from './slides/24_M3_Roles';
import Slide24b from './slides/24b_M3_Workflows';
import Slide24c from './slides/24c_M3_WorkflowUse';
import Slide25 from './slides/25_M3_Quality';
import Slide25b from './slides/25b_M3_HandsOn';
import Slide25c from './slides/25c_M3_TeachingSim';
import Slide25d from './slides/25d_M3_ProductTeam';
import Slide25e from './slides/25e_M3_ReadyMadeAgents';
import Slide25e2 from './slides/25e2_M3_ReadARepo';
import Slide25f from './slides/25f_M3_AgentToolChain';
import Slide25g from './slides/25g_M3_ToolLayers';
import Slide26a from './slides/26a_M3_QuoteSystemIntro';
import Slide26b from './slides/26b_M3_QuoteSystemRequirements';
import Slide26c2 from './slides/26c2_M3_QuoteSystemArchitecture';
import Slide26c from './slides/26c_M3_QuoteSystemData';
import Slide26d from './slides/26d_M3_QuoteSystemStandards';
import Slide26e from './slides/26e_M3_QuoteSystemPrompts';
import Slide26e2 from './slides/26e2_M3_QuoteSystemPrompts2';
import Slide26f from './slides/26f_M3_QuoteSystemRisks';
import Slide26g from './slides/26g_M3_Harvest';
import Slide26 from './slides/26_Div_Loop';
import Slide27a from './slides/27a_M4_EngEvolution';
import Slide27 from './slides/27_M4_LoopEng';
import Slide27b3 from './slides/27b3_M4_GoalWorkflow';
import Slide27b4c from './slides/27b4c_M4_Intervene';
import Slide27b5 from './slides/27b5_M4_NoCodeBridge';
import Slide27b5c from './slides/27b5c_M4_ReadErrors';
import Slide27b6 from './slides/27b6_M4_FutureEngineering';
import Slide27b8 from './slides/27b8_M4_MissionLog';
import Slide27g from './slides/27g_M4_GraphLayer';
import Slide27g2 from './slides/27g2_M4_GraphWhen';
import Slide27g2b from './slides/27g2b_M4_GraphShape';
import Slide27g3 from './slides/27g3_M4_GraphDeps';
import Slide27g4 from './slides/27g4_M4_GraphNodes';
import Slide27g5 from './slides/27g5_M4_GraphMap';
import Slide27g6 from './slides/27g6_M4_GraphFeedback';
import Slide27g7 from './slides/27g7_M4_GraphLearning';
import Slide27g8 from './slides/27g8_M4_GraphBuild';
import Slide27h from './slides/27h_M4_WhichPath';
import Slide27h2 from './slides/27h2_M4_FlowShapes';
import Slide27h3 from './slides/27h3_M4_WeeklyGraph';
import Slide27h4 from './slides/27h4_M4_Handoff';
import Slide27h5 from './slides/27h5_M4_PlanPrompt';
import Slide27h6 from './slides/27h6_M4_Practice';
import SlideTestTypes from './slides/27c_M4_TestTypes';
import SlideTestWorth from './slides/27c2_M4_TestWorth';
import SlideTestHooks from './slides/27c3_M4_TestHooks';
import SlideTestExample from './slides/27c1_M4_TestExample';
import Slide27b8b from './slides/27b8b_M4_PushToGithub';
import Slide27b8c from './slides/27b8c_M4_GitignoreGuard';
import Slide27b8d from './slides/27b8d_M4_Deploy';
import Slide27b9 from './slides/27b9_M4_ShipIt';
import Slide27b9b from './slides/27b9b_M4_SupabaseStore';
import Slide27b8f from './slides/27b8f_M4_KeyKinds';
import Slide27b8g from './slides/27b8g_M4_ArchGap';
import Slide27b8h from './slides/27b8h_M4_NeedBackend';
import Slide28 from './slides/28_M4_Safety';
import Slide28s from './slides/28s_M4_SafetyStop';
import Slide28a from './slides/28a_M4_LoopPractice';
import Slide28a2 from './slides/28a2_M4_LoopWatch';
import Slide28a3 from './slides/28a3_M4_GoalCommand';
import SlideCase1Vessel from './slides/29a_Case1_Vessel';
import SlideCaseSpec from './slides/29b_Case_Spec';
import SlideCaseSpecCheck from './slides/29c_Case_SpecCheck';
import SlideCase1Chain from './slides/29d_Case1_Chain';
import SlideCase2TokyoLoop from './slides/29e_Case2_TokyoLoop';
import SlideCase2Divide from './slides/29f_Case2_Divide';
import SlideCase2Cost from './slides/29g_Case2_Cost';
import SlideCase2Judgements from './slides/29g2_Case2_Judgements';
import SlideCase3Kiln from './slides/29h_Case3_Kiln';
import SlideCase3Trust from './slides/29i_Case3_Trust';
import SlideCase3CountFlow from './slides/29i2_Case3_CountFlow';
import SlideCase3Race from './slides/29j_Case3_Race';
import SlideCase3Judgements from './slides/29j2_Case3_Judgements';
import SlideCase4Shrine from './slides/29k_Case4_Shrine';
import SlideCase4Layers from './slides/29l_Case4_Layers';
import SlideCase4Astro from './slides/29l2_Case4_Astro';
import SlideCase4Islands from './slides/29l3_Case4_Islands';
import SlideCase4Stack from './slides/29m_Case4_Stack';
import SlideCase4Arch from './slides/29m2_Case4_Arch';
import SlideCase4Judgements from './slides/29n_Case4_Judgements';
import Slide28b0 from './slides/28b0_M4_PickTopic';
import Slide28b1 from './slides/28b1_M4_DataCheck';
import Slide28b from './slides/28b_M4_FirstDay';
import Slide28b2 from './slides/28b2_M4_WorkDocs';
import Slide28c2 from './slides/28c2_M4_ShipRisk';
import Slide28c1 from './slides/28c1_M4_ShipEvidence';
import Slide28c2b from './slides/28c2b_M4_ShipOwaspIntro';
import Slide28c3 from './slides/28c3_M4_ShipOwasp';
import Slide28c3b from './slides/28c3b_M4_ShipScan';
import Slide28c3d from './slides/28c3d_M4_ShipChain';
import Slide28c3e from './slides/28c3e_M4_ShipAudit';
import Slide28c3f from './slides/28c3f_M4_ShipTriage';
import Slide28c3c from './slides/28c3c_M4_ShipAiRisk';
import Slide28d from './slides/28d_M4_ProjectMemory';
import Slide28d1 from './slides/28d1_M4_LegacyCode';
import Slide28d2 from './slides/28d2_M4_CodeIndex';
import Slide28e from './slides/28e_M4_WhenToAdd';
import Slide28f from './slides/28f_M4_MemoryQuiz';
import Slide28f2 from './slides/28f2_M4_Handover';
import Slide33 from './slides/33_Outro';
import SlideDivCases from './slides/29_Div_Cases';
import { REPLACEMENTS } from './slides-recorded/registry';
import { BONUS_SLIDES, BONUS_TITLE } from './slides-bonus';
import { GROKMUSE_SLIDES, GROKMUSE_TITLE } from './slides-bonus-grokmuse';
import { UNIT_DEFS } from './courseUnits';

const LIVE_TITLES = [
  "封面",
  "動手前的前置作業",
  "四個階段，從看懂走到自己做出來",
  "帶走流程、規範、分工與交付成果",
  "從 Vibe Coding 到 Agentic Engineering",
  "什麼是 Vibe Coding？",
  "Vibe Coding、Agentic Engineering、Agent",
  "三種開發模式的比較：需求細度與驗收方式",
  "照你的目標，挑一種 AI 工具",
  "同一個需求的三種做法：單次、重複、系統化",
  "AI 不是在理解，是在算哪個答案離你最近",
  "講不清楚的版面，直接給 AI 看參考圖",
  "送出需求前先問：代稱、邊界、能不能給它看",
  "換你改這兩句模糊的需求描述",
  "哪些會過期，哪些不會",
  "Claude Code 實戰入門",
  "為什麼要一個能動手的 AI？",
  "AI 真的做得出完整專案嗎？",
  "桌面版五步，從下載到講第一句話",
  "Vibe Coding 需要的軟體基礎知識",
  "紅字不是壞事，它在告訴你哪裡卡住",
  "什麼是 API？",
  "讓 Agent 幫你讀文件並串接",
  "讀 API 文件：端點、認證、參數、範例",
  "一次請求的完整流程：前端、後端與資料庫",
  "前端、API 與後端各自負責什麼",
  "什麼是資料庫？",
  "資料庫裡的資料怎麼擺",
  "從本機到上線：交給託管平台",
  "Git 幫你記下每一版，不只是程式碼",
  "按按看，檔案怎麼從資料夾走到 GitHub",
  "單元測試、整合測試與 E2E 測試",
  "範例：報名表單的三種測試",
  "如何規劃測試與如何撰寫？",
  "三種觸發測試的時間點",
  "Claude Code 桌面版",
  "Claude Code 指令的四種類型",
  "官方指南怎麼查，現在寫了什麼",
  "Agent 的一輪：探索、計畫、執行、驗證",
  "正式版計時器：把畫面寫成一份規格",
  "四個沒講清楚就會被它自己決定的地方",
  "讓計時器使用 API 取得資料",
  "叫它寫一個批次改檔名的 Node.js 腳本",
  "爬蟲：讓腳本自己開瀏覽器，抓成一張表",
  "Claude Code 做得好與做不好的事",
  "該用對話框還是 Claude Code？五個情境",
  "你手上現在有的三樣東西",
  "Harness 入門",
  "每次開新對話，你都要重講一次規則",
  "什麼是運作框架（Harness）？",
  "完整的運作框架有哪些零件",
  "Harness 對成本的影響",
  "模型三層：Haiku、Sonnet、Opus 怎麼挑",
  "三個動作，提高 Agent 任務的效益",
  "為什麼需要規則文件？",
  "讓 AI 有工具可用：MCP 與 Skills",
  "同一個個人網站，裝與不裝 Skill",
  "參考設計與區塊名稱，讓指令更精準",
  "Skill 的三種來源，怎麼確認它裝好了",
  "四個常用的 Skills",
  "監督與邊界",
  "Claude Code 的六個權限模式",
  "動手搭建運作框架",
  "補四條規則進 CLAUDE.md，再試它一次",
  "用 /context 確認 CLAUDE.md 真的載入了",
  "常見的三種錯誤規則寫法",
  "CLAUDE.md 的作用、長度與分層",
  "根目錄的手冊整場都在，Rules 碰到才載",
  "Skill、Subagent、MCP：叫到才進來",
  "真的不能發生的事，交給 Hook 與 CI",
  "手冊、Rules、Skill、Hook 的載入時機",
  "零件放哪：家目錄與專案資料夾",
  "零件實際怎麼用（一）：規範與流程",
  "零件實際怎麼用（二）：防線與調查",
  "三題判斷這件工作要不要寫手冊",
  "第一條規則從哪裡來，示範手冊的五個章節",
  "這份簡報自己的規則與製作流程",
  "Harness 進階",
  "手冊最常出的四個問題",
  "規則明明寫了，它卻沒照做",
  "規則該放哪一層，以及 Hook 的寫法",
  "手冊越寫越長，怎麼整理",
  "怎麼把話講對：白名單與探索空間",
  "同一套手冊，換個地方用",
  "跨工具名詞對照表",
  "換成你的工作，手冊該寫什麼",
  "手冊的四個成果，收在同一個檔案裡",
  "Multi-Agent 協作",
  "三個角色：指揮者、執行者、審查者",
  "四種分工方式，各適合什麼時候用",
  "workflow：Claude 寫腳本，一次派出幾十個",
  "什麼時候用 workflow，怎麼叫它出來",
  "設一道會退回的品質防線",
  "動手做一個審查子代理",
  "用講師、學生、觀察員跑一次教學模擬",
  "一個產品團隊的角色，各自讀哪一份規範",
  "230 個現成角色：借角色，不要借規範",
  "如何使用一個 GitHub 第三方工具？",
  "完整的 AI 工作流程：OpenMontage",
  "同樣做影片，三種工具差在哪一層",
  "一個中型專案，從需求拆到踩雷",
  "由 User Story 開始",
  "先畫出產品由哪幾層組成",
  "資料庫設計",
  "規範寫在哪：docs、設計準則、CLAUDE.md",
  "五個指令的前三步：需求、技術文件、骨架",
  "後兩步：商業邏輯與交給子代理審查",
  "中型專案的常見卡點",
  "審查子代理、一次實測、分工不是多開對話",
  "Loop 與 Graph Engineering",
  "從 Prompt 到 Loop：每個階段解掉的卡點",
  "什麼是 Loop Engineering？",
  "交代一輪工作的五個步驟",
  "Agent 卡住：當下四個動作，下一輪怎麼寫",
  "讓它自己驗：開瀏覽器點一次",
  "紅字要讀的三件事：在哪裡、什麼事、怎麼做",
  "前三道邊界：權限、金鑰、它讀到的東西",
  "後兩道邊界：要你點頭的動作，和花錢的上限",
  "試著用 Loop 跑測試流程",
  "Agent 自己跑的時候，你在旁邊看什麼",
  "/goal：條件寫一次，它自己跑到達成",
  "規格驅動與測試驅動",
  "幫計時器加上航行日誌",
  "什麼是 Graph Engineering？",
  "40 支影片轉字幕，一句話為什麼不夠？",
  "從 Loop 到 Graph：什麼情況值得畫",
  "先定義成功與失敗，再排出真正的依賴",
  "Graph 由哪四種節點組成，壞了怎麼退",
  "從規格到交付：拆解一張完整的 Graph",
  "讓失敗成為規則：從錯誤回饋到下一輪執行",
  "經驗的五個落點，最後一個是流程本身",
  "兩段 Prompt：先排 Graph，再照著開工",
  "一個工作有好幾條路，該怎麼安排？",
  "四種流程結構：循序、並行、條件、循環",
  "實作拆解：一份營運週報如何變成 Graph？",
  "工作節點之間的交接規格：四個欄位",
  "讓 Agent 先規劃流程，再執行工作",
  "練習：三種日常工作，你會怎麼安排？",
  "把專案推上 GitHub，它才不只在這台電腦",
  "金鑰和客戶資料不能跟著推上去",
  "部署上線：把 GitHub 上的專案接上 Vercel",
  "手機打開，紀錄卻是空的",
  "把紀錄搬上 Supabase，換台裝置也看得到",
  "哪一種金鑰可以寫進程式碼，哪一種不行",
  "前端、資料庫、沒有後端：要加登入怎麼做",
  "什麼時候要自己寫後端，以及怎麼做",
  "整合專案實戰",
  "專案啟動之前：規格文件怎麼寫？",
  "把形容詞翻成可以檢查的條件",
  "案例一：器 VESSEL",
  "器 VESSEL 的十二步，每一步的產出",
  "案例二：東京環状 24 時",
  "哪些效果交給套件，哪些自己算",
  "為什麼還是要看得懂，以及選什麼套件",
  "AI 無法幫你決定的事情",
  "案例三：開窯預約",
  "兩把金鑰，兩層權限",
  "直接查表與呼叫函式：前端各拿得到什麼",
  "兩個人同時搶最後一個名額",
  "AI 無法幫你決定的事情",
  "案例四：海上許願神社",
  "水面、浮力與接合處",
  "中途為什麼要把專案搬進 Astro",
  "Astro 與 React，以及這個案例的四層分工",
  "背景音樂、登入、資料庫、對外 API 與寄信",
  "系統架構：三個入口，權限都在資料庫",
  "AI 無法幫你決定的事情",
  "從自己的工作中，找出值得交給 Agent 的事",
  "正式資料還沒到手，先用模擬資料驗證流程",
  "把工作拆成可交辦、可驗收的流程",
  "保存工作文件，讓下次接得上",
  "AI 說完成了，我們該怎麼驗收？",
  "安全問題有多常見：三份調查與一個案例",
  "網站與 Agent，各有什麼安全風險？",
  "讓 Agent 幫你做第一輪網站安全檢查",
  "Agent 寫完程式，怎麼確認沒有留下問題？",
  "安全檢查的四個階段，各自用什麼工具",
  "進階安全審查：盤點工具、威脅模型與報告",
  "怎麼讀 Agent 交回來的安全報告",
  "Agent 能讀、判斷、執行，不代表該放行",
  "專案變大後，為什麼 Agent 開始忘東忘西？",
  "接手舊專案：保留、局部改造或重新開發",
  "檔案一多，Agent 怎麼找到需要的程式碼？",
  "加記憶或索引工具之前，先確認瓶頸",
  "判斷題：維護三個月的網站，先做哪一件",
  "交給別人之後，誰接手、誰維護",
  "從做出作品，到建立能反覆交付的工作系統",
  "終端機與 Claude Code 操作基礎",
  "選修：終端機基本指令",
  "選修：Warp 終端機的三個特點",
  "Claude Code 終端機版本配置",
  "選修：模式切換、Shell 模式、終止執行",
  "選修：一行指令叫 Claude 做事，不用開介面",
  "選修：Rich Input，在 Warp 裡寫長指示",
];

const LIVE_SLIDES = [
  Slide01,
  Slide01b,
  Slide02,
  Slide02a,
  Slide02b,
  Slide03,
  Slide03b,
  Slide04c,
  Slide04,
  Slide05,
  Slide04b,
  Slide04b2,
  Slide04b3,
  Slide04b4,
  Slide04b5,
  Slide07,
  Slide09,
  Slide09a,
  Slide10f,
  Slide09b,
  Slide17,
  Slide10b,
  Slide10b2,
  Slide10b3,
  Slide10c,
  Slide10c2,
  Slide10d0,
  Slide10d,
  Slide10c3,
  Slide10e,
  Slide10e1,
  SlideTestTypes,
  SlideTestExample,
  SlideTestWorth,
  SlideTestHooks,
  Slide11b,
  Slide11e,
  Slide11e2,
  Slide15,
  Slide12,
  Slide12b,
  Slide12c,
  Slide13,
  Slide13b,
  Slide14,
  Slide18b,
  Slide18c,
  Slide19,
  Slide19a,
  Slide20,
  Slide19c,
  Slide19d,
  Slide19d2,
  Slide21,
  Slide19b,
  Slide21a,
  Slide21a2,
  Slide21a3,
  Slide21a4,
  Slide21a5,
  Slide31,
  Slide30,
  Slide21b,
  Slide21b2,
  Slide21b3,
  Slide21b4,
  Slide21c,
  Slide21d1,
  Slide21d2,
  Slide21d3,
  Slide21d4,
  Slide21d5,
  Slide21e,
  Slide21e2,
  Slide21e3,
  Slide21f,
  Slide21f2,
  SlideDivHandbook,
  Slide21f6,
  Slide21f3,
  Slide21f4,
  Slide21f5,
  Slide32b,
  Slide21h2,
  Slide32,
  Slide32c,
  Slide32d,
  SlideDivTeam,
  Slide23,
  Slide24,
  Slide24b,
  Slide24c,
  Slide25,
  Slide25b,
  Slide25c,
  Slide25d,
  Slide25e,
  Slide25e2,
  Slide25f,
  Slide25g,
  Slide26a,
  Slide26b,
  Slide26c2,
  Slide26c,
  Slide26d,
  Slide26e,
  Slide26e2,
  Slide26f,
  Slide26g,
  Slide26,
  Slide27a,
  Slide27,
  Slide27b3,
  Slide27b4c,
  Slide27b5,
  Slide27b5c,
  Slide28,
  Slide28s,
  Slide28a,
  Slide28a2,
  Slide28a3,
  Slide27b6,
  Slide27b8,
  Slide27g,
  Slide27g2,
  Slide27g2b,
  Slide27g3,
  Slide27g4,
  Slide27g5,
  Slide27g6,
  Slide27g7,
  Slide27g8,
  Slide27h,
  Slide27h2,
  Slide27h3,
  Slide27h4,
  Slide27h5,
  Slide27h6,
  Slide27b8b,
  Slide27b8c,
  Slide27b8d,
  Slide27b9,
  Slide27b9b,
  Slide27b8f,
  Slide27b8g,
  Slide27b8h,
  SlideDivCases,
  SlideCaseSpec,
  SlideCaseSpecCheck,
  SlideCase1Vessel,
  SlideCase1Chain,
  SlideCase2TokyoLoop,
  SlideCase2Divide,
  SlideCase2Cost,
  SlideCase2Judgements,
  SlideCase3Kiln,
  SlideCase3Trust,
  SlideCase3CountFlow,
  SlideCase3Race,
  SlideCase3Judgements,
  SlideCase4Shrine,
  SlideCase4Layers,
  SlideCase4Astro,
  SlideCase4Islands,
  SlideCase4Stack,
  SlideCase4Arch,
  SlideCase4Judgements,
  Slide28b0,
  Slide28b1,
  Slide28b,
  Slide28b2,
  Slide28c2,
  Slide28c1,
  Slide28c2b,
  Slide28c3,
  Slide28c3b,
  Slide28c3d,
  Slide28c3e,
  Slide28c3f,
  Slide28c3c,
  Slide28d,
  Slide28d1,
  Slide28d2,
  Slide28e,
  Slide28f,
  Slide28f2,
  Slide33,
  Slide07b,
  Slide10,
  Slide10a,
  Slide11,
  Slide11d2,
  Slide11d4,
  Slide11d3,
];

const PARAMS = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
/** ?clean=1 隱藏操作列，錄製時用 */
const IS_CLEAN = PARAMS.get('clean') === '1';

/**
 * ?deck=<key> 整疊換成一份補充單元。加一疊就在 DECKS 多一筆，別的地方都不用動。
 *
 * 它們刻意不插進 LIVE_SLIDES：主簡報的頁碼、REPLACEMENTS 的 key、UNIT_DEFS 的 live
 * 與四十份逐字稿的絕對頁碼全部靠 index 對齊（B-1），而這些疊跟九個章節沒有依賴關係。
 * 走一個分支，底下的 ENTRIES、SECTIONS、UNITS 三個衍生值各自換一份。
 *
 * `unitId` 是右上角那個「單元 X-Y」記號要印的編號。bonus 那一疊沒有對應的課程編號，
 * 所以用「補-1」；grokmuse 那一疊是 AI On Duty 第一堂課程的單元 4-9，就印 4-9。
 */
const DECKS = {
  bonus: { title: BONUS_TITLE, slides: BONUS_SLIDES, unitId: '補-1' },
  grokmuse: { title: GROKMUSE_TITLE, slides: GROKMUSE_SLIDES, unitId: '4-9' },
} as const;

const DECK = DECKS[(PARAMS.get('deck') ?? '') as keyof typeof DECKS] as
  | { title: string; slides: { Component: React.ComponentType; title: string }[]; unitId: string }
  | undefined;

/**
 * 每一節的起點，寫的是「原始頁」在 LIVE_SLIDES 的 index。
 * 拆頁之後實際位置會位移，下面會自動換算，不需要手動改數字。
 *
 * label 是課程平台與下拉選單用的完整章節名，格式固定是「主題：這一章做什麼」。
 * 分節頁上的大標只放冒號前面那半，冒號後面那半進它的 subtitle，
 * 因為完整名稱放進 7xl 的大標會折成三四行（D-5 的一行放得下那條）。
 * 兩邊要一起改，不要只動一邊。
 */
const SECTION_DEFS = [
  { start: 0, label: '課前導讀' },
  { start: 4, label: '從 Vibe Coding 到 Agentic Engineering：理解 AI 開發的新方式' },
  { start: 15, label: 'Claude Code 實戰入門：從軟體基礎到第一個專案' },
  { start: 47, label: 'Harness 入門：建立 Agent 的工作規範' },
  { start: 77, label: 'Harness 進階：自動化檢查與規範維護' },
  { start: 87, label: 'Multi-Agent 協作：建立分工與品質管理流程' },
  { start: 109, label: 'Loop 與 Graph Engineering：從自動迭代到工作流程設計' },
  { start: 146, label: '整合專案實戰：從需求規格到產品上線' },
  { start: 187, label: '補充單元：終端機與 Claude Code 操作基礎' },
];

/** 把拆好的頁面替換進原本的順序。沒拆過的維持原樣。 */
const MAIN_ENTRIES = LIVE_SLIDES.flatMap((Component, i) => {
  const replaced = REPLACEMENTS[i];
  if (replaced) {
    return replaced.map((r, part) => ({
      Component: r.Component,
      title: r.meta.title,
      liveIndex: i,
      part,
    }));
  }
  return [{ Component, title: LIVE_TITLES[i], liveIndex: i, part: 0 }];
});

/** 實際播放的序列。補充單元沒有拆頁，一頁就是一頁。 */
const ENTRIES = DECK
  ? DECK.slides.map((b, i) => ({ Component: b.Component, title: b.title, liveIndex: i, part: 0 }))
  : MAIN_ENTRIES;

const SLIDES = ENTRIES.map((e) => e.Component);
const SLIDE_TITLES = ENTRIES.map((e) => e.title);
const REQUESTED_SLIDE = Number(PARAMS.get('slide'));
const INITIAL_SLIDE = Number.isFinite(REQUESTED_SLIDE)
  ? Math.min(Math.max(Math.trunc(REQUESTED_SLIDE) - 1, 0), SLIDES.length - 1)
  : 0;
const REQUESTED_STEP = Number(PARAMS.get('step'));
const INITIAL_STEP = Number.isFinite(REQUESTED_STEP) ? Math.max(Math.trunc(REQUESTED_STEP), 0) : 0;

/**
 * 分節切點依實際位置換算。`to` 是開區間（下一節的第一頁），最後一節補成總頁數，
 * 這樣九節就蓋滿整疊，不會有頁面落在所有區間外面。
 * 2026-10-27 之前最後一頁（結語）是刻意落在外面、自成第九章的，
 * 現在結語併進整合專案實戰那一節，補充單元才是最後一節，那個特例跟著拿掉。
 */
const SECTIONS = DECK
  ? [{ label: DECK.title, from: 0, to: ENTRIES.length }]
  : SECTION_DEFS.map((def, i) => {
  const next = SECTION_DEFS[i + 1];
  return {
    label: def.label,
    from: ENTRIES.findIndex((e) => e.liveIndex === def.start),
    to: next ? ENTRIES.findIndex((e) => e.liveIndex === next.start) : ENTRIES.length,
  };
});

/**
 * 錄製單元。定義在 courseUnits.ts，這裡只是接上實際頁數並算出編號。
 * 編號 X-Y 都是推導的：X 是這個單元落在第幾節，
 * Y 是它在那一節裡的第幾個。搬頁之後會自己重排，不用手動維護。
 * 有沒有指錯頁由 npm run check:slides 拿 anchor 比對。
 */
const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
const UNITS = DECK
  ? [
      {
        id: DECK.unitId,
        title: DECK.title,
        from: 0,
        to: ENTRIES.length - 1,
        chapterLabel: DECK.title,
        isChapterHead: true,
        chapterName: '補充',
      },
    ]
  : (() => {
  const starts = UNIT_DEFS.map((d) =>
    ENTRIES.findIndex((e) => e.liveIndex === d.live && e.part === (d.part ?? 0)),
  );
  const perChapter = new Map<number, number>();
  return UNIT_DEFS.map((d, i) => {
    const from = starts[i];
    const to = i + 1 < starts.length ? starts[i + 1] - 1 : ENTRIES.length - 1;
    const sectionIdx = SECTIONS.findIndex((s) => from >= s.from && from < s.to);
    const chapter = sectionIdx + 1;
    const n = (perChapter.get(chapter) ?? 0) + 1;
    perChapter.set(chapter, n);
    return {
      id: `${chapter}-${n}`,
      title: d.title,
      from,
      to,
      chapterLabel: SECTIONS[sectionIdx].label,
      isChapterHead: n === 1,
      chapterName: `章節${CN_NUM[chapter] ?? chapter}`,
    };
  });
})();

/**
 * 頁碼 -> 單元編號，只收每個單元的第一頁。頁面靠它在畫面上掛一個「這裡開始是新的一支影片」的記號。
 * 封面（第一頁）不掛：整堂課的封面上再寫一個「單元 1-1」是噪音。
 */
const UNIT_START = new Map(UNITS.filter((u) => u.from !== 0).map((u) => [u.from, u.id]));

export default function App() {
  const [current, setCurrent] = useState(INITIAL_SLIDE);
  const [currentStep, setCurrentStep] = useState(INITIAL_STEP);
  const [fontScale, setFontScale] = useState<number>(100); // default 100%
  /** 計時器叫出來的時候，翻頁的鍵與點擊都要讓給它 */
  const [timerActive, setTimerActive] = useState(false);
  const maxStepRef = useRef(0);
  const controlFocusClass = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

  useEffect(() => {
    document.documentElement.style.fontSize = `${(fontScale / 100) * 16}px`;
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [fontScale]);

  const registerStep = useCallback((index: number) => {
    if (index > maxStepRef.current) {
      maxStepRef.current = index;
    }
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent(p => Math.min(SLIDES.length - 1, p + 1));
    setCurrentStep(0);
    maxStepRef.current = 0;
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent(p => Math.max(0, p - 1));
    setCurrentStep(0);
    maxStepRef.current = 0;
  }, []);

  const next = useCallback((onlyWithinSlide = false) => {
    if (currentStep < maxStepRef.current) {
      setCurrentStep(s => s + 1);
    } else if (!onlyWithinSlide && current < SLIDES.length - 1) {
      nextSlide();
    }
  }, [current, currentStep, nextSlide]);

  const prev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
    } else {
      prevSlide();
    }
  }, [currentStep, prevSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (timerActive) return;
      if (e.key === ' ') {
        e.preventDefault();
        next(false);
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        next(true);
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, prev, timerActive]);

  // 點畫面不推進，推進只吃鍵盤（空白鍵、→、Enter）與操作列上那兩顆箭頭。
  // 原本點任何空白處就 next()，但講者在台上常要反白一句話來指，
  // 一放開滑鼠就會多跳出一塊，而且跳掉的那一塊沒有辦法用「上一步」收回到原本的位置。
  // 要加回來的話，至少要先排除 window.getSelection() 有選取範圍的情況。

  const CurrentSlide = SLIDES[current];

  return (
    <div 
      className="w-screen h-screen bg-[#020617] text-slate-200 overflow-hidden flex flex-col font-sans relative selection:bg-sky-500/30"
    >
      {/* Background Grid & Glows */}
      <div className="absolute inset-0 bg-grid-slate-900 [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Top Progress Bar */}
      <div className="h-1.5 bg-slate-900 w-full z-50">
        <motion.div
          className="h-full bg-sky-400"
          initial={{ width: 0 }}
          animate={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="flex-1 relative overflow-hidden">
        <SlideContext.Provider value={{ currentStep, registerStep, unitMark: UNIT_START.get(current) ?? null }}>
          <AnimatePresence mode="wait">
            <CurrentSlide key={current} />
          </AnimatePresence>
        </SlideContext.Provider>
      </div>

      <CountdownOverlay onActiveChange={setTimerActive} />

      {/* Floating Controls */}
      {!IS_CLEAN && <div className="absolute bottom-6 right-6 flex gap-2 items-center bg-slate-900/80 p-2 rounded-full backdrop-blur-md border border-slate-800 shadow-2xl z-50">

        {/* 課程工具箱。開新分頁，簡報停在原地不動 */}
        <a
          href={`${import.meta.env.BASE_URL}tools/`}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`p-1.5 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-sky-300 ${controlFocusClass}`}
          title="課程工具箱（另開分頁）"
          aria-label="開啟課程工具箱"
        >
          <Wrench size={16} />
        </a>

        {/* 倒數計時器。鍵盤按 T 也可以叫出來 */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); openCountdown(); }}
          className={`p-1.5 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-sky-300 ${controlFocusClass}`}
          title="倒數計時器 (T)"
          aria-label="開啟倒數計時器"
        >
          <Timer size={16} />
        </button>

        {/* Font Scale Adjuster */}
        <div className="flex gap-1 items-center px-2.5 py-0.5 border-r border-slate-800 text-slate-400 select-none shrink-0" onClick={e => e.stopPropagation()}>
          <Type size={12} className="text-slate-500 mr-1" />
          <button
            type="button"
            onClick={() => setFontScale(p => Math.max(85, p - 5))}
            disabled={fontScale <= 85}
            className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold hover:bg-slate-800 hover:text-slate-200 rounded transition-colors disabled:opacity-20 disabled:hover:bg-transparent disabled:cursor-not-allowed ${controlFocusClass}`}
            title="A- (縮小)"
            aria-label="縮小投影片文字"
          >
            －
          </button>
          <span className="text-[10px] font-mono font-bold min-w-[28px] text-center text-slate-300">
            {fontScale}%
          </span>
          <button
            type="button"
            onClick={() => setFontScale(p => Math.min(150, p + 5))}
            disabled={fontScale >= 150}
            className={`w-5 h-5 flex items-center justify-center text-[10px] font-bold hover:bg-slate-800 hover:text-slate-200 rounded transition-colors disabled:opacity-20 disabled:hover:bg-transparent disabled:cursor-not-allowed ${controlFocusClass}`}
            title="A+ (放大)"
            aria-label="放大投影片文字"
          >
            ＋
          </button>
        </div>

        <select 
          className={`bg-transparent text-xs font-mono text-slate-400 px-3 py-1 cursor-pointer hover:text-slate-200 transition-colors appearance-none text-center max-w-[120px] truncate rounded ${controlFocusClass}`}
          value={current}
          aria-label="選擇投影片"
          onChange={(e) => {
            setCurrent(Number(e.target.value));
            setCurrentStep(0);
            maxStepRef.current = 0;
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 依錄製單元分組。一組就是一支影片，錄的時候照著跳 */}
          {UNITS.map((u) => (
            <optgroup
              key={u.id}
              label={
                u.isChapterHead
                  ? `〔${u.chapterName} ${u.chapterLabel}〕${u.id} ${u.title}`
                  : `${u.id} ${u.title}`
              }
            >
              {Array.from({ length: u.to - u.from + 1 }, (_, k) => u.from + k).map((idx) => (
                <option key={idx} value={idx} className="bg-slate-900 text-slate-300">
                  Slide {idx + 1} - {SLIDE_TITLES[idx]}
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <span className="text-xs font-mono text-slate-500 pr-2 border-r border-slate-700 selection:bg-transparent">
          / {SLIDES.length}
        </span>

        {/*
          現在錄到哪一個單元。翻頁的人要知道這一支影片什麼時候該停。
          「單元」兩個字不能省：只印 6-3 會跟左邊的 / 160 連起來讀成「6-3 / 160」。
        */}
        <span className="text-xs font-mono text-slate-500 pl-2 selection:bg-transparent">
          單元 {UNITS.find((u) => current >= u.from && current <= u.to)?.id ?? ''}
        </span>

        <div className="flex gap-1 pl-1">
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }} 
            disabled={current === 0 && currentStep === 0} 
            className={`p-1.5 hover:bg-slate-800 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-slate-300 ${controlFocusClass}`}
            aria-label="上一個步驟或上一張投影片"
          >
            <ChevronLeft size={18}/>
          </button>
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }} 
            disabled={current === SLIDES.length - 1 && currentStep === maxStepRef.current} 
            className={`p-1.5 hover:bg-slate-800 rounded-full disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-slate-300 ${controlFocusClass}`}
            aria-label="下一個步驟或下一張投影片"
          >
            <ChevronRight size={18}/>
          </button>
        </div>
      </div>}

    </div>
  );
}
