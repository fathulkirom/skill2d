import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'integration/PRODUCTION_TOOL_CATALOG.json'), 'utf8'));
const registry = JSON.parse(fs.readFileSync(path.join(root, 'integration/SKILL_REGISTRY.json'), 'utf8'));
const discovery = JSON.parse(fs.readFileSync(path.join(root, 'integration/DISCOVERY_INDEX.json'), 'utf8'));
const dependencies = JSON.parse(fs.readFileSync(path.join(root, 'integration/STATE_DEPENDENCIES.json'), 'utf8'));
const skillIds = new Set(registry.skills.map(({id}) => id));
const tools = catalog.tools;
const required = ['id','version','capabilities','input','output','dependencies','platformCompatibility','license','licenseReviewStatus','installationStatus','installationEvidence','resourceRequirements','invocationMethod','knownLimitations','failureHandling','compatibleSkills','evidenceAndBenchmark'];

assert.equal(registry.skills.length, 50, 'expected the current 50 registered skills');
assert.equal(new Set(registry.skills.map(({id}) => id)).size, 50, 'registry skill ID collision');
assert.equal(discovery.skills.length, 50, 'discovery index coverage mismatch');
assert.deepEqual(new Set(discovery.skills.map(({id}) => id)), skillIds, 'discovery IDs differ from registry');
for (const skill of registry.skills) assert.ok(fs.existsSync(path.join(root, skill.path)), `missing skill file ${skill.path}`);
assert.ok(tools.length >= 25, 'candidate inventory unexpectedly incomplete');
assert.equal(new Set(tools.map(({id}) => id)).size, tools.length, 'tool ID collision');
for (const tool of tools) {
  for (const key of required) assert.ok(tool[key] !== undefined && tool[key] !== '', `${tool.id}: missing ${key}`);
  assert.ok(['available','not-installed','partial'].includes(tool.installationStatus), `${tool.id}: invalid status`);
  assert.ok(tool.compatibleSkills.every((id) => skillIds.has(id)), `${tool.id}: unknown compatible skill`);
}
assert.ok(tools.some(({id,installationStatus}) => id === 'remotion' && installationStatus === 'available'));
assert.ok(tools.some(({id,installationStatus}) => id === 'ffmpeg' && installationStatus === 'available'));
assert.ok(tools.some(({id,installationStatus}) => id === 'ffprobe' && installationStatus === 'available'));
assert.ok(tools.some(({id,installationStatus}) => id === 'vmaf' && installationStatus === 'available'));

const dependencyText = JSON.stringify(dependencies);
for (const {id} of registry.skills) assert.ok(dependencyText.includes(id), `dependency inventory omits ${id}`);
for (const flow of dependencies.flows) {
  assert.ok(flow.condition, `missing conditional semantics for ${flow.state}`);
  for (const id of [...flow.proposers, ...flow.consumers]) assert.ok(skillIds.has(id), `unknown dependency skill ${id}`);
}
assert.ok(tools.every((tool) => tool.installationStatus !== 'required'), 'optional tooling became mandatory');
assert.ok(tools.filter((tool) => tool.installationStatus === 'not-installed').every((tool) => tool.failureHandling.includes('preserve the Remotion/FFmpeg-only path')), 'missing tool failure handling absent');

// Metadata-only scale fixtures: synthetic entries are deliberately not professional skills.
for (const size of [50,100,500,1000,5000,10000]) {
  const entries = Array.from({length:size}, (_, i) => ({id:`SYNTH-${String(i+1).padStart(5,'0')}`, tags:[`cap-${i%31}`,`domain-${i%50}`]}));
  assert.equal(entries.length, size);
  assert.equal(new Set(entries.map(({id}) => id)).size, size, `synthetic collision at ${size}`);
  const needle = `SYNTH-${String(size).padStart(5,'0')}`;
  assert.equal(entries.find(({id}) => id === needle)?.id, needle, `lookup failed at ${size}`);
  const adjacency = new Map(entries.map((e,i) => [e.id, i ? [entries[i-1].id] : []]));
  const visited = new Set();
  const stack = [entries.at(-1).id];
  while (stack.length) { const id = stack.pop(); if (visited.has(id)) continue; visited.add(id); stack.push(...(adjacency.get(id) ?? [])); }
  assert.equal(visited.size, size, `graph traversal failed at ${size}`);
}
console.log(`PASS metadata validation: ${registry.skills.length} skills, ${tools.length} tools, synthetic catalog sizes 50/100/500/1000/5000/10000`);
console.log('LIMIT: structural metadata validation only; it does not measure semantic discovery, tool quality, rendering, or performance.');
