# plan.md — How We Will Build It

## 1. Files

Each file has one responsibility, exactly as required by AGENTS.md.

| File | Responsibility |
|---|---|
| index.html | The page: headings, forms, buttons, customer list area. Loads scripts with normal `<script>` tags (never `type="module"`). |
| style.css | Styling, layout, and the success/error message styles. |
| ui.js | Buttons, rendering the customer list, showing messages, and saving/loading data with localStorage. |
| logic.js | The rules only (R1–R5). Must not touch the page or localStorage. Exposes `createKhata(savedData)`. |
| tests.html, test-tool.js, tests.js | Given test runner. Never changed. |

`tests.html` loads only `test-tool.js`, `logic.js`, `tests.js` — so every rule must live in `logic.js` to be testable.

## 2. Data

`logic.js` never touches localStorage. `ui.js` saves what `createKhata().getData()` returns, and passes it back into `createKhata(savedData)` when the page loads.

### Shape of getData() / savedData

```javascript
{
  customers: [
    { name: "Ahmed", phone: "0300-1", limit: 5000 }
  ],
  transactions: [
    { phone: "0300-1", type: "udhaar",  amount: 1500, date: "2026-12-01" },
    { phone: "0300-1", type: "payment", amount: 500,  date: "2026-12-02" }
  ]
}
```

- Everything is keyed by **phone number** — the tests use the phone as the handle.
- Balance is never stored. `getBalance(phone)` = sum of that phone's udhaar − sum of its payments.
- Example: udhaar Rs. 7,000 − payment Rs. 2,000 = balance Rs. 5,000.
- Each customer keeps a separate balance (R3).

## 3. Functions

### logic.js — `createKhata(savedData)` returns these functions

| Function | Responsibility | Rules |
|---|---|---|
| `addCustomer({ name, phone, limit })` | Require name and phone; limit must be whole rupees > 0; phone must be unique. | R1, R6 |
| `addUdhaar(phone, amount, date)` | Amount must be whole rupees > 0; new balance must not exceed the limit (exactly at limit is allowed). | R2, R4, R6 |
| `addPayment(phone, amount, date)` | Amount must be whole rupees > 0 and must not exceed the balance. | R2, R5, R6 |
| `getBalance(phone)` | udhaar total − payment total for that phone. | R3 |
| `getData()` | Return the data object so ui.js can save it. | R7 |

- Every "add" function returns `{ ok: true }` or `{ ok: false, error: "clear message" }`.
- A refusal changes nothing (R6).
- `savedData` is optional: `createKhata()` starts empty, `createKhata(savedData)` restores saved data (R7).

### ui.js

| Function | Responsibility | Rules |
|---|---|---|
| load from localStorage → `createKhata(savedData)` | Restore data on page load. | R7 |
| button handlers | Call the logic functions, then save + render. | R6 |
| render customer list | Show name, phone, limit, and current balance for every customer. | R3 |
| showMessage(text, kind) | Show a clear success or error message on the page. | R6 |
| save with `getData()` → localStorage | Persist after every accepted change. | R7 |

## 4. Data Storage

- Browser localStorage only. No backend, no database.
- Single key: `mini_khata`. Read and written only in `ui.js`.
- On page load: read → `createKhata(savedData)` → render.
- After every accepted change: `getData()` → save → render.
- On refusal: save nothing, just show the error message (R6).

## 5. How We Will Test

`tests.html` runs the eight given tests against `logic.js`:

| Test | Scenario | Expected Result |
|---|---|---|
| T1 | Add Rs. 1,500 udhaar. | Balance becomes Rs. 1,500. |
| T2 | Receive Rs. 500 payment. | Balance becomes Rs. 1,000. |
| T3 | Two customers with the same phone number. | Second customer is refused. |
| T4 | Amounts of 0 and −100. | Refused; balance unchanged. |
| T5 | Udhaar exactly up to the limit. | Accepted. |
| T6 | Rs. 1 above the limit. | Refused; balance unchanged. |
| T7 | Payment bigger than the balance. | Refused. |
| T8 | Two customers with transactions. | Separate balances. |

### Additional manual checks

- Refresh the browser: customers, transactions and balances are still there (R7).
- Refused operations show a clear message and change nothing (R6).
- The page shows every customer with the correct balance (R3).

## 6. Development Order

Same order as tasks.md — logic first, page second:

1. `logic.js`: `createKhata` + `addCustomer` (R1, R6).
2. `addUdhaar` + `getBalance` (R2, R3, R4, R6).
3. `addPayment` (R2, R5, R6).
4. `getData` + separate balances — all T1–T8 green (R3, R7).
5. `index.html` + `style.css` structure.
6. `ui.js`: buttons, customer list, messages (R6).
7. `ui.js`: localStorage persistence (R7).
8. Final test run + manual refresh checks (R1–R7).

## 7. Technical Decisions

- HTML, CSS and vanilla JavaScript only. No installs, no build step.
- Normal `<script>` tags, not `type="module"`.
- localStorage for persistence; no backend.
- No login, no online payment, no SMS.
- No transaction history view — balances only.
