/**
 * ALL on-screen text and timings live in this file.
 * Edit text, tools, prompts, narration or seconds here; layout code reads from it.
 * After editing, run `npm run text` to refresh narration.txt and captions.srt.
 */

export const VIDEO = {
  title: 'How Claude helps at every stage of product management',
  product: 'The Veedu',
  productLine: 'Kerala homestay discovery',
  fps: 30,
  width: 1920,
  height: 1080,
  /** Frames used for the fade between scenes (inside each scene's own length). */
  fadeFrames: 12,
};

/** When things appear inside every stage scene, in seconds from the scene start. */
export const STAGE_TIMING = {
  tools: 1.0, // tool pills start popping in
  prompt: 3.0, // prompt box appears and typing starts
  typingEnd: 7.0, // prompt fully typed
  output: 7.5, // output card starts building
  outputRowGap: 0.45, // delay between output rows
};

/** Caption window inside each scene (seconds trimmed from start and end). */
export const CAPTION_PAD = { start: 0.4, end: 0.4 };

// ---------- mock outputs (shown only when no screenshot exists) ----------
// Rule: no invented statistics, user quotes or results. Use [placeholders].
export type Mock =
  | { kind: 'list'; title: string; rows: { text: string; tag: string; tagTone: 'source' | 'guess' }[] }
  | { kind: 'clusters'; title: string; clusters: { name: string; quotes: string[]; note: string }[] }
  | { kind: 'grid'; title: string; columns: string[]; rows: { label: string; cells: string[] }[]; footer: string }
  | { kind: 'rice'; title: string; header: string[]; rows: string[]; lanes: { name: string; items: string[] }[] }
  | { kind: 'outline'; title: string; sections: { heading: string; hint: string }[] }
  | { kind: 'wireframes'; title: string; options: { name: string; caption: string; badgeOn: 'card' | 'profile' }[] }
  | { kind: 'checklist'; title: string; steps: string[]; button: string; note: string }
  | { kind: 'calendar'; title: string; weeks: { week: string; focus: string; channel: string }[]; metric: string }
  | { kind: 'metrics'; title: string; northStar: { label: string; value: string }; inputs: { label: string; value: string }[]; loop: string };

export type Stage = {
  n: number; // 1..9, also the screenshot number: public/shots/stage-N.png
  name: string;
  seconds: number;
  tools: string[];
  command: string; // command, plugin or skill shown as text
  commandKind: 'Command' | 'Plugin' | 'Skill';
  prompt: string;
  narration: string;
  mock: Mock;
};

export const HOOK = {
  seconds: 12,
  timing: { title: 0.3, product: 2.0, stages: 4.5, stageGap: 0.45 },
  narration: 'One product, nine stages. Here is where Claude can help at each one.',
};

export const BUILDING_BLOCKS = {
  seconds: 20,
  heading: 'Three things to know',
  narration:
    'Three things to know. Connectors bring in your data. Skills teach Claude your method. Plugins package both.',
  cards: [
    // `at` = second the card appears (matched to the narration)
    { name: 'Connectors', line: 'Bring in your data', example: 'e.g. Slack, Notion, Linear', at: 4.6 },
    { name: 'Skills', line: 'Teach Claude your method', example: 'e.g. your PRD template', at: 9.9 },
    { name: 'Plugins', line: 'Package both', example: 'Ready to install', at: 15.5 },
  ],
};

export const STAGES: Stage[] = [
  {
    n: 1,
    name: 'Discover',
    seconds: 15,
    tools: ['Research', 'Intercom', 'Slack'],
    command: '/brainstorm',
    commandKind: 'Command',
    prompt: 'List the biggest problems travellers report when booking Kerala homestays, with sources.',
    narration: 'Start with the problem. Ask for pains with sources, and mark what is still a guess.',
    mock: {
      kind: 'list',
      title: 'Traveller pains (draft)',
      rows: [
        { text: 'Photos may not match the real home', tag: 'Source: [link]', tagTone: 'source' },
        { text: 'Hard to tell if a host is genuine', tag: 'Source: [link]', tagTone: 'source' },
        { text: 'Monsoon availability is unclear', tag: 'Guess · needs checking', tagTone: 'guess' },
        { text: 'Getting there from the nearest station', tag: 'Guess · needs checking', tagTone: 'guess' },
      ],
    },
  },
  {
    n: 2,
    name: 'User research',
    seconds: 15,
    tools: ['Dovetail', 'Fireflies'],
    command: '/synthesize-research',
    commandKind: 'Command',
    prompt: 'Group the pains in these interview transcripts, with quotes.',
    narration: 'Interview real people. Claude drafts the questions and groups what you heard.',
    mock: {
      kind: 'clusters',
      title: 'Themes from your interviews',
      clusters: [
        { name: 'Trust in the host', quotes: ['“[quote from transcript]”', '“[quote from transcript]”'], note: 'Seen in: [n] of [n] interviews' },
        { name: 'Listing accuracy', quotes: ['“[quote from transcript]”'], note: 'Seen in: [n] of [n] interviews' },
        { name: 'Getting there', quotes: ['“[quote from transcript]”'], note: 'Seen in: [n] of [n] interviews' },
      ],
    },
  },
  {
    n: 3,
    name: 'Strategy',
    seconds: 15,
    tools: ['Similarweb', 'Notion'],
    command: '/competitive-brief',
    commandKind: 'Command',
    prompt: 'Compare five homestay discovery sites. Where is the gap?',
    narration: 'Study the market and find where you can be different.',
    mock: {
      kind: 'grid',
      title: 'Competitor comparison',
      columns: ['Site A', 'Site B', 'Site C', 'Site D', 'Site E'],
      rows: [
        { label: 'Verified hosts', cells: ['?', '?', '?', '?', '?'] },
        { label: 'Local-language reviews', cells: ['?', '?', '?', '?', '?'] },
        { label: 'Monsoon guidance', cells: ['?', '?', '?', '?', '?'] },
      ],
      footer: 'Possible gap: [to confirm with research]',
    },
  },
  {
    n: 4,
    name: 'Prioritise',
    seconds: 15,
    tools: ['Productboard', 'Linear'],
    command: '/roadmap-update',
    commandKind: 'Command',
    prompt: 'Score these features with RICE and draft a Now, Next, Later roadmap.',
    narration: 'Score the ideas, check the assumptions, then commit to an order.',
    mock: {
      kind: 'rice',
      title: 'RICE scoring (your inputs)',
      header: ['Feature', 'Reach', 'Impact', 'Confidence', 'Effort'],
      rows: ['Verified-host badges', 'Photo check', 'Monsoon calendar'],
      lanes: [
        { name: 'Now', items: ['Verified-host badges'] },
        { name: 'Next', items: ['Photo check'] },
        { name: 'Later', items: ['Monsoon calendar'] },
      ],
    },
  },
  {
    n: 5,
    name: 'Define',
    seconds: 15,
    tools: ['Notion'],
    command: '/write-spec',
    commandKind: 'Command',
    prompt: 'Write a PRD for verified-host badges.',
    narration: 'Turn the top idea into a spec, then challenge it before anyone builds.',
    mock: {
      kind: 'outline',
      title: 'PRD: Verified-host badges',
      sections: [
        { heading: 'Problem', hint: 'Why travellers need to trust hosts' },
        { heading: 'Users', hint: 'Travellers and hosts' },
        { heading: 'Scope', hint: 'In and out for version one' },
        { heading: 'Success metric', hint: '[define]' },
        { heading: 'Risks and open questions', hint: 'What could go wrong?' },
      ],
    },
  },
  {
    n: 6,
    name: 'Design',
    seconds: 15,
    tools: ['Figma', 'Claude Design', 'Lovable'],
    command: 'Your own critique skill',
    commandKind: 'Skill',
    prompt: 'Turn the PRD into mobile screens. Give me two options.',
    narration: 'See it before you build it, and test it with users.',
    mock: {
      kind: 'wireframes',
      title: 'Two options to test',
      options: [
        { name: 'Option A', caption: 'Badge on the listing card', badgeOn: 'card' },
        { name: 'Option B', caption: 'Badge on the host profile', badgeOn: 'profile' },
      ],
    },
  },
  {
    n: 7,
    name: 'Build and test',
    seconds: 15,
    tools: ['Claude Code', 'Jira', 'Supabase'],
    command: '/sprint-planning',
    commandKind: 'Command',
    prompt: 'Read the PRD, propose a plan and wait for my approval.',
    narration: 'Claude Code plans, builds and tests. You approve the plan.',
    mock: {
      kind: 'checklist',
      title: 'Proposed plan',
      steps: ['Add verification status to hosts', 'Show the badge on listing cards', 'Build the host verification flow', 'Write tests for the badge rules'],
      button: 'Awaiting your approval',
      note: 'Nothing is built until you approve.',
    },
  },
  {
    n: 8,
    name: 'Launch',
    seconds: 15,
    tools: ['Canva', 'HubSpot', 'Gmail'],
    command: 'Marketing plugin',
    commandKind: 'Plugin',
    prompt: 'Plan a four-week launch in Kochi with one success metric.',
    narration: 'Plan the audience, channels and calendar around one clear goal.',
    mock: {
      kind: 'calendar',
      title: 'Kochi launch: four weeks',
      weeks: [
        { week: 'Week 1', focus: 'Invite and verify hosts', channel: 'Email' },
        { week: 'Week 2', focus: 'Create launch visuals', channel: 'Design' },
        { week: 'Week 3', focus: 'Reach travellers', channel: 'Email + social' },
        { week: 'Week 4', focus: 'Review and adjust', channel: 'Team' },
      ],
      metric: 'One success metric: [define before launch]',
    },
  },
  {
    n: 9,
    name: 'Measure',
    seconds: 15,
    tools: ['Amplitude', 'Pendo'],
    command: '/metrics-review',
    commandKind: 'Command',
    prompt: 'Define a North Star metric and three input metrics.',
    narration: 'Measure what matters, and feed it back into discovery.',
    mock: {
      kind: 'metrics',
      title: 'Metric tree',
      northStar: { label: 'North Star', value: '[e.g. stays booked with verified hosts]' },
      inputs: [
        { label: 'Input 1', value: '[e.g. hosts verified]' },
        { label: 'Input 2', value: '[e.g. searches that lead to a request]' },
        { label: 'Input 3', value: '[e.g. travellers who book again]' },
      ],
      loop: 'Feeds back into Discover',
    },
  },
];

export const CLOSE = {
  seconds: 18,
  narration: 'Start with one stage and one tool. Check the facts, and keep the decisions yours.',
  plugin: {
    name: 'Product Management plugin',
    line: 'Skills and connectors for every stage',
  },
  /** Typed into the chat box to open the skill menu. */
  slash: '/',
  menu: ['/brainstorm', '/synthesize-research', '/competitive-brief', '/roadmap-update', '/write-spec', '/sprint-planning', '/metrics-review'],
  picked: '/write-spec',
  finalLines: ['Start with one stage and one tool.', 'Check the facts.', 'Keep the decisions yours.'],
  // second-by-second beats inside the Close scene
  timing: { plugin: 0.5, slash: 5.5, menu: 6.3, pick: 9.5, final: 12.0 },
};

// ---------- derived timeline (no need to edit) ----------
export type SceneDef =
  | { kind: 'hook'; key: string; seconds: number; narration: string }
  | { kind: 'blocks'; key: string; seconds: number; narration: string }
  | { kind: 'stage'; key: string; seconds: number; narration: string; stage: Stage }
  | { kind: 'close'; key: string; seconds: number; narration: string };

export const SCENES: SceneDef[] = [
  { kind: 'hook', key: 'hook', seconds: HOOK.seconds, narration: HOOK.narration },
  { kind: 'blocks', key: 'blocks', seconds: BUILDING_BLOCKS.seconds, narration: BUILDING_BLOCKS.narration },
  ...STAGES.map((s) => ({ kind: 'stage' as const, key: `stage-${s.n}`, seconds: s.seconds, narration: s.narration, stage: s })),
  { kind: 'close', key: 'close', seconds: CLOSE.seconds, narration: CLOSE.narration },
];

export const sceneStarts = (): number[] => {
  const out: number[] = [];
  let t = 0;
  for (const s of SCENES) {
    out.push(t);
    t += s.seconds;
  }
  return out;
};

export const TOTAL_SECONDS = SCENES.reduce((a, s) => a + s.seconds, 0);
