/**
 * Clock-drift check for /api/lead (api/lead.ts -> api/teardown-lead.ts -> @coriolis/lead-form handler).
 * A start time in the future (visitor clock runs fast) must be forwarded.
 * Client elapsed_ms wins when present. Genuine too-fast submits stay dropped.
 * Every silent drop logs a structured line with the reason and no PII.
 * Ops is mocked; nothing leaves this machine.
 */
import assert from "node:assert/strict";
// The shared handler behind api/lead.ts.
import { POST } from "@coriolis/lead-form/handler";

const calls = [];
globalThis.fetch = async (url) => {
  calls.push(String(url));
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
process.env.CORIOLIS_OS_URL = "https://ops.example.test";
process.env.FORM_INTAKE_SECRET = "dummy-secret-not-production";
process.env.LEAD_FORM_SITE = "fflaccelerator";
process.env.LEAD_FORM_HOST = "fflaccelerator.com";
delete process.env.LEAD_SMOKE_SECRET;
delete process.env.MAILGUN_API_KEY;
delete process.env.MAILGUN_DOMAIN;

let ipSeq = 0;
async function submit(over = {}) {
  ipSeq += 1;
  const body = {
    name: "Neo Test Clock Skew",
    company: "TEST - delete",
    email: "clock-test@example.com",
    phone: "555-0100",
    pillar: "Ecommerce",
    message: "clock drift test",
    company_url: "",
    started_at: Date.now() - 10_000,
    page: "/contact",
    ...over,
  };
  const res = await POST(
    new Request("https://fflaccelerator.com/api/lead", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://fflaccelerator.com",
        "x-forwarded-host": "fflaccelerator.com",
        "x-forwarded-for": `203.0.113.${ipSeq}`,
      },
      body: JSON.stringify(body),
    }),
  );
  return { status: res.status, json: await res.json() };
}

const warns = [];
const originalWarn = console.warn;
console.warn = (...a) => warns.push(a.map(String).join(" "));

let passed = 0;
async function check(name, fn) {
  await fn();
  passed += 1;
  console.log("ok", name);
}

await check("normal submit is forwarded", async () => {
  const before = calls.length;
  const out = await submit();
  assert.equal(out.status, 200);
  assert.equal(calls.length, before + 1, JSON.stringify(out));
});

await check("future started_at (fast device clock) is forwarded", async () => {
  const before = calls.length;
  const out = await submit({ started_at: Date.now() + 60_000 });
  assert.equal(out.status, 200);
  assert.equal(calls.length, before + 1);
});

await check("client elapsed_ms wins over a future started_at", async () => {
  const before = calls.length;
  await submit({ started_at: Date.now() + 60_000, elapsed_ms: 9_000 });
  assert.equal(calls.length, before + 1);
});

await check("fast elapsed_ms is still dropped and logged", async () => {
  const before = calls.length;
  const w = warns.length;
  const out = await submit({ started_at: Date.now() - 60_000, elapsed_ms: 300 });
  assert.equal(out.status, 200);
  assert.equal(calls.length, before);
  const line = JSON.parse(warns[w]);
  assert.equal(line.event, "lead_silent_drop");
  assert.equal(line.reason, "too_fast");
});

await check("too-fast, missing-start and honeypot drops are logged without PII", async () => {
  const before = calls.length;
  const w = warns.length;
  await submit({ started_at: Date.now() });
  await submit({ started_at: undefined });
  await submit({ company_url: "https://spam.example" });
  assert.equal(calls.length, before);
  const lines = warns.slice(w).map((l) => JSON.parse(l));
  assert.deepEqual(lines.map((l) => l.reason), ["too_fast", "missing_start", "honeypot"]);
  for (const l of warns.slice(w)) {
    assert.doesNotMatch(l, /clock-test@example\.com|Neo Test|TEST - delete|555-0100|203\.0\.113/);
  }
});



console.warn = originalWarn;
console.log(`fflaccelerator /api/lead clock-drift checks passed (${passed})`);
