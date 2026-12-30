import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { DEEP_STUDIES } = await server.ssrLoadModule("/src/lab/systemdesign/deepStudies.ts");
  const { STUDY_INTERFACES } = await server.ssrLoadModule("/src/lab/systemdesign/studyInterfaces.ts");
  for (const [slug, study] of Object.entries(DEEP_STUDIES)) {
    const names = new Set(study.models.map(m => m.name));
    assert.equal(names.size, study.models.length, `${slug}: duplicate class`);
    for (const [from, , to] of study.relations) {
      assert.ok(names.has(from) && names.has(to), `${slug}: unknown association ${from} → ${to}`);
    }
    for (const m of study.models) assert.ok(m.fields.length && m.fields.every(f => f.includes(":")), `${slug}: invalid fields in ${m.name}`);
    for (const c of study.calculations) assert.ok(Number.isFinite(c.value), `${slug}: invalid calculation ${c.label}`);
    assert.ok(study.workflows.length && study.patterns.length, `${slug}: missing study sections`);
    assert.ok(study.interfaces?.length || STUDY_INTERFACES[slug]?.length, `${slug}: missing interfaces`);
  }
  console.log(`Validated ${Object.keys(DEEP_STUDIES).length} case studies.`);
} finally {
  await server.close();
}
