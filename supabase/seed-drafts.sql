-- Optional starter content for Sophia's portfolio.
-- Run after schema.sql. These are deliberately Draft and unverified.
-- The summaries are placeholders, not claims about measured project outcomes.
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values
('Asana CRM Workflow Automation', 'asana-crm-workflow-automation', 'A lead management and follow-up workflow built with Asana and Zapier. Add the final process explanation, screenshots, and verified outcomes before publishing.', 'draft', false, false, 'CRM & Lead Management', array['Asana','Zapier']),
('Zapier Lead Inbox Tracker', 'zapier-lead-inbox-tracker', 'A lead inbox workflow connecting Gmail and Google Sheets. Complete the case study with the exact trigger, field mapping, and tested behavior.', 'draft', false, false, 'Business Automation', array['Zapier','Gmail','Google Sheets']),
('Freelancer Task List Automation', 'freelancer-task-list-automation', 'A task-list automation exercise exploring Looping by Zapier and Sub-Zaps. Add implementation details and screenshots after final review.', 'draft', false, false, 'Application Integrations', array['Zapier','Google Sheets']),
('Content Repurposing Workflow', 'content-repurposing-workflow', 'A workflow for transforming source blog content into supporting content formats. Add the final workflow design and confirmed outputs.', 'draft', false, false, 'AI Automation', array['Zapier']),
('DeskHub Application', 'deskhub-application', 'A software project involving an application interface and API integration. Complete the technical scope and supporting visuals before publication.', 'draft', false, false, 'Software Development', array['.NET MAUI','C#','XAML','Swagger'])
on conflict (slug) do nothing;

-- Add matching categories to the starter projects when category slugs exist.
insert into project_categories (project_id, category_id)
select p.id, c.id
from projects p
join categories c on
  (p.slug = 'asana-crm-workflow-automation' and c.slug = 'crm-lead-management') or
  (p.slug = 'zapier-lead-inbox-tracker' and c.slug = 'business-automation') or
  (p.slug = 'freelancer-task-list-automation' and c.slug = 'application-integrations') or
  (p.slug = 'content-repurposing-workflow' and c.slug = 'ai-automation') or
  (p.slug = 'deskhub-application' and c.slug = 'software-development')
on conflict do nothing;

-- No project is marked verified or published by this starter seed.
