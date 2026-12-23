'use client';
import { useState } from 'react';

const TABS = [
  { id: 'leads', label: 'Lead follow-ups', from: 'AS Digital Studio (simulated agency)',
    before: ['Leads sit in an inbox until someone remembers them', 'Follow-ups depend on manual reminders', 'Nobody notices when a lead goes quiet'],
    after: ['A status change triggers the next step', 'Follow-ups wait, re-check, and stop if the lead replies', 'The team lead is notified if a lead stays inactive'] },
  { id: 'docs', label: 'Email attachments', from: 'AI-Powered Document Management',
    before: ['Attachments arrive with names like scan_0042.pdf', 'Someone opens, renames, and files each one', 'There is no record of what was handled'],
    after: ['AI reads each attachment and suggests a descriptive name', 'Files are organised in Google Drive', 'Every item is logged in a sheet and confirmed by email'] },
  { id: 'reports', label: 'Financial reports', from: 'Xero to Asana reporting',
    before: ['Finish a task, then log in to the accounting tool', 'Pull transactions and export them by hand', 'Attach the report to the right task'],
    after: ['Completing the Asana task starts the workflow', 'Xero transactions are retrieved and shaped into a CSV', 'The report is attached to the task automatically'] },
  { id: 'content', label: 'Content', from: 'AI Content Repurposing Workflow',
    before: ['One source piece, rewritten by hand for each format', 'Drafts scattered across documents'],
    after: ['Source content becomes a blog draft and short-form scripts', 'Everything lands in Google Docs, ready for human editing'] },
];

export default function ProblemSolver() {
  const [id, setId] = useState(TABS[0].id);
  const t = TABS.find((x) => x.id === id)!;
  return (
    <div className="solver">
      <div role="tablist" aria-label="Process examples" className="solver-tabs">
        {TABS.map((x) => (
          <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={x.id === id} aria-controls="solver-panel" className="solver-tab" onClick={() => setId(x.id)}>{x.label}</button>))}
      </div>
      <div role="tabpanel" id="solver-panel" aria-labelledby={`tab-${id}`} className="solver-panels">
        <div className="solver-col"><h3>Without a system</h3><ul>{t.before.map((b) => <li key={b}>{b}</li>)}</ul></div>
        <div className="solver-col after"><h3>With a workflow</h3><ul>{t.after.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </div>
      <p className="solver-from">Based on: {t.from}</p>
    </div>
  );
}
