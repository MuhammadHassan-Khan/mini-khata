# tasks.md — Development Tasks

Rules: R1–R7 from spec.md. One task at a time, then stop for review.

- [x] **Task 1: Create `createKhata` and `addCustomer` (R1, R6).** ✅ Done — T3 and T4 pass; T1, T2, T5–T8 fail only because addUdhaar/addPayment/getBalance are still stubs (Tasks 2–4).
  In `logic.js`, build the `createKhata(savedData)` factory returning an object with `addCustomer({ name, phone, limit })`, plus `getBalance`, `addUdhaar`, `addPayment` and `getData` as stubs. Validate: name and phone present, limit is whole rupees > 0, phone not already used. Refusals return `{ ok: false, error: "clear message" }`.
  **Check:** In `tests.html`, T3 passes; `shop()` in tests.js works.

- [x] **Task 2: Implement `addUdhaar` and `getBalance` (R2, R3, R4, R6).** ✅ Done — T1, T4, T5, T6 pass (T7, T8 also green by coincidence: T7's refusal comes from the addPayment stub, T8 needs no payment). Only T2 fails, waiting for Task 3.
  Record udhaar transactions against the phone. `getBalance(phone)` = total udhaar − total payments for that phone only. Refuse amounts that are not whole rupees > 0 and udhaar that would push the balance above the limit (exactly at limit allowed). Refusal changes nothing.
  **Check:** T1, T4, T5, T6 pass; balance stays 0 after a refused amount.

- [x] **Task 3: Implement `addPayment` (R2, R5, R6).** ✅ Done — T2 and T7 pass for real now; all T1–T8 green.
  Record payments against the phone. Refuse amounts that are not whole rupees > 0 and payments bigger than the balance. Refusal changes nothing.
  **Check:** T2 and T7 pass; balance unchanged after a refused payment.

- [x] **Task 4: Implement `getData` and separate balances (R3, R7).** ✅ Done — getData() matches plan.md §2 exactly ({name,phone,limit} / {phone,type,amount,date}); JSON round-trip through createKhata(savedData) restores balance 1000; empty start returns empty arrays; T1–T8 all green.
  `getData()` returns `{ customers, transactions }` keyed by phone (shape in plan.md §2), and `createKhata(savedData)` restores it.
  **Check:** T8 passes (two customers, separate balances); all T1–T8 pass together.

- [x] **Task 5: Build the page structure (`index.html`, `style.css`).** ✅ Done — all three forms, message area and customer list render; `style.css`, `logic.js`, `ui.js` load with normal script tags; browser console shows 0 errors (ui.js created as an empty placeholder for Task 6).
  Forms for add customer, add udhaar, receive payment; a customer list area; a message area. Load `style.css`, `logic.js`, `ui.js` with normal script tags.
  **Check:** Page opens in a browser with all forms visible; no console errors.

- [x] **Task 6: Wire up `ui.js` — buttons, list, messages (R3, R6).** ✅ Done — valid customer appears in the list ("Customer added."); duplicate phone shows "Another customer already uses this phone number." and adds nothing; udhaar 1,500 → Rs. 1,500 owed; payment 500 → Rs. 1,000 owed; payment 99,999 refused with balance unchanged; 0 console errors.
  Buttons call the `createKhata` functions, render every customer with name, phone, limit and balance, and show a clear success/error message from the `{ ok }` result.
  **Check:** On the page, a valid customer appears in the list; a duplicate phone shows an error and adds nothing.

- [x] **Task 7: Add localStorage persistence (R7).** ✅ Done — storage key `mini_khata` written only in ui.js; fresh load shows "No customers yet."; after reload the list restores as "Ahmed / Rs. 1,000 owed"; stored JSON matches plan.md §2 shape; refused payment changed nothing in storage.
  In `ui.js` only: save `getData()` under key `mini_khata` after every accepted change; on load, read it and pass it to `createKhata(savedData)`.
  **Check:** Refresh the browser — customers, transactions and balances are still correct.

- [x] **Task 8: Final verification (R1–R7).** ✅ Done — T1–T8 all pass; grep shows localStorage/document only in ui.js (logic.js has zero page/storage code); no `type="module"` anywhere; git confirms test-tool.js, tests.html, tests.js never modified; browser checks: refresh keeps data, refusals show clear messages and change nothing, Ahmed Rs. 1,000 / Sara Rs. 200 separate balances after reload, 0 console errors.
  Run `tests.html` and the manual checks from plan.md §5. Confirm `logic.js` has no page/localStorage code and no given test file was edited.
  **Check:** All 8 automated tests pass; refresh, error-message and separate-balance checks all work.
