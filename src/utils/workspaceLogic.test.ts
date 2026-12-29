import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterBuildExamples,
  findWorkspaceFile,
  formatExportManifest,
  nextWorkflowIndex,
  resolveConfiguredUrl,
  toggleFaqItem,
} from './workspaceLogic';
import { BUILD_EXAMPLES, WORKSPACE_FILES } from '../data/content';

test('filterBuildExamples returns all items when category is All', () => {
  const result = filterBuildExamples(BUILD_EXAMPLES, 'All');
  assert.equal(result.length, 10);
});

test('filterBuildExamples narrows items accurately by category', () => {
  const docs = filterBuildExamples(BUILD_EXAMPLES, 'Documents & Assets');
  assert.equal(docs.length, 2);
  assert.ok(docs.every((item) => item.category === 'Documents & Assets'));

  const systems = filterBuildExamples(BUILD_EXAMPLES, 'Data & Systems');
  assert.equal(systems.length, 3);
  assert.ok(systems.every((item) => item.category === 'Data & Systems'));
});

test('findWorkspaceFile resolves matching file or falls back safely', () => {
  assert.equal(findWorkspaceFile(WORKSPACE_FILES, 'schema')?.name, 'schema.ts');
  assert.equal(findWorkspaceFile(WORKSPACE_FILES, 'missing')?.name, 'plan.md');
});

test('toggleFaqItem opens closed item and collapses active item', () => {
  assert.equal(toggleFaqItem(null, 'what-is-neuro'), 'what-is-neuro');
  assert.equal(toggleFaqItem('what-is-neuro', 'what-is-neuro'), null);
  assert.equal(toggleFaqItem('what-is-neuro', 'uses-vm'), 'uses-vm');
});

test('nextWorkflowIndex wraps forward and backward safely', () => {
  assert.equal(nextWorkflowIndex(0, 9, -1), 8);
  assert.equal(nextWorkflowIndex(8, 9, 1), 0);
  assert.equal(nextWorkflowIndex(2, 9, 1), 3);
  assert.equal(nextWorkflowIndex(0, 0, 1), 0);
});

test('formatExportManifest produces ordered summary lines', () => {
  const manifest = formatExportManifest(WORKSPACE_FILES.slice(0, 2));
  assert.match(manifest, /Files included: 2/);
  assert.match(manifest, /01\. project\/plan\.md/);
  assert.match(manifest, /02\. project\/server\/schema\.ts/);
});

test('resolveConfiguredUrl accepts safe URLs and rejects empty or javascript schemes', () => {
  assert.equal(resolveConfiguredUrl(''), null);
  assert.equal(resolveConfiguredUrl('   '), null);
  assert.equal(resolveConfiguredUrl('https://neuro.hsaisolutions.com'), 'https://neuro.hsaisolutions.com');
  assert.equal(resolveConfiguredUrl('/docs'), '/docs');
  assert.equal(resolveConfiguredUrl('javascript:alert(1)'), null);
});
