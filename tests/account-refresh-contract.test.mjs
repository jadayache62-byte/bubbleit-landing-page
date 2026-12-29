import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const account = readFileSync(
  new URL("../app/account/page.tsx", import.meta.url),
  "utf8",
);

test("account refresh reloads every authoritative customer collection", () => {
  assert.match(account, /const request = Promise\.all\(\[/);
  for (const request of [
    "listBookings()",
    "listVehicles()",
    "listAddresses()",
    "listMemberships()",
    "listStoreOrders()",
    "getCustomerLoyalty()",
  ]) {
    assert.ok(account.includes(request));
  }
});

test("account automatically refreshes visible signed-in sessions without overlapping requests", () => {
  assert.match(account, /if \(!customer\) return;/);
  assert.match(account, /if \(document.visibilityState !== "visible"\) return;/);
  assert.match(account, /if \(refreshInFlight.current\) return refreshInFlight.current;/);
  assert.match(account, /refreshInFlight.current = request;/);
  assert.match(account, /finally\(\(\) => \{ refreshInFlight.current = null; \}\);/);
  assert.match(account, /if \(now - lastVisibleRefreshAt.current < 1000\) return;/);
  for (const [target, event] of [["window", "focus"], ["window", "pageshow"], ["document", "visibilitychange"]]) {
    assert.ok(account.includes(`${target}.addEventListener("${event}", refreshWhenVisible)`));
    assert.ok(account.includes(`${target}.removeEventListener("${event}", refreshWhenVisible)`));
  }
  assert.match(account, /void refresh\(\);/);
  assert.doesNotMatch(account, /t\("Refresh account"\)/);
});
