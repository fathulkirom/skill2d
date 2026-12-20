import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const registry = JSON.parse(readFileSync(resolve(root, 'integration/SKILL_REGISTRY.json'), 'utf8'));
const baseline = JSON.parse(readFileSync(resolve(root, 'benchmarks/skill-baseline-sha256.json'), 'utf8'));
const index = JSON.parse(readFileSync(resolve(root, 'integration/TOOL_SKILL_INDEX.json'), 'utf8'));
const catalog = JSON.parse(readFileSync(resolve(root, 'integration/PRODUCTION_TOOL_CATALOG.json'), 'utf8'));
assert.equal(registry.skills.length, 50, 'Professional Skill count changed');
assert.equal(baseline.count, 50, 'baseline skill hash count changed');
assert.equal(index.professionalSkillCount, 50, 'Tool Skill index misstates Professional Skill count');
const baseById = new Map(baseline.skills.map((row) => [row.id, row]));
for (const skill of registry.skills) {
  const source = readFileSync(resolve(root, skill.path), 'utf8');
  assert.match(source, /^## A05 production refinement$/m, `${skill.id} missing scoped refinement`);
  assert.match(source, /Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout\/rigged, frame-by-frame, cinematic and hybrid 2D approaches/, `${skill.id} missing universal style routing`);
  const hash = createHash('sha256').update(source).digest('hex');
  assert.notEqual(hash, baseById.get(skill.id)?.sha256, `${skill.id} body did not change from recorded baseline`);
  for (const match of source.matchAll(/\]\(\.\.\/([^/]+)\/SKILL\.md\)/g)) {
    assert.ok(readFileSync(resolve(root, dirname(skill.path), '..', match[1], 'SKILL.md'), 'utf8'), `${skill.id} contains an unreadable local reference`);
  }
}
for (const skillId of ['S06', 'S08', 'S09', 'S20', 'S21', 'S22', 'S23', 'S27', 'S28', 'S30', 'S49']) {
  const skill = registry.skills.find((row) => row.id === skillId);
  const source = readFileSync(resolve(root, skill.path), 'utf8');
  assert.match(source, /style|silhouette|anatomy|character|pose/i, `${skillId} lacks character-relevant production guidance`);
}
assert.ok(!registry.skills.some((skill) => skill.id === 'S51'), 'S51 must not be created');
const study = readFileSync(resolve(root, 'a05-production/src/CharacterStudy.tsx'), 'utf8');
assert.match(study, /D01-Character-Design-Audit/, 'actual design alternative composition is missing');
assert.match(study, /TRADITIONAL \/ DRAWN/);
assert.match(study, /STYLIZED CARTOON/);
assert.match(study, /ANIME \/ GRAPHIC/);
assert.match(study, /CINEMATIC 2D/);
for (const toolSkill of index.toolSkills) {
  assert.ok(catalog.tools.some((tool) => tool.id === toolSkill.toolId), `missing tool metadata for ${toolSkill.toolId}`);
  assert.match(readFileSync(resolve(root, toolSkill.path), 'utf8'), /benchmark/i, `tool skill lacks benchmark status: ${toolSkill.toolId}`);
  assert.ok(toolSkill.collaboration.every((id) => registry.skills.some((skill) => skill.id === id)), `unknown Professional Skill in ${toolSkill.toolId}`);
}
console.log(`PASS: 50 scoped skill refinements; ${index.toolSkills.length} progressive Tool Skills; no S51; baseline hashes retained.`);
console.log('LIMIT: structural proof only; does not establish model application or professional audiovisual quality.');
