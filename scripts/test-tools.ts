import assert from "node:assert/strict";
import {
  listLocations,
  getLocation,
  getMenu,
  checkAvailability,
  reserveTable,
  executeRestaurantTool,
  MCP_TOOLS,
} from "../src/lib/restaurant.ts";

const locs = listLocations();
assert.equal(locs.totalBranches, 3, "Should list 3 branches");

const bsd = getLocation({ branchId: "BSD Breeze" });
assert.equal(bsd.found, true);
assert.equal(bsd.location?.id, "bsd");

const peanutFree = getMenu({ excludeAllergens: ["peanuts"] });
assert.ok(peanutFree.totalMatches > 0, "Should return peanut-free dishes");
for (const item of peanutFree.items) {
  assert.ok(
    !item.allergens.includes("peanuts"),
    `Item ${item.id} should not contain peanuts`
  );
}

const vegan = getMenu({ dietary: "vegan" });
assert.ok(vegan.totalMatches >= 3, "Should return vegan options");
assert.equal(getMenu({ maxPriceIdr: 0 }).totalMatches, 0, "A zero price ceiling should return no dishes");
assert.throws(
  () => executeRestaurantTool("get_menu", { maxPriceIdr: "120000" }),
  /maxPriceIdr must be a non-negative number/,
  "Invalid menu filter types should return a clear error"
);

const before = checkAvailability({ branchId: "kemang", date: "2026-12-20", partySize: 4 });
assert.equal(before.found, true);
const slot1930Before = before.allSlots?.find((s) => s.time === "19:30");
assert.ok(slot1930Before && slot1930Before.tablesLeft === 2);

const res = reserveTable({
  branchId: "kemang",
  date: "2026-12-20",
  time: "19:30",
  partySize: 4,
  guestName: "Fajar Akbar",
  guestPhone: "+628123456789",
  zone: "Indoor AC",
});
assert.equal(res.ok, true);
if (res.ok) {
  assert.match(res.reservation.bookingCode, /^NRZ-KEMANG-\d{4}$/);
}

const unavailable = reserveTable({
  branchId: "kemang",
  date: "2026-12-20",
  time: "15:00",
  partySize: 4,
  guestName: "Fajar Akbar",
  guestPhone: "+628123456789",
});
assert.equal(unavailable.ok, false, "Reservation must not accept a time without an open slot");

const after = checkAvailability({ branchId: "kemang", date: "2026-12-20", partySize: 4 });
const slot1930After = after.allSlots?.find((s) => s.time === "19:30");
assert.ok(slot1930After && slot1930After.tablesLeft === 1, "Reservation should decrement tablesLeft");

const dup = reserveTable({
  branchId: "kemang",
  date: "2026-12-20",
  time: "19:30",
  partySize: 4,
  guestName: "Fajar Akbar",
  guestPhone: "+62 812-3456-789",
  zone: "Indoor AC",
});
assert.equal(dup.ok, true);
if (dup.ok && res.ok) {
  assert.equal(dup.duplicatePrevented, true, "Duplicate booking should be flagged");
  assert.equal(dup.reservation.bookingCode, res.reservation.bookingCode, "Should return existing bookingCode");
}
const afterDup = checkAvailability({ branchId: "kemang", date: "2026-12-20", partySize: 4 });
const slot1930AfterDup = afterDup.allSlots?.find((s) => s.time === "19:30");
assert.ok(slot1930AfterDup && slot1930AfterDup.tablesLeft === 1, "Duplicate should not decrement tablesLeft again");

const readOnlyTools = MCP_TOOLS.filter((t) => t.annotations.readOnlyHint === true);
assert.equal(readOnlyTools.length, 4, "4 read-only tools");
const writeTool = MCP_TOOLS.find((t) => t.name === "reserve_table");
assert.equal(writeTool?.annotations.readOnlyHint, false, "reserve_table must not be readOnlyHint");

console.log("All restaurant domain & MCP tool tests passed!");
