// Smoke test for the built ES module output (dist/index.js).
// Runs on old Node versions without any dev dependencies installed.
import assert from "node:assert/strict";
import * as kit from "../dist/index.js";

assert.equal(kit.isNationalId("1012345672"), true);
assert.equal(kit.validatePhone("٠٥٠١٢٣٤٥٦٧").e164, "+966501234567");
assert.equal(kit.validateIban("SA0380000000608010167519").bank.nameEn, "Al Rajhi Bank");
assert.equal(kit.errorMessage("EMPTY", "en"), "Value is empty");

console.log(`ESM smoke test passed on Node ${process.version}`);
