import { Send, ShieldCheck, UserRound, Bot } from 'lucide-react';
import { SlideLayout, AnimatedBlock } from '../components/SlideLayout';
import { Callout } from '../components/Callout';
import { SourceFoot, Src, SRC } from './_Source';

/**
 * 讀信跟寄信是兩種權限，有沒有沙箱回答不了這一題。
 *
 * **最後查證：2026-12-27**，兩條出處都真的開過。抄回來的原文（C-1）：
 *   docs.grok.com/grok-bot/security/approvals-and-auto-review：
 *     「It is on by default, and members can turn it off.」
 *     「Auto-review is a model's judgment, so pair it with settings that don't depend
 *      on a model: your network policy, your connector policy, inference hooks⋯」
 *   muse.ai/security-and-privacy：
 *     「Every interaction with the outside world runs through a Sentinel, which is a
 *      separate agent from your Muse.」「Muse proposes actions, but only Sentinel can
 *      grant permission to perform an action.」
 *
 * **Sentinel 管的是「所有對外動作」，不是只有信**（2026-12-27，product-truth 複查）。
 * 原文是「Every interaction with the outside world runs through a Sentinel, which is
 * a separate agent from your Muse」。舊版寫「處理信件的程式和檢查權限的程式分開」，
 * 那個「處理信件的程式」並不存在，信就是 Muse 在處理；而且講窄了反而吃虧，
 * 這一頁的結論正是「不要只靠助理自己判斷」。`01b` 生態系那一格同日改成同一個說法。
 *
 * **「它判斷也可能出錯」這一句不要拿掉。** 審核設定是寫給模型看的規則，
 * 而模型每一次都要重新判斷一遍；少了這一句，整頁會讀起來像「設好就擋得住」（D-2 的過度承諾）。
 *
 * **最後那一句「今天連信箱都不需要接」是這一頁對學員的實際交代。**
 * 整個示範用模擬資料看草稿就足夠，不需要為了上課把真的信箱授權出去。
 *
 * Muse 用 sky、Grok Bot 用 indigo，配色沿用第 14 頁，不要對調。
 */
export default function SlideGmReadOrSend() {
  return (
    <SlideLayout title="我讓助理讀信，它就能替我寄信嗎？" subtitle="Approvals" icon={Send}>
      <div className="min-h-full max-w-6xl mx-auto flex flex-col gap-4">
        <AnimatedBlock stepIndex={1} as="p" className="text-base leading-relaxed text-slate-300">
          想讓助理看信，但不希望它直接替你答應客人。
          <strong className="text-slate-100">這件事光看有沒有沙箱，還不知道答案</strong>。
        </AnimatedBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <AnimatedBlock stepIndex={2} className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-5">
            <div className="flex items-center gap-2">
              <UserRound size={16} className="text-sky-300 shrink-0" aria-hidden="true" />
              <span className="text-base font-bold text-sky-100">Muse：對外的動作都要過 Sentinel</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              每一個對外的動作都要先過 <Src to="museSecurity">Sentinel</Src>，它是跟 Muse 分開的另一支程式。Muse 想透過信箱服務寄信的時候，
              <strong className="text-slate-100">Sentinel 會看你同意了哪些操作</strong>
              ，再決定要不要先問你。
            </p>
          </AnimatedBlock>

          <AnimatedBlock stepIndex={3} className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-5">
            <div className="flex items-center gap-2">
              <Bot size={16} className="text-indigo-300 shrink-0" aria-hidden="true" />
              <span className="text-base font-bold text-indigo-100">Grok Bot：自己寫一條審核規則</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              <Src to="grokApprovals">Auto Review</Src> 預設就是開的，成員可以關掉。開著的時候可以寫一條規則：「回覆外部客人之前先問我」。
              <strong className="text-slate-100">它判斷也可能出錯</strong>
              ，官方文件自己寫著那是模型的判斷，要搭配不依賴模型的設定一起用。
            </p>
          </AnimatedBlock>
        </div>

        <Callout tone="warn" icon={ShieldCheck} label="真的要擋住寄信" stepIndex={4}>
          公司禁止自動寄信時，
          <strong className="text-slate-100">從帳號和服務端把寄送權限關掉</strong>
          ，不要只靠助理自己判斷。用模擬資料看草稿就夠，不必為了演練把真的信箱授權出去。
        </Callout>

        <SourceFoot links={[SRC.museSecurity, SRC.grokApprovals]} checked="2026-12-27" />
      </div>
    </SlideLayout>
  );
}
