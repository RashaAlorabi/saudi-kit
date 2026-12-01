// Smoke test for the built CommonJS output (dist/index.cjs).
// Runs on old Node versions without any dev dependencies installed.
const assert = require("node:assert/strict");
const kit = require("../dist/index.cjs");

assert.equal(kit.isNationalId("1012345672"), true);
assert.equal(kit.validatePhone("٠٥٠١٢٣٤٥٦٧").e164, "+966501234567");
assert.equal(kit.validateIban("SA0380000000608010167519").bank.nameEn, "Al Rajhi Bank");
assert.equal(kit.errorMessage("EMPTY", "en"), "Value is empty");

console.log(`CJS smoke test passed on Node ${process.version}`);
