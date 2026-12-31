import assert from "node:assert/strict";
import test from "node:test";
import { parseGitHubUrl as readmeRepo } from "./readme-processor.ts";
import { normalizeGitHubUrl, parseGitHubUrl } from "./sources/base.ts";

for (const repo of ["domain-discovery.remotify.run", "media-transcript.remotify.run"]) {
  test(`preserves the full repository name for ${repo}`, () => {
    const canonical = `https://github.com/onlsol/${repo}`;
    for (const url of [
      canonical,
      `${canonical}.git`,
      `${canonical}/tree/main`,
      `${canonical}?tab=readme#setup`,
      `git@github.com:onlsol/${repo}.git`,
    ]) {
      assert.equal(normalizeGitHubUrl(url), canonical);
      assert.deepEqual(parseGitHubUrl(url), { owner: "onlsol", repo });
      assert.deepEqual(readmeRepo(url), { owner: "onlsol", repo });
    }
  });
}

test("normalizes case and keeps distinct repositories separate", () => {
  const url = "https://github.com/owner/project";
  assert.equal(normalizeGitHubUrl("git+https://github.com/Owner/Project.git"), url);
  assert.notEqual(normalizeGitHubUrl(url + ".docs"), url);
});
