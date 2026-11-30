import test from "node:test";
import assert from "node:assert/strict";
import { bookSlot } from "../src/booking.js";
test("accepts an available slot", () => { assert.equal(bookSlot("18:00", []).accepted, true); });
test("rejects an already booked slot", () => { assert.equal(bookSlot("18:00", ["18:00"]).accepted, false); });
test("rejects an invalid slot", () => { assert.equal(bookSlot("17:00", []).accepted, false); });
