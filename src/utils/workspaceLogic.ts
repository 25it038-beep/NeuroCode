import type { BuildCategory, BuildExample, WorkspaceFile, WorkspaceTabId } from '../data/content';

export const WORKSPACE_TABS: { id: WorkspaceTabId; label: string }[] = [
  { id: 'agent', label: 'Agent' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'files', label: 'Files' },
  { id: 'preview', label: 'Preview' },
  { id: 'research', label: 'Research' },
];

export const BUILD_CATEGORIES: BuildCategory[] = [
  'All',
  'Software',
  'Data & Systems',
  'Documents & Assets',
];

export function filterBuildExamples(
  examples: BuildExample[],
  category: BuildCategory
): BuildExample[] {
  if (category === 'All') {
    return examples;
  }
  return examples.filter((item) => item.category === category);
}

export function findWorkspaceFile(
  files: WorkspaceFile[],
  fileId: string
): WorkspaceFile | undefined {
  return files.find((file) => file.id === fileId) ?? files[0];
}

export function toggleFaqItem(currentId: string | null, clickedId: string): string | null {
  return currentId === clickedId ? null : clickedId;
}

export function nextWorkflowIndex(current: number, total: number, delta: number): number {
  if (total <= 0) {
    return 0;
  }
  return (current + delta + total) % total;
}

export function formatExportManifest(files: WorkspaceFile[]): string {
  const lines = [
    '# NEURO Code Demo Artifact Manifest',
    `Files included: ${files.length}`,
    '',
    ...files.map((file, idx) => `${String(idx + 1).padStart(2, '0')}. ${file.path} — ${file.summary}`),
  ];
  return lines.join('\n');
}

export function resolveConfiguredUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/')) {
    return trimmed;
  }
  return null;
}
