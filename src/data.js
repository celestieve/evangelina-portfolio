// All site content lives here. Edit copy, links and images in this file.

const BASE = import.meta.env.BASE_URL;
export const asset = (file) => `${BASE}assets/${file}`;

export const SITE = {
  name: 'evangelina le',
  email: 'evangelinale201@gmail.com',
  resume: asset('Evangelina-Le-Resume.pdf'),
  linkedin: 'https://www.linkedin.com/in/evangelinale',
  github: 'https://github.com/celestieve',
};

// Images come from `npm run images` (originals live in images/)
const IMG = (k, n) => asset(`${k}-${n}.webp`);
const P = (arr) => arr.map(([h, t]) => ({ h, t }));

export const ROTS = ['-1.2deg', '1deg', '-.6deg', '1.4deg', '-1deg', '.8deg', '-1.4deg'];

export const CASES = [
  { id: 'vtask', title: 'VTask', sub: 'Clinical task management', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Design, Claude Code, React, TypeScript', before: 1, after: 3,
    overview: 'Redesigned the task manager clinicians open every morning. I took it from redesign through front-end code, API integration, QA and stakeholder sign-off.',
    problems: P([['Generic form controls', 'Standard inputs with no visual hierarchy or priority metadata.'], ['No urgency signal', 'Assignee, dates and notes were there, but nothing marked high-urgency work at a glance.']]),
    solutions: P([['Show what matters on each task', 'Priority colors, who sent it and the time slot, right on the task.'], ['Due dates on the calendar', 'Urgent, due today and due soon labels, and every due date now shows up on the platform calendar.'], ['Cleaner components', 'I cleaned up the type, button states and form inputs so they match.']]),
    // Taped photos for the opening page (1 or 2). Sketches: clean phone photos with scripts/clean-scan.mjs first.
    sketch: { cap: 'where it started: the old VTask', photos: [
      { src: asset('vtask-1.webp'), alt: 'The old VTask before the redesign' },
    ] },
    note: 'biggest win: due dates now show up on the calendar',
    process: {
      steps: P([
        ['Found the problems', 'I went through the old VTask myself and wrote down every issue I hit, then asked our customer success team what their customers kept complaining about.'],
        ['Looked at what’s out there', 'I’d already built a task app before (Nexo), so I knew the market. I looked at Google Tasks, Notion and Monday to see what they all have in common and what makes each one different.'],
        ['Talked to a real user', 'Our founder is also a doctor and has used all of these apps. Hearing how he uses them day to day ended up deciding most of the design.'],
        ['Kept the design, fixed it up', 'I didn’t start from scratch. I had Claude rebuild the old VTask with our new design system, then I kept fixing and changing things until it felt right.'],
      ]),
      blocks: [
        { title: 'what changed', tone: 'sage', items: P([['Due dates that actually do something', 'In the old VTask, a due date was just a date. Nothing marked a task as urgent, due today or due soon, and it didn’t show up on the platform’s calendar. Adding both was my idea. Since launch, a lot more people use VTask, mostly because their due dates now show up on their calendar.']]) },
        { title: 'what I had to cut', tone: 'ink', items: P([['Folder colors', 'The backend didn’t support them yet, so I took them out. Most of the design still worked, because it was built on features the old VTask already had.']]) },
      ] },
    sections: [
      { h: 'High-density task inbox', img: 4 },
      { h: 'Side-panel task details', img: 5 },
      { h: 'Custom lists', img: 6 } ] },
  { id: 'vdrive', title: 'VDrive', sub: 'File storage & sharing', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Code, React', before: 1, after: 2,
    overview: 'VDrive is where doctors and staff store and share files, kind of like Dropbox. It didn’t exist in our new platform yet, so I redesigned it before it was built. It’s now live.',
    problems: P([['Confusing sidebar', 'DICOM Upload History had its own tab but no upload button, and it wasn’t clear why it was separate.'], ['Hidden menus', 'You had to right-click a file or folder to get its menu. Someone new wouldn’t know that.'], ['Messy sharing', 'Picking a person and making a public link that expires in 1–3 days were mixed into one pop-up.']]),
    solutions: P([['Three-dot menu on everything', 'Every file and folder has one, so the menu is easy to find.'], ['Share like Google Drive', 'Pick a person and the file shows up in their account. You can see who has access and remove anyone.'], ['DICOM as a filter', 'I removed the DICOM tab and made it a file type filter.']]),
    sketch: { cap: 'my notes on the old VDrive and Google Drive, then my fix list', photos: [
      { src: asset('vdrive-notes-1.webp'), alt: 'Notebook page: notes on the old VDrive sidebar, Google Drive, and the menus for folders and files' },
      { src: asset('vdrive-notes-2.webp'), alt: 'Notebook page: list of things to fix, like image preview size, uploads and colors' },
    ] },
    process: {
      note: 'Lesson learned: starting from screenshots cost me time',
      steps: P([
        ['Went through the old VDrive', 'I took notes on every menu and what the sidebar had, from My Files to Shared with me.'],
        ['Checked the confusing parts', 'DICOM Upload History didn’t make sense to me, so I asked the founder about it. It was just a way to sort DICOM uploads.'],
        ['Studied Google Drive', 'I looked at how its layout and menus work for files and folders, and what VDrive was missing.'],
        ['Made a list of fixes', 'Then I went back to the old design and wrote down what needed to be fixed and what should be added.'],
        ['Built it with Claude Code', 'I gave it screenshots of the old VDrive to recreate, then fixed one area at a time. It worked, but it wasn’t the most efficient way, and I lost some time doing it like that.'],
      ]),
      blocks: [
        { title: 'also from my fix list', tone: 'sage', items: P([
          ['Zoom into images', 'Image previews were too small, so I made them bigger and added zoom.'],
          ['Easier uploads', 'Drag files in or use the upload pop-up, with a progress bar.'],
        ]) },
        { title: 'what happened next', tone: 'ink', items: P([
          ['Feedback', 'Some things changed in how certain features work, but most of my design got the go-ahead. It’s now live.'],
        ]) },
      ] },
    sections: [
      { h: 'a three-dot menu on every file and folder', img: 3 },
      { h: 'share with a person, not a link', img: 4 },
      { h: 'bigger previews you can zoom into', img: 5 } ],
    upClose: [
      { h: 'the old way to share: pick someone, then make a link', file: 'vdrive-sharing-old.webp' },
      { h: 'DICOM is now a file type filter', file: 'vdrive-type-filter.webp' },
      { h: 'drag files in or browse to upload', file: 'vdrive-upload.webp' } ] },
  { id: 'calendar', title: 'VCalendar', sub: 'Unified clinical scheduling', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Design, Claude Code, React', before: 1, after: 4,
    overview: 'Rebuilt the platform calendar so everything with a date shows up in one place: events, meetings, reminders and VTask deadlines.',
    problems: P([['Bare calendar', 'You could only add events by going through collaborations. Clicking an event just sent you back to the collaboration, and hovering only showed the patient, event name and time.'], ['Easy to forget things', 'Task due dates and reminders only lived inside VTask, so you had to go looking for them.']]),
    solutions: P([['One calendar for everything', 'Events, meetings, reminders and VTask deadlines in one view, each with its own color.'], ['Filter by type', 'Turn each event type on or off.'], ['Accept or decline invites', 'I added this so the host can see who can make it and reschedule if needed, like Google Calendar does.']]),
    sketch: { cap: 'a feature list first, then sketches', photos: [
      { src: asset('calendar-feature-list.webp'), alt: 'My handwritten feature list for the calendar' },
      { src: asset('calendar-sketch.webp'), alt: 'Pencil sketch of the calendar layout: header ideas, reminders and month view' },
    ] },
    note: 'people use it a lot more now because it’s easier to look at',
    process: {
      steps: P([
        ['Looked at the old calendar', 'It was pretty bare. You could only add events through collaborations, so I wrote down everything I’d change.'],
        ['Looked at what’s out there', 'I checked Google Calendar and Notion to see what they do differently and why people like them. I’d also built a calendar before in Nexo.'],
        ['Made a feature list first', 'This time I started with a list of what a good calendar should have. I use a lot of organization tools, so I know what’s useful and what isn’t.'],
        ['Sketched the layout', 'Small sketches of the header, the views, the reminders section and the filters.'],
      ]),
      blocks: [
        { title: 'what changed', tone: 'sage', items: P([
          ['One place for every date', 'While working on VTask, I noticed due dates and reminders only showed up inside VTask, so tasks were easy to forget. I thought the calendar should show them, along with anything else on the platform that has a date. Now they all land on your calendar.'],
          ['Code that’s easy to review', 'Before handing off the code, I ran it through the company’s agent and my own prompt to check for good UI practices. I also added the rules my seniors gave me, so it’s simple for them to read and review.'],
        ]) },
        { title: 'what’s next', tone: 'ink', items: P([['Two more event types', 'The plan was six. Four are live now, and collaborations and telemedicine get added once those features are done.']]) },
      ] },
    // Two shots: each gets a whole page
    sections: [
      { h: 'VTask deadlines show up on the calendar', img: 5 },
      { h: 'Accept or decline, and see who’s coming', img: 6 } ],
    // Extra "up close" page for small UI pieces: first one big on the left, the rest on the right
    upClose: [
      { h: 'making a new event', file: 'calendar-form.webp' },
      { h: 'today’s reminders, VTask deadlines included', file: 'calendar-reminders.webp' },
      { h: 'turn event types on or off', file: 'calendar-filter.webp' } ] },
  { id: 'vmail', title: 'VMail', sub: 'Clinical messaging & escalation', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Design, React', before: 1, after: 2,
    overview: 'Redesigned VMail, the platform’s HIPAA-compliant messaging, into an Outlook-style three-panel layout. Doctors and staff use it every day to talk about things that aren’t tied to one patient.',
    problems: P([['Outdated and hard to use', 'The old VMail didn’t match the rest of the new platform. Navigation was inconsistent, and actions like forward, tag and archive were hard to find.'], ['Engineering was waiting', 'The backend was almost done, but there was no design for the frontend team to build from.']]),
    solutions: P([['Three-panel layout', 'Folders and tags, the conversation list and the open thread, all on one screen, like Outlook.'], ['Actions you can see', 'Reply, forward, flag, pin and archive sit right above the thread.'], ['Thread to collaboration', 'Pick which messages, files and people carry over into a new collaboration, or attach them to one you’re already in.']]),
    sketch: { cap: 'two of five starting points from Claude Design', photos: [
      { src: asset('vmail-option-1.webp'), alt: 'Claude Design option 1: stacked collapsible cards' },
      { src: asset('vmail-option-5.webp'), alt: 'Claude Design option 5: compact thread with a structured composer' },
    ] },
    note: 'I redesigned everything except one thing: messages still read like texts',
    process: {
      steps: P([
        ['Started with what the founder wanted', 'He wanted VMail to feel like other email apps, especially Outlook, so I went through Outlook to see what it offers.'],
        ['Compared it with Gmail', 'Gmail is what I use every day, so I looked at what it does differently from Outlook.'],
        ['Got starting points from Claude Design', 'I had it make a few base designs, then picked what I liked from each one and wrote it down.'],
        ['Redid almost everything', 'The founder wanted the whole thing redesigned except how messages show up. They still look like text messages, like in the old VMail.'],
      ]),
      blocks: [
        { title: 'what changed', tone: 'sage', items: P([
          ['From Gmail-style to texting-style', 'My first version was laid out like Gmail. The founder wanted it closer to a messaging app, so I changed how threads show up.'],
          ['Saving a thread to a collaboration', 'Doctors often want to save what was said in a thread to a collaboration. That was already possible, but I redesigned it so you choose exactly which messages, files and people carry over, or search for a collaboration you’re already in.'],
        ]) },
      ] },
    sections: [
      { h: 'turn a thread into a collaboration', img: 3 },
      { h: 'every file in a thread, in one place', img: 4 },
      { h: 'escalate right from the thread', img: 5 } ],
    upClose: [
      { h: 'v2: my favorite parts from each option', file: 'vmail-v2.webp' },
      { h: 'the Gmail-style version, before feedback', file: 'vmail-gmail.webp' },
      { h: 'the composer, before and after', file: 'vmail-composer.webp' } ] },
  { id: 'rounds', title: 'VitalRounds', sub: 'Case conferences', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Code, React', before: 1, after: 2,
    overview: 'VitalRounds is where care teams hold case conferences, like tumor boards. They add patient cases, talk them through, share files and join a video call in one place. I redesigned it, and it’s now live.',
    problems: P([['Too many steps to start a case', 'To turn a collaboration into a VitalRounds case, you had to make a new conference, then go back and add it while remembering all the info.'], ['Lots of scrolling', 'Images and files were in one long list, so finding something took a lot of scrolling.'], ['Only a conclusion box', 'Each case had one text box for the conclusion. There was no place for notes and no quick report.']]),
    solutions: P([['One-click convert', 'A button in collaborations turns it into a VitalRounds case. Both stay open and linked.'], ['Files in tabs', 'Files are split into All, Media and Documents, so there’s less scrolling.'], ['Meeting minutes', 'A section for each patient plus general notes. You can see who took notes and who edited last, and download them.']]),
    sketch: { cap: 'what VitalRounds did, then my new ideas', photos: [
      { src: asset('rounds-notes.webp'), alt: 'Notebook page: notes on what the old VitalRounds did, then a list of new ideas' },
    ] },
    process: {
      note: 'Meeting minutes were my idea',
      steps: P([
        ['Wrote down what it did', 'I went through the old VitalRounds and wrote down every feature.'],
        ['Added my own ideas', 'Then I wrote down new ideas, like a better timeline and keeping the top area the same when you switch cases.'],
        ['Met with customer success', 'Someone from our customer success team explained how doctors use it and what they complained about.'],
        ['Built it with Claude Code', 'I started with Claude Code and kept going through many drafts.'],
        ['Worked through feedback', 'It was a big feature, so there were things we had to work on together. It’s now live.'],
      ]),
      blocks: [
        { title: 'what customer success asked for', tone: 'sage', items: P([
          ['Convert to a case', 'A button in collaborations to make it a VitalRounds case.'],
          ['Less scrolling', 'A better way to show images and files.'],
          ['Notes and a faster report', 'Notes on each case, a quicker report and a way to copy files and info. Meeting minutes covered these.'],
        ]) },
        { title: 'my other ideas', tone: 'ink', items: P([
          ['Timeline with zoom', 'The timeline got better tools, like zooming in and out.'],
          ['Call links', 'I made joining the call work like Zoom and Google Meet.'],
          ['Left out', 'Syncing patient info from other hospitals’ EMR systems. It takes a lot to work with each one.'],
        ]) },
      ] },
    sections: [
      { h: 'files split into All, Media and Documents', img: 3 },
      { h: 'meeting minutes, with a section for each patient', img: 4 },
      { h: 'a timeline you can zoom in and out of', img: 5 } ],
    upClose: [
      { h: 'the old files: one long list to scroll through', file: 'rounds-files-old.webp' },
      { h: 'the old report: one conclusion box per case', file: 'rounds-conclusion-old.webp' } ] },
  { id: 'vfax', title: 'VFax', sub: 'Shared fax inbox', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Code, React', before: 1, after: 2,
    overview: 'VFax is how groups of doctors and staff get and manage faxes inside VitalEngine. Faxes are still a big part of healthcare, like referrals, insurance approvals and lab results. It wasn’t in our new platform yet, so I redesigned it. It’s now live.',
    problems: P([['Confusing sidebar', 'At a glance it looked like you were seeing all your faxes, but it only showed one fax group. You had to use “Show all fax” at the top to see everything.'], ['Viewer opened a new tab', '“View in larger screen” sent you to a different tab instead of opening the fax in the site.'], ['Clunky assigning', 'Assigning a fax opened a pop-up with a dropdown, and the layout had a lot of empty space at the top.']]),
    solutions: P([['One inbox with tabs', 'Inbox, Done and Trash on the side, with All, Assigned to Me, All Assigned and All Unassigned as tabs on top.'], ['Reader view', 'Open the fax right in the site and flip through the pages or zoom in.'], ['Quick assign menu', 'Click “Assign to me”, or pick someone from a small menu next to the fax.']]),
    process: {
      note: 'I reworked the UI, not the features',
      steps: P([
        ['Went through the old VFax', 'I clicked through everything and wrote down what bugged me, starting with the sidebar.'],
        ['Talked to the team', 'I met with the founder and the customer success team, and they added a few ideas.'],
        ['Built it with Claude Code', 'I rebuilt each screen with Claude Code, keeping all the features VFax already had.'],
        ['Feedback', 'Not much changed. A lot of people liked it, and it’s now live.'],
      ]),
      blocks: [
        { title: 'also cleaned up', tone: 'sage', items: P([
          ['AI collaboration screen', 'The AI reads the fax, pulls out the patient info and fills in a new collaboration. Staff check it before they hit create.'],
          ['Less empty space', 'The top of the old pages had a lot of space. The new layout fits more on the screen.'],
        ]) },
        { title: 'already there', tone: 'ink', items: P([
          ['Same features', 'The audit trail, shared folders and splitting a fax into documents already existed. I reworked how they look and work.'],
        ]) },
      ] },
    sections: [
      { h: 'the reader view opens the fax in the site', img: 3 },
      { h: 'assign from a quick menu', img: 4 },
      { h: 'the audit trail: who did what, and when', img: 5 } ],
    upClose: [
      { h: 'the old sidebar: one fax group, with “Show all fax” at the top', file: 'vfax-sidebar-old.webp' },
      { h: 'the old viewer: “View in larger screen” opened a new tab', file: 'vfax-viewer-old.webp' },
      { h: 'the old way to assign: a pop-up', file: 'vfax-assign-old.webp' } ] },
  { id: 'onboarding', title: 'Onboarding', sub: 'First login for new users', statusShort: 'live ✓', status: 'Live in production', tools: 'Claude Design, Claude Code, React', before: 1, after: 2,
    overview: 'There was no onboarding before, so I designed it from scratch. When the customer success team makes an account for someone, that person gets an email link. They set a password, confirm the info we already have, find their coworkers and take a short tour. It’s now live.',
    problems: P([['A long sign-up form', 'After clicking the invite link, users had to fill out a form with 12+ fields. It asked too much, so a lot of people didn’t want to fill it out.'], ['An empty first screen', 'New users landed on an empty dashboard with no coworkers and nothing explaining the tools.'], ['No idea what anything was', 'The sidebar lists everything, but nothing tells you what VMail, VChat or VFax are for.']]),
    solutions: P([['Confirm, don’t retype', 'We already have their info, so they just check it, add a photo and keep going.'], ['Find your coworkers', 'A short list of people at your facility you can connect with right away.'], ['A short tour', 'Three stops that show the sidebar in groups, like patient-specific features, instead of one feature at a time.']]),
    process: {
      note: 'The tour took the most tries',
      steps: P([
        ['Looked at other onboarding', 'I looked at how apps like LinkedIn welcome new users, plus my own ideas.'],
        ['Drafted it in Claude Design', 'I made the screens in Claude Design first, then gave the drafts to Claude Code to build.'],
        ['Lots of feedback', 'The team gave a lot of feedback, so I went through many rounds of changes.'],
        ['Now it’s live', 'New users see it the first time they log in.'],
      ]),
      blocks: [
        { title: 'what changed from feedback', tone: 'sage', items: P([
          ['Simpler wording', 'Shorter and simpler, so users don’t have too much to read.'],
          ['Finding coworkers', 'I changed how the coworker step works.'],
          ['The tour', 'I changed the order things show up in, and grouped the sidebar by what it’s for instead of showing each feature one by one.'],
        ]) },
        { title: 'other pages I designed', tone: 'ink', items: P([
          ['Getting into the account', 'The text message code, password setup and HIPAA agreement pages.'],
        ]) },
      ] },
    sections: [
      { h: 'find your coworkers', img: 3 },
      { h: 'the tour groups the sidebar by what it’s for', img: 4 },
      { h: 'the invite email, drafted in Claude Design', img: 5 } ],
    upClose: [
      { h: 'the last step: welcome, then take the tour or explore', file: 'onboarding-welcome.webp' } ] },
];

const OUTCOMES = {
  vtask: 'shipped to production ✓',
  onboarding: 'designed from scratch, now live',
  vdrive: 'redesigned and live',
  calendar: 'live and used a lot more',
  vmail: 'fully redesigned and live',
  rounds: 'redesigned and live',
  vfax: 'redesigned and live',
};

CASES.forEach((c, i) => {
  c.num = String(i + 1).padStart(2, '0');
  c.href = `#/work/${c.id}`;
  c.beforeSrc = IMG(c.id, c.before);
  c.afterSrc = IMG(c.id, c.after);
  c.outcome = OUTCOMES[c.id];
  c.sections.forEach((s) => { s.src = IMG(c.id, s.img); });
  c.upClose?.forEach((s) => { s.src = asset(s.file); });
});

export const SKILLS = ['Figma', 'Claude Design', 'Claude Code', 'React', 'JavaScript', 'SwiftUI', 'Jetpack Compose', 'Vue', 'Node.js', 'Git / GitHub', 'Design systems', 'Accessibility (WCAG)', 'Photoshop', 'Illustrator', 'Lightroom'];

export const EXPERIENCE = [
  { org: 'VitalEngine', when: '2026 → now', role: 'UX Designer & Frontend Developer' },
  { org: 'Vietnamese Student Association, UAB', when: '2022 → 2025', role: 'Creative Director & Designer' },
  { org: 'University of Alabama at Birmingham', when: '2021 → 2025', role: 'B.A. Computer Science · Minors in Marketing & Studio Art' },
];

/* ---------- Spreads (each "page turn" of the sketchbook) ----------
   l / r  = left / right page content (type flags + data)
   full   = a spread that spans both pages (slider or image gallery) */
export const SPREADS = [];
const add = (base, chapter, l, r, full) => {
  const k = SPREADS.filter((s) => s.base === base).length;
  SPREADS.push({ base, chapter, key: k ? `${base}/${k + 1}` : base, l: l || {}, r: r || {}, full: full || null });
};
const gallery = (f) => ({ cap: '', L: [], R: [], imgH: '32cqh', ...f });

add('', 'contents', { toc: true }, { collage: true });

CASES.forEach((c, ci) => {
  const base = `work/${c.id}`;
  add(base, c.title,
    { intro: true, outcome: c.outcome, num: c.num, title: c.title, sub: c.sub, overview: c.overview, sketch: c.sketch,
      meta: [{ k: 'role', v: 'UX Designer & Frontend Developer' }, { k: 'status', v: c.status }, { k: 'tools', v: c.tools }] },
    { probsol: true, problems: c.problems, solutions: c.solutions, note: c.note });
  if (c.process) add(base, c.title, { process: true, steps: c.process.steps }, { blocks: c.process.blocks, note: c.process.note });
  add(base, c.title, null, null, { slider: true, title: c.title, before: c.beforeSrc, after: c.afterSrc });
  const K = c.sections.slice(0, 3).map((s, j) => ({ src: s.src, alt: s.h, bg: '#fff', rot: ROTS[(ci + j) % ROTS.length], cap: s.h }));
  // With only two shots, the right one gets a whole page too
  const rh = K.length === 2 ? '68cqh' : '30cqh';
  add(base, c.title, null, null, gallery({ L: [{ ...K[0], h: '68cqh' }], R: K.slice(1).map((k) => ({ ...k, h: rh })) }));
  if (c.upClose) {
    const U = c.upClose.map((s, j) => ({ src: s.src, alt: s.h, bg: '#fff', rot: ROTS[(ci + j + 3) % ROTS.length], cap: s.h }));
    add(base, c.title, null, null, gallery({ L: [{ ...U[0], h: '68cqh' }], R: U.slice(1).map((u) => ({ ...u, h: '30cqh' })) }));
  }
});

// VSA graphics: a pile of covers on the intro page, then one spread per group.
const VSA_ROTS = ['-2deg', '1.5deg', '-1deg', '2deg', '1deg', '-1.5deg', '.8deg', '-.6deg'];
const vsa = (key, n, alt) => Array.from({ length: n }, (_, j) => (
  { src: asset(`vsa-${key}-${j + 1}.webp`), alt, bg: '#fff', rot: VSA_ROTS[j % VSA_ROTS.length] }));
const VSA_GROUPS = [
  { key: 'idol', n: 6, alt: 'Viet Idol reveal graphic' },
  { key: 'legacy', n: 8, alt: 'Viet Idol Girls reveal graphic' },
  { key: 'hearts', n: 8, alt: 'Performer reveal graphic' },
  { key: 'dance', n: 7, alt: 'Modern Dance reveal graphic' },
  { key: 'duets', n: 3, alt: 'Duet reveal graphic' },
  { key: 'navy', n: 6, alt: 'Committee reveal graphic' },
  { key: 'beige', n: 5, alt: 'Committee reveal graphic' },
];
const C = (file, alt, rot, x, y, w) => ({ src: asset(`vsa-${file}.webp`), alt, rot, x, y, w });
add('studio', 'graphics', { studioIntro: true }, { pile: true, items: [
  C('navy-1', 'Directors reveal graphic', '-7deg', 4, 4, 40),
  C('cover-duets', 'Duets cover', '5deg', 52, 2, 40),
  C('cover-dance', 'Modern Dance cover', '-3deg', 30, 20, 36),
  C('hearts-1', 'Performer reveal graphic', '8deg', 58, 34, 38),
  C('cover-idol', 'Viet Idol cover', '-9deg', 2, 40, 40),
  C('beige-1', 'Logistics committee reveal graphic', '4deg', 24, 50, 34),
  C('cover-legacy', 'Viet Idol Girls Legacy cover', '-2deg', 50, 58, 40),
] });
VSA_GROUPS.forEach((g) => {
  const items = vsa(g.key, g.n, g.alt);
  const half = Math.ceil(items.length / 2);
  add('studio', 'graphics', null, null, items.length <= 3
    ? gallery({ L: [{ ...items[0], h: '68cqh' }], R: items.slice(1).map((i) => ({ ...i, h: '33cqh' })) })
    : gallery({ grid: true, imgH: '39cqh', L: items.slice(0, half), R: items.slice(half) }));
});

add('about', 'about', { aboutL: true }, { aboutR: true });
