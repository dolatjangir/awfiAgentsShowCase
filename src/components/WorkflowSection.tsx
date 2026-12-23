import {
  Database, FileText, MessageSquareMore, Phone, RefreshCw, Search, Target, Workflow,
  type LucideIcon,
} from 'lucide-react';

const STEPS: [LucideIcon, string, string][] = [
  [Search, 'Data Mining Agent', 'Finds and collects relevant leads'],
  [Database, 'Add to CRM', 'Saves every new lead in one place'],
  [Target, 'Lead Qualification Agent', 'Marks leads Hot, Warm or Cold'],
  [FileText, 'Script Agent', 'Writes a personalized call script'],
  [Phone, 'AI Calling Agent', 'Calls the lead in a human-like voice'],
  [MessageSquareMore, 'Follow-up Agent', 'Sends reminders and next messages'],
  [RefreshCw, 'Update in CRM', 'Records the status and conversation'],
];

/* One second per step. The data dot and the node glow share this timeline. */
const CYCLE = STEPS.length;

const css = `
.wf-line{position:absolute;left:31px;top:68px;width:2px;height:calc(100% - 72px);
  background:repeating-linear-gradient(to bottom,var(--brand-indigo) 0 6px,transparent 6px 12px);
  animation:wf-dash-y .6s linear infinite}
.wf-dot{position:absolute;left:-5px;top:0;width:12px;height:12px;border-radius:999px;opacity:0;
  background:var(--brand-purple);box-shadow:0 0 0 4px rgba(124,58,237,.18),0 0 14px 3px var(--brand-purple);
  animation:wf-move-y ${CYCLE}s linear infinite}
.wf-node{animation:wf-glow ${CYCLE}s ease-out infinite}

@keyframes wf-dash-y{to{background-position:0 12px}}
@keyframes wf-dash-x{to{background-position:12px 0}}
@keyframes wf-move-y{0%{top:0;opacity:1}14%{top:calc(100% - 12px);opacity:1}14.3%,100%{top:100%;opacity:0}}
@keyframes wf-move-x{0%{left:0;opacity:1}14%{left:calc(100% - 12px);opacity:1}14.3%,100%{left:100%;opacity:0}}
@keyframes wf-glow{
  0%{box-shadow:0 0 0 0 rgba(79,107,255,.55);transform:scale(1.1)}
  14%{box-shadow:0 0 0 14px rgba(79,107,255,0);transform:scale(1)}
  100%{box-shadow:0 0 0 0 rgba(79,107,255,0);transform:scale(1)}
}

@media (min-width:1024px){
  .wf-line{left:calc(50% + 36px);top:31px;width:calc(100% - 72px);height:2px;
    background:repeating-linear-gradient(to right,var(--brand-indigo) 0 6px,transparent 6px 12px);
    animation-name:wf-dash-x}
  .wf-dot{left:0;top:-5px;animation-name:wf-move-x}
}
@media (prefers-reduced-motion:reduce){
  .wf-line,.wf-node{animation:none}
  .wf-dot{display:none}
}
`;

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="flex flex-col justify-center border-b border-[var(--border-lavender)]  px-8 py-14 lg:min-h-screen"
    >
      <style>{css}</style>

      <div className="mx-auto w-full max-w-7xl py-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-lavender-pill)] px-4 py-1 text-[13px] font-bold text-[var(--brand-indigo)]">
          <Workflow className="h-4 w-4" />HOW IT WORKS
        </span>
        <h2 className="mt-3 text-[clamp(1.5rem,2.6vw,1.85rem)] font-bold tracking-tight">
          From <span className="text-[var(--blue)]">Raw Data</span> to an Updated CRM, Automatically
        </h2>
        <p className="mx-auto mt-2 max-w-[600px] text-[15px] leading-relaxed">
          Each agent finishes its job and passes the lead to the next one.
        </p>

        <ol className="mx-auto mt-10 flex  flex-col text-left lg:mt-16 lg:max-w-none lg:flex-row lg:text-center">
          {STEPS.map(([Icon, title, text], i) => (
            <li key={title} className="relative flex gap-4 pb-10 last:pb-0 lg:flex-1 lg:flex-col lg:items-center lg:pb-0">
              {i < STEPS.length - 1 && (
                <span aria-hidden="true" className="wf-line">
                  <span className="wf-dot" style={{ animationDelay: `${i}s` }} />
                </span>
              )}

              <span
                className="wf-node bg-brand-gradient relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-[var(--text-on-brand)]"
                style={{ animationDelay: `${i}s` }}
              >
                <Icon className="h-7 w-7" />
              </span>

              <div className="lg:px-2">
                <h3 className="text-[14px] font-bold leading-snug">{title}</h3>
                {/* <p className="mt-1 text-[12.5px] leading-snug">{text}</p> */}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}