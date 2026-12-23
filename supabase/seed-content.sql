-- Sophia's portfolio content (from the Website Content blueprint and CV).
-- Run in Supabase SQL Editor AFTER schema.sql. Safe to re-run: it updates by slug,
-- keeps each project's status/verified/featured flags, and does not touch your old placeholder drafts.
-- Every project below starts as DRAFT and unverified. Review it, tick "Content verified", then publish.

do $$ declare pid uuid; begin
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values ('AS Digital Studio', 'as-digital-studio',
 'Building a connected CRM and business operations system with Asana and Zapier: five interconnected workflows covering project setup, lead and quotation follow-ups, client onboarding, and AI-powered service recommendations.',
 'draft', false, true, 'Self-initiated portfolio project / simulated agency',
 array['Asana','Zapier','Gmail','Google Drive','Google Docs','Google Sheets','AI by Zapier'])
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
returning id into pid;
delete from project_sections where project_id = pid;
insert into project_sections (project_id, key, title, body, sort) values
(pid,'overview','Project overview',$b$Managing a growing client base involves more than collecting inquiries. Leads need to be tracked, follow-ups need to happen at the right time, approved projects need to be organized, and client communication needs to stay consistent.

AS Digital Studio is a simulated digital agency that I designed as a self-initiated portfolio project. Rather than building a single automation, I designed five interconnected workflows covering different stages of the client journey, with Asana as the central workspace and Zapier as the automation layer.$b$,1),
(pid,'challenge','Challenge',$b$A typical agency handles several recurring operational tasks:

- Recording incoming leads.
- Following up with prospects who have not responded.
- Checking on outstanding quotations.
- Organizing newly approved projects.
- Communicating with clients after onboarding.
- Identifying opportunities for additional services.

When these are handled manually, team members need to remember deadlines, check task statuses, send individual emails, and update records. That makes consistent communication hard to maintain.$b$,2),
(pid,'objectives','Objectives',$b$- Organize leads and client information.
- Automate communication based on task status.
- Schedule follow-ups with conditional validation.
- Create project resources automatically.
- Deliver personalized client communication.
- Recommend additional services based on completed transactions.$b$,3),
(pid,'architecture','Workflow architecture',$b$Asana → Zapier → Gmail → Google Drive → Google Sheets → AI by Zapier

Asana is the central task and status structure. Each workflow starts when a task enters a specific status, and Zapier carries the process through to email, file management, data and AI steps.$b$,4),
(pid,'implementation','Implementation',$b$Workflow 01, Automated project setup. When a project task moves to "Ready to Start", Zapier retrieves the project information, creates the Google Drive folder, adds a predefined "Social Media Content" subtask in Asana, and attaches the folder link to the task.

Workflow 02, Automated lead follow-ups. When a lead enters "No Response", the workflow validates the lead's status and follow-up count, sends a Gmail follow-up, waits, and checks Asana again. It can send up to three follow-ups (suggested intervals of 2, 4 and 7 days) and stops if the lead responds or the status changes. After the final attempt, an escalation notification goes to the team leader.

Workflow 03, Automated quotation follow-ups. When a quotation enters "Quoted", a follow-up is scheduled, the task is checked again after a delay, and weekly follow-ups continue only while the quotation is still outstanding. The workflow stops if the quotation is accepted, declined, or moved to another stage.

Workflow 04, Automated client onboarding. When a client task enters "Approved", the client receives a personalized welcome email with a prepared onboarding PDF attached.

Workflow 05, AI-powered service recommendations. When a client task enters "Paid and Closed", AI by Zapier analyzes the service information and Paths by Zapier routes the workflow by service type, so an appropriate recommendation is prepared for post-project engagement.$b$,5),
(pid,'features','Key features',$b$- Multi-step Zaps with status-based triggers.
- Filters, conditional paths, and delay steps.
- Follow-up count validation and stop conditions.
- Escalation notifications.
- Dynamic field mapping and personalized email.
- AI-assisted categorization with conditional routing.
- Cross-platform data transfer between Asana, Gmail, Drive, Docs and Sheets.$b$,6),
(pid,'testing','Testing and validation',$b$Scenarios covered by the test plan:

- A project entering Ready to Start.
- A lead remaining unresponsive.
- A lead responding before the next scheduled follow-up.
- A quotation being accepted or declined.
- A client entering the approved stage.
- A completed project entering the post-payment stage.
- Missing or incomplete information.

The checks confirm that the correct actions run, that stop conditions work, and that communications are not duplicated.

[TO CONFIRM BEFORE PUBLISHING: replace this note with the results of the executions you actually ran in your Zapier account.]$b$,7),
(pid,'outcomes','Outcomes',$b$The result is a multi-workflow CRM and business operations system that shows how lead management, client communication, project setup, and post-project engagement can be organized through connected automation.

This project demonstrates designing workflows around business processes, building multi-step systems, managing conditional logic and delayed execution, connecting CRM operations with communication tools, and applying AI within a defined business workflow. It is a simulated scenario, so no client results are claimed.$b$,8),
(pid,'learnings','Key learnings',$b$Building several workflows around one operational system takes more than connecting triggers and actions. It requires careful planning of task statuses, data consistency, execution order, and stop conditions.

The most important lesson: scheduled actions should re-check the latest information before they proceed. That prevents unnecessary communication and keeps the workflow aligned with the current state of the business.$b$,9);
delete from project_categories where project_id = pid;
insert into project_categories select pid, id from categories where slug in ('business-automation','crm-lead-management');
end $$;

do $$ declare pid uuid; begin
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values ('AI-Powered Document Management', 'ai-document-management',
 'Automating email attachment processing with Make.com and Gemini AI: attachments are analyzed, given descriptive filenames, organized in Google Drive, logged in Google Sheets, and confirmed by email.',
 'draft', false, true, 'Automation portfolio project', array['Make.com','Gmail','Gemini AI','Google Drive','Google Sheets'])
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
returning id into pid;
delete from project_sections where project_id = pid;
insert into project_sections (project_id, key, title, body, sort) values
(pid,'overview','Project overview',$b$Email attachments often arrive with generic filenames, inconsistent formats, and no clear filing structure. For businesses that handle documents regularly, organizing them becomes a repetitive administrative task.

I built an AI-powered document management workflow with Make.com and Gemini AI that analyzes incoming attachments, generates descriptive filenames, and organizes the documents in Google Drive.$b$,1),
(pid,'challenge','Challenge',$b$Managing attachments by hand involves several repetitive steps:

- Monitoring incoming emails.
- Opening attachments and working out what each one contains.
- Renaming files and choosing the right storage location.
- Recording what was processed.
- Notifying the relevant people.

Repeated often, this consumes time and makes documents harder to find later.$b$,2),
(pid,'objectives','Objectives',$b$- Monitor incoming Gmail attachments.
- Extract and analyze document information.
- Generate descriptive filenames using AI.
- Organize processed files in Google Drive.
- Record processing activity.
- Send automated email notifications.$b$,3),
(pid,'architecture','Workflow architecture',$b$Gmail → Make.com → Gemini AI → Google Drive → Google Sheets → Email notification$b$,4),
(pid,'implementation','Implementation',$b$Step 01, email monitoring. The workflow watches incoming Gmail messages and identifies emails with attachments.

Step 02, attachment retrieval. Make.com retrieves the attachment information and file content.

Step 03, AI document analysis. The document is passed to Gemini AI, which generates a descriptive filename based on the contents instead of the original generic name.

Step 04, file organization. The renamed document is organized in Google Drive.

Step 05, processing logs. Google Sheets records each handled document.

Step 06, email notification. The workflow sends an email to communicate the outcome.$b$,5),
(pid,'features','Key features',$b$- Automated email attachment monitoring.
- AI-assisted document understanding.
- Dynamic filename generation.
- Centralized Google Drive organization.
- Processing logs in Google Sheets.
- Automated notifications.$b$,6),
(pid,'testing','Testing and validation',$b$Scenarios covered by the test plan:

- Emails without attachments and emails with multiple attachments.
- Unsupported file types.
- Empty or unreadable documents.
- AI-generated filenames that need correction.
- Duplicate processing.
- Google Drive upload failures.
- Missing or incomplete document information.

[TO CONFIRM BEFORE PUBLISHING: add the scenarios you actually tested and what happened.]$b$,7),
(pid,'outcomes','Outcomes',$b$The workflow shows how AI can be added to an existing document management process to reduce repetitive file handling. It connects email intake, AI-assisted analysis, cloud storage, logging, and notifications in a single automated process.$b$,8),
(pid,'learnings','Key learnings',$b$AI-powered automation needs more than a successful AI response. The generated information must be checked, the output must follow a consistent structure, and the workflow has to account for incomplete or unsupported inputs.

Combining AI with conventional automation makes it possible to add intelligent processing while keeping structured workflow control.$b$,9);
delete from project_categories where project_id = pid;
insert into project_categories select pid, id from categories where slug in ('ai-automation','business-automation');
end $$;

do $$ declare pid uuid; begin
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values ('Automated Financial Reporting', 'xero-asana-reporting',
 'Connecting Xero and Asana with Make.com: completing an Asana task retrieves the previous calendar year''s transactions from Xero, generates a CSV replicating the Account Transactions report, and attaches it to the task.',
 'draft', false, true, 'Automation portfolio project', array['Make.com','Xero','Asana'])
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
returning id into pid;
delete from project_sections where project_id = pid;
insert into project_sections (project_id, key, title, body, sort) values
(pid,'overview','Project overview',$b$Financial reporting often involves retrieving transaction data, preparing reports, and making the resulting documents available to the people managing a project.

I built a Make.com integration that connects Xero and Asana to automate report generation and delivery when the corresponding Asana task is completed.$b$,1),
(pid,'challenge','Challenge',$b$When financial reporting is handled manually, the process may involve:

- Checking completed project tasks.
- Accessing the accounting platform and retrieving transaction-level information.
- Preparing and exporting a report.
- Attaching it to the relevant project record.

That adds administrative steps between task completion and report availability.$b$,2),
(pid,'objectives','Objectives',$b$- Detect completed Asana tasks.
- Retrieve the previous calendar year's transaction-level data from Xero.
- Generate a CSV report that replicates the structure of Xero's Account Transactions report.
- Attach the report to the corresponding Asana task.$b$,3),
(pid,'architecture','Workflow architecture',$b$Asana task completion → Make.com → Xero data retrieval → CSV generation → Asana attachment$b$,4),
(pid,'implementation','Implementation',$b$Step 01, task completion trigger. The workflow begins when the relevant Asana task is completed.

Step 02, transaction data retrieval. Make.com retrieves the previous calendar year's transaction-level data from Xero.

Step 03, report preparation. The data is organized into a CSV structure designed to replicate the Xero Account Transactions report.

Step 04, report delivery. The generated CSV is attached to the completed Asana task.$b$,5),
(pid,'features','Key features',$b$- Asana-based workflow initiation.
- Xero transaction data retrieval.
- Previous calendar-year data handling.
- Automated CSV report generation.
- Account Transactions report replication.
- Automated task attachment.$b$,6),
(pid,'testing','Testing and validation',$b$Areas covered by the test plan:

- Correct task detection and reporting period.
- Completeness of retrieved transaction records.
- CSV formatting and column consistency.
- Empty reporting periods.
- Duplicate report generation.
- Correct Asana task attachment.

[TO CONFIRM BEFORE PUBLISHING: add what you actually tested.]$b$,7),
(pid,'outcomes','Outcomes',$b$The integration shows how an accounting platform and a project management system can work together to reduce the manual steps involved in preparing and delivering financial reports. It connects project completion with the generation and delivery of relevant financial information.$b$,8),
(pid,'learnings','Key learnings',$b$Integrating business systems takes careful attention to data structure, reporting periods, and output formatting. An automation can retrieve data successfully and still produce an unusable report if the file does not follow the expected structure, so the output has to be treated as part of the workflow and not just the final upload.$b$,9);
delete from project_categories where project_id = pid;
insert into project_categories select pid, id from categories where slug in ('application-integrations','business-automation');
end $$;

do $$ declare pid uuid; begin
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values ('AI-Powered Lead Inbox Tracker', 'lead-inbox-tracker',
 'Turning incoming emails into organized lead records: Zapier captures Gmail messages, adds AI-assisted summaries and formatting, and creates structured records in Google Sheets.',
 'draft', false, true, 'Automation portfolio project', array['Zapier','Gmail','Google Sheets','AI'])
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
returning id into pid;
delete from project_sections where project_id = pid;
insert into project_sections (project_id, key, title, body, sort) values
(pid,'overview','Project overview',$b$For businesses that receive inquiries by email, tracking potential clients gets difficult when the information stays scattered across individual messages.

I built a lead inbox tracker with Zapier that captures incoming Gmail messages, generates AI-assisted summaries, formats the information, and organizes lead records in Google Sheets.$b$,1),
(pid,'challenge','Challenge',$b$Email inquiries contain useful information, but reviewing it and copying it into a separate tracking system is repetitive manual work. Without a structured record, it is hard to review incoming opportunities or keep a central view of leads.$b$,2),
(pid,'objectives','Objectives',$b$- Detect incoming lead emails.
- Capture the relevant email information.
- Generate AI-assisted summaries.
- Format the lead information.
- Create organized records in Google Sheets.$b$,3),
(pid,'architecture','Workflow architecture',$b$Gmail → Zapier → AI-assisted processing → Data formatting → Google Sheets$b$,4),
(pid,'implementation','Implementation',$b$Step 01, email trigger. A new incoming Gmail message starts the workflow.

Step 02, information extraction. The workflow retrieves the relevant email information.

Step 03, AI-assisted summarization. AI generates a concise summary so each inquiry is easier to review.

Step 04, data formatting. The information is organized into structured fields.

Step 05, lead record creation. Zapier writes the processed information to Google Sheets as a centralized lead record.$b$,5),
(pid,'features','Key features',$b$- Automated Gmail monitoring.
- AI-assisted email summaries.
- Structured information formatting.
- Automated spreadsheet record creation.
- Centralized lead tracking.$b$,6),
(pid,'testing','Testing and validation',$b$Scenarios covered by the test plan:

- Emails with incomplete information and different inquiry formats.
- Irrelevant email messages.
- Empty or unclear sender details.
- Incorrect AI-generated summaries.
- Duplicate lead submissions.
- Google Sheets record creation failures.

[TO CONFIRM BEFORE PUBLISHING: add what you actually tested.]$b$,7),
(pid,'outcomes','Outcomes',$b$The workflow shows how unstructured email inquiries can be turned into organized records using email automation, AI-assisted processing, and spreadsheet integration.$b$,8),
(pid,'learnings','Key learnings',$b$AI-assisted extraction makes information easier to review, but structured validation still matters. A reliable lead-tracking workflow should distinguish between information that was captured and information that has been verified.$b$,9);
delete from project_categories where project_id = pid;
insert into project_categories select pid, id from categories where slug in ('ai-automation','crm-lead-management');
end $$;

do $$ declare pid uuid; begin
insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
values ('AI Content Repurposing Workflow', 'ai-content-repurposing',
 'Turning one source into multiple content formats: a Zapier workflow that transforms uploaded source content into a blog article and short-form video scripts, organized in Google Docs.',
 'draft', false, false, 'Automation portfolio project', array['Zapier','AI','Google Docs'])
on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
returning id into pid;
delete from project_sections where project_id = pid;
insert into project_sections (project_id, key, title, body, sort) values
(pid,'overview','Project overview',$b$Creating content for several platforms often means repeating the same research, writing, and organization work. I designed an AI-assisted content repurposing workflow with Zapier that turns uploaded source content into blog articles and short-form video scripts.$b$,1),
(pid,'challenge','Challenge',$b$Content teams and independent creators often need several formats from the same source material. Repurposing by hand involves multiple writing and document-management tasks.$b$,2),
(pid,'objectives','Objectives',$b$- Accept source content.
- Process the material with AI.
- Generate a blog article.
- Generate short-form video scripts.
- Organize the results in Google Docs.$b$,3),
(pid,'architecture','Workflow architecture',$b$Source content → Zapier → AI content generation → Blog article + video scripts → Google Docs$b$,4),
(pid,'implementation','Implementation',$b$Step 01, source content intake. The workflow receives the source material.

Step 02, AI processing. The material goes into an AI-assisted generation step.

Step 03, blog article generation. The system drafts a blog article from the source.

Step 04, short-form script generation. The same source becomes short-form video scripts.

Step 05, content organization. The generated materials are organized in Google Docs for review and editing.$b$,5),
(pid,'features','Key features',$b$- Automated source content intake.
- AI-assisted content transformation.
- Blog article and short-form script generation.
- Google Docs organization.$b$,6),
(pid,'testing','Testing and validation',$b$Areas covered by the test plan:

- Different source lengths and incomplete source material.
- Repeated or duplicate submissions.
- Output consistency and unsupported source formats.
- Content accuracy, and whether output needs human editing.

[TO CONFIRM BEFORE PUBLISHING: add what you actually tested.]$b$,7),
(pid,'outcomes','Outcomes',$b$The workflow shows how one source can become several content formats through AI-assisted automation, and gives a foundation for a more structured content production process.$b$,8),
(pid,'learnings','Key learnings',$b$Content automation should support the creative process, not replace editorial judgment. AI-generated material still needs review for accuracy, relevance, tone, and quality before it is published.$b$,9);
delete from project_categories where project_id = pid;
insert into project_categories select pid, id from categories where slug in ('ai-automation');
end $$;

-- Shorter project profiles (academic, internship and engineering work, labeled as such)
do $$ declare pid uuid; r record; begin
for r in select * from (values
 ('DeskHub: REST API Development','deskhub-rest-api','Developed a REST API with C# and ASP.NET Web API covering user management, room booking, and booking updates, documented and tested with Swagger UI.','Software development project',array['C#','ASP.NET Web API','REST API','Swagger UI','Visual Studio','Git'],'software-development'),
 ('BeatSync: Music Streaming Application','beatsync-music-app','Designed desktop and mobile interfaces and developed a cross-platform music application with song and playlist management.','Academic / development project',array['C#','.NET MAUI','XAML','Figma'],'ui-ux-design'),
 ('Autonomous Pesticide Sprayer','autonomous-pesticide-sprayer','An autonomous pesticide-spraying prototype that uses plant detection and sensor-based logic to identify crop plants and automate spraying.','Engineering prototype',array['Raspberry Pi','Python','Basic machine learning','GPIO','Ultrasonic sensor','Relay module'],'engineering-research'),
 ('Traffic Management System Performance Evaluation','traffic-system-evaluation','A comparative analysis of SCATS and digital timer-based traffic light systems at four-legged intersections in Cebu, across peak and off-peak periods.','Academic research',array['Data analysis','Traffic engineering','System evaluation'],'engineering-research')
) as t(title,slug,summary,ptype,tools,cat) loop
  insert into projects (title, slug, summary, status, verified, featured, project_type, tools)
  values (r.title, r.slug, r.summary, 'draft', false, false, r.ptype, r.tools)
  on conflict (slug) do update set title=excluded.title, summary=excluded.summary, project_type=excluded.project_type, tools=excluded.tools
  returning id into pid;
  delete from project_sections where project_id = pid;
  insert into project_sections (project_id, key, title, body, sort) values (pid,'overview','Project overview', r.summary || E'\n\n[TO CONFIRM BEFORE PUBLISHING: add the project context, your exact role, and screenshots.]', 1);
  delete from project_categories where project_id = pid;
  insert into project_categories select pid, id from categories where slug = r.cat;
end loop; end $$;

-- Services (only inserted if the services table is empty)
insert into services (title, description, features, cta, sort, visible)
select * from (values
 ('Business process automation','Repetitive tasks slow down even well-organized businesses. I identify them and build workflows that handle the process consistently.', array['Automated task creation','Data sync between applications','Notifications and reminders','Multi-step workflow automation','Conditional routing and approvals','Scheduled workflow execution']::text[],'Discuss a process',1,true),
 ('AI-powered automation','Put AI to work where it makes sense: analyzing information, processing documents, and organizing unstructured data, with human review where needed.', array['AI-assisted email processing','Document classification','Information extraction','Automated file naming','Content generation workflows','Human-in-the-loop review and approval']::text[],'Explore AI workflows',2,true),
 ('CRM and lead management','A missed follow-up can mean a missed opportunity. I help organize lead information and automate the repetitive steps of managing potential clients.', array['Lead capture and tracking','CRM pipeline setup and automation','Automated follow-up sequences','Lead status monitoring','Internal escalation workflows']::text[],'Organize my leads',3,true),
 ('Application integration','Your business applications should support one another instead of creating more manual work. I connect them with native integrations, webhooks, and APIs.', array['Gmail and Google Sheets','Google Drive and AI services','Asana and Xero','Google Workspace','Custom API integrations']::text[],'Connect my tools',4,true),
 ('Workflow audit and optimization','Before building something new, understand what you already have. Sometimes the best solution is improving the process you already use.', array['Workflow review and process documentation','Bottleneck identification','Automation opportunity assessment','Integration recommendations','Workflow redesign']::text[],'Review my workflow',5,true),
 ('UI/UX and technical development','Beyond automation, I have experience in interface design and software development.', array['User flows, wireframes, and prototypes','Responsive interfaces and Figma design systems','REST API development','Application development','Technical documentation']::text[],'Ask about design or development',6,true)
) as v(title,description,features,cta,sort,visible)
where not exists (select 1 from services);

-- About page copy (only inserted if you have not saved it yet). n8n and GoHighLevel are listed as learning, not as skills.
insert into site_content (key, value) values ('about_page', jsonb_build_object(
 'eyebrow','A little about me',
 'heading','I enjoy making complicated processes easier to manage.',
 'intro','I''m Sophia Kyla Magadan, an AI Automation & Workflow Specialist with a background in Computer Engineering, software development, UI/UX design, and project coordination, based in Cebu, Philippines.',
 'storyHeading','Understand the problem before choosing the tool',
 'story','As a Project Manager and Team Lead, I led a team of four project managers and oversaw approximately 195 work orders, coordinating schedules, resources, and stakeholder communication.' || E'\n\n' || 'As a UX Designer, I worked on responsive application redesigns across desktop, tablet, and mobile. My engineering background gives me a foundation for APIs, application logic, and system integrations.' || E'\n\n' || 'Not every task needs AI, and not every process needs automation. I start with the real process, design the workflow, build with the right tools, test the edge cases, and document it so the people using it understand how it works.',
 'toolsHeading','Tools I work with',
 'tools','Zapier, Make.com, Asana, Google Workspace, Xero, Gemini AI, Figma, FigJam, Canva, C#, .NET MAUI, ASP.NET Web API, Git, GitHub',
 'closing','I''m open to remote opportunities, freelance projects, and long-term collaborations. I am currently learning n8n and GoHighLevel.'))
on conflict (key) do nothing;

-- OPTIONAL: remove the earlier placeholder drafts once you've checked you don't need them.
-- delete from projects where verified = false and slug in ('asana-crm-workflow-automation','zapier-lead-inbox-tracker','content-repurposing-workflow');
