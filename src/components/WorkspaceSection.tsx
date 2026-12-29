import { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  Globe,
  Search,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AGENT_CONVERSATION,
  RESEARCH_ITEMS,
  TERMINAL_ENTRIES,
  WORKSPACE_FILES,
  type WorkspaceTabId,
} from '../data/content';
import {
  WORKSPACE_TABS,
  findWorkspaceFile,
  formatExportManifest,
} from '../utils/workspaceLogic';

const TAB_ICONS: Record<WorkspaceTabId, typeof Bot> = {
  agent: Bot,
  terminal: Terminal,
  files: FolderOpen,
  preview: Globe,
  research: Search,
};

const TIMELINE_TASKS = [
  { id: 't1', label: 'Parse instruction & author plan.md', phase: 'Done' },
  { id: 't2', label: 'Scaffold schema.ts & PortalView.tsx', phase: 'Done' },
  { id: 't3', label: 'Run type check & unit test suite', phase: 'Done' },
  { id: 't4', label: 'Compile production bundle & preview', phase: 'Ready' },
];

export function WorkspaceSection() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>('agent');
  const [selectedFileId, setSelectedFileId] = useState<string>('app');
  const [selectedTerminalIdx, setSelectedTerminalIdx] = useState<number>(2);
  const [previewFilter, setPreviewFilter] = useState<'all' | 'active' | 'delivered'>('all');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const selectedFile = findWorkspaceFile(WORKSPACE_FILES, selectedFileId) ?? WORKSPACE_FILES[0];

  const previewRows = [
    { name: 'Customer Onboarding Portal', owner: 'Product Team', state: 'active' as const },
    { name: 'Quarterly Financial Deck (PDF)', owner: 'Strategy Ops', state: 'delivered' as const },
    { name: 'Inventory REST Service', owner: 'Platform Eng', state: 'active' as const },
  ].filter((row) => (previewFilter === 'all' ? true : row.state === previewFilter));

  const handleDownloadManifest = () => {
    const content = formatExportManifest(WORKSPACE_FILES);
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'neuro-code-demo-manifest.md';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setExportNotice('Demo manifest downloaded (neuro-code-demo-manifest.md).');
    window.setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <section id="workspace" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#D6B46A]">
              THE NEURO WORKSPACE
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F5F4F0]">
              Not Just a Chat. A Complete Working Environment.
            </h2>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#9E9B93] max-w-[380px]">
            Interactive product demonstration using representative sample project files. Launch the
            connected NEURO Code platform to execute live workloads.
          </p>
        </div>

        {/* Full IDE Showcase Container */}
        <div className="mt-12 rounded-2xl border border-[#D6B46A]/22 bg-[#08080A] overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.75)]">
          <div aria-hidden="true" className="h-[1px] w-full hero-frame-edge-glow opacity-75" />

          {/* Workspace Top Bar with functional tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0C0C0F] px-4 sm:px-5 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-[12px] text-[#D6B46A] whitespace-nowrap shrink-0">
                client-portal
              </span>
              <span aria-hidden="true" className="text-[#4F4C46]">
                ·
              </span>
              <span className="text-[12.5px] text-[#9E9B93] truncate">
                Interactive demo — not connected to a live VM
              </span>
            </div>

            <div
              role="tablist"
              aria-label="NEURO Workspace views"
              className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0"
            >
              {WORKSPACE_TABS.map((tab) => {
                const Icon = TAB_ICONS[tab.id];
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`ws-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`ws-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] ${
                      isActive
                        ? 'bg-[#D6B46A]/15 text-[#F3E0B0] border border-[#D6B46A]/35'
                        : 'text-[#9A968D] border border-transparent hover:text-[#F5F4F0] hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 3-Column IDE Body */}
          <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr_270px] min-h-[480px]">
            {/* Left Sidebar: File Explorer */}
            <aside
              aria-label="Demo project files"
              className="border-b lg:border-b-0 lg:border-r border-white/[0.07] bg-[#0A0A0D] p-4"
            >
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.1em] text-[#7D7970] px-2">
                <span>FILES</span>
                <span className="font-mono tabular-nums">{WORKSPACE_FILES.length}</span>
              </div>
              <div className="mt-3 flex lg:flex-col gap-1 overflow-x-auto">
                {WORKSPACE_FILES.map((file) => {
                  const isCurrent = file.id === selectedFile.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => {
                        setSelectedFileId(file.id);
                        setActiveTab('files');
                      }}
                      className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-left font-mono text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] ${
                        isCurrent && activeTab === 'files'
                          ? 'bg-[#D6B46A]/14 text-[#F3E0B0]'
                          : 'text-[#96928A] hover:bg-white/[0.04] hover:text-[#EAE7DF]'
                      }`}
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      <span>{file.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Project Export Interface */}
              <div className="mt-6 hidden lg:block border-t border-white/[0.07] pt-5">
                <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D7970]">
                  PROJECT EXPORT
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#959189]">
                  Download the sample workspace file manifest as Markdown.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadManifest}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D6B46A]/35 bg-[#D6B46A]/10 px-3 py-2 text-[12.5px] font-medium text-[#F3E0B0] hover:bg-[#D6B46A]/18 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export Manifest</span>
                </button>
                {exportNotice && (
                  <p role="status" className="mt-2.5 text-[11.5px] text-[#DFC27F] leading-snug">
                    {exportNotice}
                  </p>
                )}
              </div>
            </aside>

            {/* Center Panel: Dynamic Content by Tab */}
            <div className="bg-[#070709] p-5 sm:p-6 overflow-x-auto">
              <AnimatePresence mode="wait">
                {activeTab === 'agent' && (
                  <motion.div
                    key="agent"
                    id="ws-panel-agent"
                    role="tabpanel"
                    aria-labelledby="ws-tab-agent"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-white/[0.06] pb-3">
                      <p className="text-[12px] text-[#D6B46A] font-medium">Agent Transcript</p>
                      <p className="text-[13px] text-[#8E8A81] mt-0.5">
                        Example autonomous session turning a single request into verified code and docs.
                      </p>
                    </div>

                    {AGENT_CONVERSATION.map((entry, idx) => (
                      <div key={idx} className="space-y-2.5">
                        <p className="font-mono text-[11.5px] tracking-[0.06em] text-[#8E8A81]">
                          {entry.role === 'user' ? 'INSTRUCTION' : 'NEURO CODE'}
                        </p>
                        <div
                          className={`rounded-xl border p-4 sm:p-5 text-[14.5px] leading-[1.68] ${
                            entry.role === 'user'
                              ? 'border-white/[0.08] bg-[#0F0F12] text-[#F5F4F0]'
                              : 'border-[#D6B46A]/22 bg-[#100F0B] text-[#DDD9CF]'
                          }`}
                        >
                          <p>{entry.text}</p>
                          {'actions' in entry && entry.actions && (
                            <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-3.5 text-[13.5px] text-[#C8C3B8]">
                              {entry.actions.map((action) => (
                                <li key={action} className="flex items-start gap-2.5">
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 mt-0.5 text-[#D6B46A]"
                                    aria-hidden="true"
                                  />
                                  <span>{action}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'terminal' && (
                  <motion.div
                    key="terminal"
                    id="ws-panel-terminal"
                    role="tabpanel"
                    aria-labelledby="ws-tab-terminal"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <div>
                        <p className="text-[12px] text-[#D6B46A] font-medium">Linux Terminal Output</p>
                        <p className="text-[13px] text-[#8E8A81] mt-0.5">
                          Select a recorded sample command to inspect its output.
                        </p>
                      </div>
                      <span className="font-mono text-[11.5px] text-[#7D7970]">
                        neuro@vm:/workspace/client-portal
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {TERMINAL_ENTRIES.map((item, idx) => (
                        <button
                          key={item.command}
                          type="button"
                          onClick={() => setSelectedTerminalIdx(idx)}
                          className={`rounded-md px-3 py-1.5 font-mono text-[12px] border transition-colors cursor-pointer ${
                            selectedTerminalIdx === idx
                              ? 'border-[#D6B46A]/45 bg-[#D6B46A]/12 text-[#F3E0B0]'
                              : 'border-white/[0.08] bg-[#0E0E11] text-[#9E9B93] hover:text-[#F5F4F0]'
                          }`}
                        >
                          Step 0{idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#050506] p-5 font-mono text-[13px] leading-[1.8]">
                      <p className="text-[#F3E0B0]">
                        <span className="text-[#D6B46A]">$</span> {TERMINAL_ENTRIES[selectedTerminalIdx].command}
                      </p>
                      <div className="mt-3 space-y-1 text-[#C5C2B8]">
                        {TERMINAL_ENTRIES[selectedTerminalIdx].output.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      <p className="mt-4 border-t border-white/[0.06] pt-3 font-sans text-[13px] text-[#9E9B93]">
                        {TERMINAL_ENTRIES[selectedTerminalIdx].note}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'files' && (
                  <motion.div
                    key="files"
                    id="ws-panel-files"
                    role="tabpanel"
                    aria-labelledby="ws-tab-files"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <span className="font-mono text-[13px] text-[#F3E0B0]">
                        {selectedFile.path}
                      </span>
                      <span className="text-[12px] text-[#8E8A81]">{selectedFile.language}</span>
                    </div>
                    <p className="text-[13px] text-[#9E9B93]">{selectedFile.summary}</p>
                    <pre className="neuro-scroll overflow-x-auto rounded-xl border border-white/[0.07] bg-[#050506] p-5 font-mono text-[12.5px] leading-[1.78] text-[#E2DFD6]">
                      <code>{selectedFile.content}</code>
                    </pre>
                  </motion.div>
                )}

                {activeTab === 'preview' && (
                  <motion.div
                    key="preview"
                    id="ws-panel-preview"
                    role="tabpanel"
                    aria-labelledby="ws-tab-preview"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <span className="text-[12px] text-[#D6B46A] font-medium">
                        Live Browser Preview (Sample Render)
                      </span>
                      <span className="font-mono text-[11.5px] text-[#8A867C]">
                        http://localhost:3000/portal
                      </span>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                        <h3 className="font-display text-[19px] font-semibold text-[#F5F4F0]">
                          Client Deliverables Portal
                        </h3>
                        <div className="flex items-center gap-1 rounded-lg bg-[#050506] p-1 border border-white/[0.07]">
                          {(['all', 'active', 'delivered'] as const).map((filterVal) => (
                            <button
                              key={filterVal}
                              type="button"
                              onClick={() => setPreviewFilter(filterVal)}
                              className={`px-3 py-1 text-[12px] rounded-md capitalize transition-colors cursor-pointer ${
                                previewFilter === filterVal
                                  ? 'bg-[#D6B46A] text-[#0A0804] font-semibold'
                                  : 'text-[#9E9B93] hover:text-[#F5F4F0]'
                              }`}
                            >
                              {filterVal}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 divide-y divide-white/[0.06]">
                        {previewRows.map((row) => (
                          <div
                            key={row.name}
                            className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-[14px]"
                          >
                            <div>
                              <p className="font-medium text-[#F0EDE6]">{row.name}</p>
                              <p className="text-[12.5px] text-[#8A867C]">{row.owner}</p>
                            </div>
                            <span
                              className={`font-mono text-[12px] capitalize ${
                                row.state === 'delivered' ? 'text-[#ECD49D]' : 'text-[#A8A59D]'
                              }`}
                            >
                              {row.state}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'research' && (
                  <motion.div
                    key="research"
                    id="ws-panel-research"
                    role="tabpanel"
                    aria-labelledby="ws-tab-research"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div className="border-b border-white/[0.06] pb-3">
                      <p className="text-[12px] text-[#D6B46A] font-medium">Research Notes</p>
                      <p className="text-[13px] text-[#8E8A81] mt-0.5">
                        Technical decisions synthesized prior to writing application code.
                      </p>
                    </div>
                    <div className="space-y-3">
                      {RESEARCH_ITEMS.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-4 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-[15.5px] font-medium text-[#F5F4F0]">
                              {item.topic}
                            </h3>
                            <span className="text-[12px] text-[#D6B46A]">{item.category}</span>
                          </div>
                          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#A8A59D]">
                            {item.finding}
                          </p>
                          <p className="mt-2.5 text-[12.5px] text-[#DFC27F]">
                            Decision: {item.decision}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Sidebar: Task Execution Timeline */}
            <aside
              aria-label="Execution timeline"
              className="border-t lg:border-t-0 lg:border-l border-white/[0.07] bg-[#0A0A0D] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.1em] text-[#7D7970]">
                  TASK TIMELINE
                </p>
                <ol className="mt-4 space-y-4">
                  {TIMELINE_TASKS.map((task, idx) => (
                    <li key={task.id} className="relative pl-6">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-[#D6B46A] bg-[#D6B46A]/20"
                      />
                      {idx < TIMELINE_TASKS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[4.5px] top-4 h-8 w-px bg-[#D6B46A]/20"
                        />
                      )}
                      <p className="text-[13px] leading-snug text-[#EAE7DF]">{task.label}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#9E9B93]">{task.phase}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 border-t border-white/[0.07] pt-4">
                <p className="text-[11.5px] text-[#8A867C] leading-relaxed">
                  Shown above is an illustrative interface demo. Actual builds execute inside your
                  connected NEURO Code Linux sandbox.
                </p>
                <button
                  type="button"
                  onClick={handleDownloadManifest}
                  className="lg:hidden mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D6B46A]/35 bg-[#D6B46A]/10 px-3 py-2 text-[12.5px] font-medium text-[#F3E0B0] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export Demo Manifest</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
