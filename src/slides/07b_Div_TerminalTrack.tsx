import { SectionDivider } from '../components/SectionDivider';

/**
 * 終端機自成一段。
 *
 * 桌面版提前之後，終端機就不在主線上了：前面每一頁都走得完，作品也做出來了。
 * 它原本散在前置觀念中間（兩頁選修）跟安裝那一頁，卡在主線裡讓所有人都要付注意力，
 * 而課後回饋有三個人是公司電腦不能裝，那幾頁對他們是純空轉。
 *
 * 2026-10-27 從章節三後面搬到整疊的最後，變成補充單元（第九章）。
 * 搬的理由是它本來就不在主線上：擺在中間，每個人都要先決定自己要不要跳過；
 * 擺在最後，需要的人回頭來看，不需要的人整堂課走完都不會碰到它。
 *
 * 2026-11-22 路線圖從四塊變五塊（多了 `claude -p`），同一輪第四塊從「終端機才有的按鍵」
 * 改名成「終端機的操作按鍵」：那三個按鍵只有 Shell 模式是真的獨有，Shift + Tab 桌面版
 * 有選單、Esc Esc 等同 /rewind，真正只有終端機做得到的是 `claude -p`，也就是第五塊。
 * **改這裡的塊數要回頭改逐字稿 9-1 的 Slide 226**，那一頁的口白會逐塊念過去（B-6c）。
 */
export default function SlideDivTerminalTrack() {
  return (
    <SectionDivider
      number="EXTRA"
      subtitle="補充單元 ／ 跳過不影響前面任何一章"
      title="終端機與 Claude Code 操作基礎"
      roadmap={[
        { label: '終端機是什麼', weight: 3, note: '路徑、檔案與搜尋指令' },
        { label: '換一個好用的', weight: 2, note: 'Warp，內建的也行' },
        { label: '裝 Claude Code', weight: 3, note: '裝起來，然後登入' },
        { label: '終端機的操作按鍵', weight: 2, note: 'Shift + Tab、!、Esc' },
        { label: '一行指令叫它做事', weight: 2, note: 'claude -p，可以被排程呼叫' },
      ]}
    />
  );
}
