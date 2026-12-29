export interface WorkflowStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  artifact: string;
  area: 'Planning' | 'Execution' | 'Verification' | 'Delivery';
}

export interface CapabilityItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  highlights: string[];
  featured?: boolean;
}

export type WorkspaceTabId = 'agent' | 'terminal' | 'files' | 'preview' | 'research';

export interface WorkspaceFile {
  id: string;
  name: string;
  path: string;
  language: string;
  content: string;
  summary: string;
}

export interface TerminalEntry {
  command: string;
  output: string[];
  note: string;
}

export interface ResearchItem {
  id: string;
  topic: string;
  category: string;
  finding: string;
  decision: string;
}

export interface TimelineStage {
  number: string;
  label: string;
  title: string;
  description: string;
  output: string;
}

export type BuildCategory = 'All' | 'Software' | 'Data & Systems' | 'Documents & Assets';

export interface BuildExample {
  id: string;
  title: string;
  category: Exclude<BuildCategory, 'All'>;
  description: string;
  deliverable: string;
  visualType:
    | 'website'
    | 'saas'
    | 'dashboard'
    | 'devtools'
    | 'api'
    | 'desktop'
    | 'mobile'
    | 'research'
    | 'slides'
    | 'analytics';
}

export interface ComparisonRow {
  area: string;
  traditional: string;
  neuro: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Understand user instructions',
    summary: 'Parses product goals, edge cases, and constraints from plain language.',
    detail: 'Transforms an open-ended prompt into explicit functional requirements, user flows, and expected deliverables without requiring rigid templates.',
    artifact: 'requirements.md',
    area: 'Planning',
  },
  {
    number: '02',
    title: 'Research requirements',
    summary: 'Reviews framework documentation, APIs, libraries, and design patterns.',
    detail: 'Consults current technical specifications to choose compatible dependencies and verify integration requirements before writing project files.',
    artifact: 'research-notes.md',
    area: 'Planning',
  },
  {
    number: '03',
    title: 'Create an implementation plan',
    summary: 'Structures architecture, milestones, data models, and file layout.',
    detail: 'Maps every component, service endpoint, and verification step into an ordered execution plan so progress remains transparent and reviewable.',
    artifact: 'implementation-plan.md',
    area: 'Planning',
  },
  {
    number: '04',
    title: 'Operate its Linux virtual machine',
    summary: 'Works inside an isolated Linux environment equipped with real dev tools.',
    detail: 'Navigates directories, inspects runtime environments, configures ports, and manages processes safely inside a dedicated project sandbox.',
    artifact: '/workspace/project',
    area: 'Execution',
  },
  {
    number: '05',
    title: 'Write and manage project files',
    summary: 'Creates, edits, refactors, and organizes full multi-file codebases.',
    detail: 'Generates clean modules across frontend, backend, configuration, scripts, and assets while keeping imports and types consistent across the tree.',
    artifact: 'src/ · server/ · docs/',
    area: 'Execution',
  },
  {
    number: '06',
    title: 'Execute terminal commands',
    summary: 'Installs packages, runs generators, compiles assets, and inspects output.',
    detail: 'Runs real shell commands and reacts directly to stdout, stderr, and exit codes rather than guessing whether a command would succeed.',
    artifact: 'shell execution log',
    area: 'Execution',
  },
  {
    number: '07',
    title: 'Build applications',
    summary: 'Assembles complete web apps, APIs, scripts, and document deliverables.',
    detail: 'Compiles production bundles, starts local preview servers, renders visual layouts, and builds PDF, slide, or spreadsheet artifacts.',
    artifact: 'dist/ production bundle',
    area: 'Execution',
  },
  {
    number: '08',
    title: 'Test and debug',
    summary: 'Executes checks, reads error traces, fixes root causes, and re-runs.',
    detail: 'Treats compiler errors, runtime exceptions, and broken layouts as feedback loops—resolving defects directly until the build passes cleanly.',
    artifact: 'verification report',
    area: 'Verification',
  },
  {
    number: '09',
    title: 'Deliver completed projects',
    summary: 'Hands over a running preview and organized downloadable project files.',
    detail: 'Packages source code, compiled outputs, documentation, and supporting assets so you can review, run, deploy, or extend the outcome immediately.',
    artifact: 'project-bundle.zip',
    area: 'Delivery',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Autonomous Development',
    summary: 'Understand complex instructions and independently execute development workflows.',
    detail: 'Breaks ambitious product requests into sequenced engineering tasks, maintains context across files, and moves from specification to working implementation with minimal back-and-forth.',
    highlights: ['End-to-end task decomposition', 'Context-aware multi-file editing', 'Iterative self-correction'],
    featured: true,
  },
  {
    number: '02',
    title: 'Virtual Machine Control',
    summary: 'Use an isolated Linux environment to execute commands, manage files, install dependencies, and build applications.',
    detail: 'Every session operates inside a dedicated sandboxed workspace with real shell access, filesystem persistence during the project lifecycle, and clean dependency resolution.',
    highlights: ['Isolated Linux execution', 'Package and toolchain control', 'Live preview server hosting'],
  },
  {
    number: '03',
    title: 'Full-Stack Engineering',
    summary: 'Build frontend applications, backend services, APIs, databases, and complete software systems.',
    detail: 'Coordinates responsive interfaces, RESTful services, structured schemas, validation rules, and environment templates as a single coherent codebase.',
    highlights: ['Frontend and backend architecture', 'API and database modeling', 'Production build configuration'],
  },
  {
    number: '04',
    title: 'Intelligent Research',
    summary: 'Research online documentation, libraries, frameworks, technologies, and technical requirements.',
    detail: 'Gathers up-to-date references before making architectural choices—producing concise comparisons, compatibility notes, and structured research summaries.',
    highlights: ['Documentation synthesis', 'Library and stack comparison', 'Structured technical briefs'],
  },
  {
    number: '05',
    title: 'Multi-Format Creation',
    summary: 'Create and manage documents, PDFs, PowerPoint presentations, spreadsheets, images, and other project assets.',
    detail: 'Extends beyond source code to generate executive decks, formatted reports, structured workbooks, and cohesive visual assets in the same workflow.',
    highlights: ['PDF reports and decks', 'Structured spreadsheets', 'Integrated project assets'],
    featured: true,
  },
  {
    number: '06',
    title: 'Testing and Debugging',
    summary: 'Execute tests, inspect errors, diagnose problems, and iteratively improve implementations.',
    detail: 'Validates TypeScript types, lint rules, builds, and runtime logs directly inside the VM, tracing root causes and verifying each fix before delivery.',
    highlights: ['Automated check execution', 'Root-cause error diagnosis', 'Clean build verification'],
  },
];

export const HERO_CODE_FILES = [
  {
    id: 'agent-runner',
    name: 'agent.config.ts',
    path: 'workspace/agent.config.ts',
    tab: 'Workflow',
    lines: [
      'import { createWorkspace, executePlan } from "@neuro/runtime";',
      '',
      'export async function buildProduct(instruction: string) {',
      '  const vm = await createWorkspace({ os: "linux", isolated: true });',
      '  const plan = await vm.planFromPrompt(instruction);',
      '',
      '  await executePlan(vm, plan, {',
      '    writeFiles: true,',
      '    runTerminalChecks: true,',
      '    startPreviewServer: true,',
      '  });',
      '',
      '  return vm.packageDeliverables({ includeDocs: true });',
      '}',
    ],
  },
  {
    id: 'server-entry',
    name: 'server.ts',
    path: 'workspace/server.ts',
    tab: 'Triggers',
    lines: [
      'import express from "express";',
      'import { createProjectRouter } from "./routes/projects";',
      '',
      'const app = express();',
      'app.use(express.json());',
      'app.use("/api/projects", createProjectRouter());',
      '',
      'app.get("/health", (_req, res) => {',
      '  res.json({ ok: true, service: "neuro-preview" });',
      '});',
      '',
      'app.listen(3000, "0.0.0.0", () => {',
      '  console.log("Preview ready on http://localhost:3000");',
      '});',
    ],
  },
  {
    id: 'verify-script',
    name: 'verify.sh',
    path: 'workspace/scripts/verify.sh',
    tab: 'Action',
    lines: [
      '#!/usr/bin/env bash',
      'set -euo pipefail',
      '',
      'echo "1. Checking TypeScript types..."',
      'npx tsc --noEmit',
      '',
      'echo "2. Running unit tests..."',
      'npx tsx --test src/**/*.test.ts',
      '',
      'echo "3. Compiling production bundle..."',
      'npm run build',
      '',
      'echo "Verification complete. Ready to deliver."',
    ],
  },
] as const;

export const WORKSPACE_FILES: WorkspaceFile[] = [
  {
    id: 'plan',
    name: 'plan.md',
    path: 'project/plan.md',
    language: 'markdown',
    summary: 'Structured execution plan generated from the initial prompt.',
    content: `# Execution Plan — Client Portal Application

## Objective
Build a responsive project tracking portal with role-aware views,
document uploads, REST API endpoints, and clean CSV exports.

## Milestones
1. Scaffold React + TypeScript frontend and Express API server.
2. Define schema validation and project CRUD routes.
3. Implement dashboard overview, task views, and export dialog.
4. Run type checks, build verification, and preview inspection.
5. Package source code and deployment notes for delivery.`,
  },
  {
    id: 'schema',
    name: 'schema.ts',
    path: 'project/server/schema.ts',
    language: 'typescript',
    summary: 'Validated domain models shared across API and UI.',
    content: `export type ProjectStatus = 'planning' | 'active' | 'review' | 'delivered';

export interface ProjectRecord {
  id: string;
  title: string;
  owner: string;
  status: ProjectStatus;
  updatedAt: string;
  deliverables: string[];
}

export function isValidTitle(input: string): boolean {
  const trimmed = input.trim();
  return trimmed.length >= 3 && trimmed.length <= 120;
}`,
  },
  {
    id: 'app',
    name: 'PortalView.tsx',
    path: 'project/src/PortalView.tsx',
    language: 'tsx',
    summary: 'Interactive React component built inside the workspace.',
    content: `import { useState } from 'react';
import type { ProjectRecord } from '../server/schema';

export function PortalView({ items }: { items: ProjectRecord[] }) {
  const [filter, setFilter] = useState<'all' | 'active' | 'delivered'>('all');

  const visible = items.filter((item) =>
    filter === 'all' ? true : item.status === filter
  );

  return (
    <section className="space-y-6">
      <div className="flex gap-2">
        {(['all', 'active', 'delivered'] as const).map((tab) => (
          <button key={tab} onClick={() => setFilter(tab)}>
            {tab}
          </button>
        ))}
      </div>
      <ul>
        {visible.map((project) => (
          <li key={project.id}>{project.title}</li>
        ))}
      </ul>
    </section>
  );
}`,
  },
  {
    id: 'package',
    name: 'package.json',
    path: 'project/package.json',
    language: 'json',
    summary: 'Managed project manifest and build scripts.',
    content: `{
  "name": "client-portal-demo",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build",
    "lint": "tsc --noEmit",
    "test": "tsx --test src/**/*.test.ts"
  }
}`,
  },
  {
    id: 'deliverable',
    name: 'release-notes.md',
    path: 'project/docs/release-notes.md',
    language: 'markdown',
    summary: 'Exported handoff documentation bundled with the project.',
    content: `# Handoff Summary

- Frontend views: Overview, Active Projects, Deliverable Archive
- Backend routes: GET /api/projects, POST /api/projects, PATCH /api/projects/:id
- Export formats: Source ZIP, Markdown documentation, CSV task report
- Next step: Configure production environment variables in .env`,
  },
];

export const TERMINAL_ENTRIES: TerminalEntry[] = [
  {
    command: 'ls -la /workspace/client-portal',
    output: [
      'drwxr-xr-x  6 neuro neuro  4096 docs/',
      'drwxr-xr-x  4 neuro neuro  4096 server/',
      'drwxr-xr-x  5 neuro neuro  4096 src/',
      '-rw-r--r--  1 neuro neuro   248 package.json',
      '-rw-r--r--  1 neuro neuro   612 plan.md',
    ],
    note: 'Inspected isolated project directory structure.',
  },
  {
    command: 'npm run lint && npx tsx --test src/portal.test.ts',
    output: [
      'tsc --noEmit -> completed with 0 errors',
      'pass validates project title boundaries',
      'pass filters active and delivered deliverables',
      'pass formats CSV export rows safely',
    ],
    note: 'Verified TypeScript types and pure domain logic.',
  },
  {
    command: 'npm run build',
    output: [
      'vite building for production...',
      'dist/index.html                  0.82 kB',
      'dist/assets/index-portal.css    18.40 kB',
      'dist/assets/index-portal.js    142.10 kB',
      'built cleanly — ready for preview & export',
    ],
    note: 'Compiled production bundle inside the Linux VM.',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'r1',
    topic: 'API Routing & Validation Architecture',
    category: 'Backend Design',
    finding: 'Express with explicit TypeScript input validators keeps payload errors predictable and avoids silent schema drift.',
    decision: 'Shared ProjectRecord and validation helpers across client and server.',
  },
  {
    id: 'r2',
    topic: 'Accessible Responsive Layout Structure',
    category: 'Frontend Systems',
    finding: 'CSS Grid with semantic landmarks, keyboard-operable tabs, and balanced spacing scales cleanly from mobile to widescreen.',
    decision: 'Structured three-region workspace shell with aria-selected tab controls.',
  },
  {
    id: 'r3',
    topic: 'Safe Document & CSV Export Format',
    category: 'Deliverables',
    finding: 'RFC-4180 escaping prevents malformed spreadsheet cells when project titles include commas or quotes.',
    decision: 'Implemented dedicated export serializer covered by unit tests.',
  },
];

export const AGENT_CONVERSATION = [
  {
    role: 'user' as const,
    text: 'Build a client portal with active project tracking, a REST API, clean CSV exports, and handoff documentation.',
  },
  {
    role: 'neuro' as const,
    text: 'I will outline the architecture in plan.md, scaffold the shared schema and Express routes inside the Linux VM, build the responsive portal interface, verify types and tests, and package the finished files for export.',
    actions: [
      'Created plan.md with 5 sequenced milestones',
      'Generated server/schema.ts and src/PortalView.tsx',
      'Executed TypeScript check, unit tests, and production build',
      'Prepared release-notes.md and export bundle preview',
    ],
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    number: '01',
    label: 'PROMPT',
    title: 'Describe what you want to create',
    description: 'State the goal, audience, workflows, or deliverables in natural language—no rigid spec sheet required.',
    output: 'Clear product brief',
  },
  {
    number: '02',
    label: 'PLAN',
    title: 'NEURO understands requirements and develops an execution strategy',
    description: 'Researches frameworks and dependencies, maps out the architecture, and breaks the work into verifiable steps.',
    output: 'Structured architecture plan',
  },
  {
    number: '03',
    label: 'EXECUTE',
    title: 'The AI operates its virtual machine and development tools',
    description: 'Creates files, installs packages, runs real terminal commands, builds interfaces, and generates project assets.',
    output: 'Working application files',
  },
  {
    number: '04',
    label: 'VERIFY',
    title: 'The application is tested and errors are addressed',
    description: 'Runs checks, inspects logs and runtime output, diagnoses root causes, and refines the implementation directly.',
    output: 'Validated production build',
  },
  {
    number: '05',
    label: 'DELIVER',
    title: 'Access the finished application and export project files',
    description: 'Preview the outcome, review documentation, and download organized source files and supporting deliverables.',
    output: 'Export-ready project bundle',
  },
];

export const BUILD_EXAMPLES: BuildExample[] = [
  {
    id: 'fullstack-websites',
    title: 'Full-stack websites',
    category: 'Software',
    description: 'Marketing platforms, content portals, and interactive web applications with responsive frontend and backend integration.',
    deliverable: 'Frontend + server bundle',
    visualType: 'website',
  },
  {
    id: 'saas-platforms',
    title: 'SaaS platforms',
    category: 'Software',
    description: 'Multi-view web products featuring workspace navigation, onboarding flows, settings panels, and modular architecture.',
    deliverable: 'Application codebase',
    visualType: 'saas',
  },
  {
    id: 'business-dashboards',
    title: 'Business dashboards',
    category: 'Data & Systems',
    description: 'Operational reporting interfaces, KPI layouts, filterable tables, and visual trend summaries tailored to your metrics.',
    deliverable: 'Interactive analytics UI',
    visualType: 'dashboard',
  },
  {
    id: 'developer-tools',
    title: 'Developer tools',
    category: 'Software',
    description: 'Code formatters, schema inspectors, CLI utilities, documentation hubs, and internal engineering workflows.',
    deliverable: 'CLI / web utility',
    visualType: 'devtools',
  },
  {
    id: 'apis-backend',
    title: 'APIs and backend systems',
    category: 'Data & Systems',
    description: 'Structured REST APIs, request validation pipelines, webhook handlers, background jobs, and database schemas.',
    deliverable: 'Service routes + schema',
    visualType: 'api',
  },
  {
    id: 'desktop-apps',
    title: 'Desktop applications',
    category: 'Software',
    description: 'Cross-platform workspace utilities with keyboard-first navigation, local file handling, and cohesive desktop chrome.',
    deliverable: 'Packaged app workspace',
    visualType: 'desktop',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile applications',
    category: 'Software',
    description: 'Touch-friendly responsive mobile experiences, installable web apps, and structured native project scaffolding.',
    deliverable: 'Mobile-first UI + code',
    visualType: 'mobile',
  },
  {
    id: 'research-reports',
    title: 'Research reports',
    category: 'Documents & Assets',
    description: 'Synthesized technical comparisons, market briefs, literature summaries, and structured executive briefings.',
    deliverable: 'Markdown / PDF brief',
    visualType: 'research',
  },
  {
    id: 'pdf-ppt-docs',
    title: 'PDF and PowerPoint documents',
    category: 'Documents & Assets',
    description: 'Formatted slide decks, product proposals, architecture PDFs, and crisp presentation-ready deliverables.',
    deliverable: 'PDF & PPTX artifacts',
    visualType: 'slides',
  },
  {
    id: 'data-analysis',
    title: 'Data analysis projects',
    category: 'Data & Systems',
    description: 'Cleaned datasets, statistical scripts, reproducible notebooks, visual summaries, and structured spreadsheets.',
    deliverable: 'Scripts + charts + CSV',
    visualType: 'analytics',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    area: 'Workflow starting point',
    traditional: 'Suggests code snippets inside a chat window',
    neuro: 'Plans complete projects with ordered milestones',
  },
  {
    area: 'Execution environment',
    traditional: 'Requires manual copy, paste, and terminal setup',
    neuro: 'Executes real commands inside its Linux virtual machine',
  },
  {
    area: 'File management',
    traditional: 'Explains solutions as isolated text blocks',
    neuro: 'Creates, edits, and organizes actual project files',
  },
  {
    area: 'Tooling control',
    traditional: 'Stops at instructions and pseudo-steps',
    neuro: 'Operates its development environment end to end',
  },
  {
    area: 'Quality assurance',
    traditional: 'Leaves debugging and compilation to the user',
    neuro: 'Tests implementations, inspects errors, and resolves bugs',
  },
  {
    area: 'Final outcome',
    traditional: 'Provides fragments you still have to assemble',
    neuro: 'Delivers completed project artifacts ready to export',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-neuro',
    question: 'What is NEURO Code?',
    answer: 'NEURO Code is an autonomous AI software engineering platform developed by HS AI Solutions. Instead of only returning code snippets in a chat window, it understands your goal, researches technical requirements, operates an isolated Linux virtual machine, builds and tests real software, and delivers completed project artifacts.',
  },
  {
    id: 'how-autonomous-works',
    question: 'How does autonomous development work?',
    answer: 'You start by describing what you want in natural language. NEURO Code translates the instruction into a structured implementation plan, writes and coordinates multi-file codebases, installs required dependencies, runs shell commands, executes checks, fixes issues surfaced by logs, and presents the finished deliverable.',
  },
  {
    id: 'uses-vm',
    question: 'Does NEURO Code use a virtual machine?',
    answer: 'Yes. NEURO Code operates inside a dedicated, isolated Linux virtual machine equipped with a filesystem, shell terminal, package managers, and preview servers so it can execute real workflows safely outside your local machine.',
  },
  {
    id: 'complete-websites',
    question: 'Can it build complete websites?',
    answer: 'Yes. NEURO Code can design, architect, build, and test full-stack websites, SaaS interfaces, dashboards, documentation portals, and responsive landing pages—complete with modular frontend components, backend routes, and production builds.',
  },
  {
    id: 'documents-presentations',
    question: 'Can it generate documents and presentations?',
    answer: 'Yes. Beyond software repositories, NEURO Code supports multi-format creation including structured research reports, formatted PDF documents, PowerPoint presentations, spreadsheets, and supporting visual project assets.',
  },
  {
    id: 'export-files',
    question: 'Can I export project files?',
    answer: 'Yes. Completed work is organized inside the project workspace so you can review files, read generated documentation, and export your project artifacts for deployment, version control, or further local engineering.',
  },
  {
    id: 'execute-terminal',
    question: 'Can it execute terminal commands?',
    answer: 'Yes. Within its isolated Linux workspace, NEURO Code runs real terminal commands to install packages, scaffold projects, run type checks and automated tests, compile production bundles, and inspect runtime output.',
  },
  {
    id: 'external-models',
    question: 'Does it support external AI models?',
    answer: 'NEURO Code is designed to integrate across modern AI model ecosystems within HS AI Solutions’ architecture. Specific model availability and workspace provider options depend on your configured NEURO Code deployment—refer to the official Documentation link for current environment details.',
  },
  {
    id: 'environment-isolated',
    question: 'Is my project environment isolated?',
    answer: 'Yes. Each NEURO Code workspace runs in an isolated Linux environment scoped to that project, keeping commands, dependencies, and generated files separated from your local computer and other independent projects.',
  },
];
