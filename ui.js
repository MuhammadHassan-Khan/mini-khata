// ui.js — buttons, rendering and messages for the page.
// Reads inputs, calls logic.js, shows the { ok } result, redraws the list.
// localStorage comes in Task 7.

(function () {
  const khata = createKhata();

  const messageBox = document.getElementById("message");
  const list = document.getElementById("customer-list");

  // R6: a clear success or error message for every action.
  function showMessage(text, kind) {
    messageBox.textContent = text;
    messageBox.className = "message " + kind;
    messageBox.hidden = false;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function rupees(n) {
    return "Rs. " + n.toLocaleString();
  }

  // R3: every customer with name, phone, limit and current balance.
  function render() {
    const customers = khata.getData().customers;
    if (customers.length === 0) {
      list.innerHTML = '<p class="empty">No customers yet.</p>';
      return;
    }
    list.innerHTML = customers.map(c => {
      const balance = khata.getBalance(c.phone);
      const balanceClass = balance > 0 ? "balance owing" : "balance clear";
      const balanceText = balance > 0 ? rupees(balance) + " owed" : "All clear";
      return '<div class="customer">' +
        '<div><div class="who">' + esc(c.name) + '</div>' +
        '<div class="phone">' + esc(c.phone) + '</div></div>' +
        '<div><div class="' + balanceClass + '">' + balanceText + '</div>' +
        '<div class="limit">limit ' + rupees(c.limit) + '</div></div>' +
        '</div>';
    }).join("");
  }

  // Every handler: call logic, show its message, redraw, clear inputs on success.
  function after(result, okText, fields) {
    if (result.ok) {
      showMessage(okText, "success");
      fields.forEach(f => { f.value = ""; });
    } else {
      showMessage(result.error, "error");
    }
    render();
  }

  document.getElementById("btn-add-customer").addEventListener("click", () => {
    const name = document.getElementById("cust-name");
    const phone = document.getElementById("cust-phone");
    const limit = document.getElementById("cust-limit");
    after(
      khata.addCustomer({ name: name.value, phone: phone.value, limit: Number(limit.value) }),
      "Customer added.",
      [name, phone, limit]
    );
  });

  document.getElementById("btn-add-udhaar").addEventListener("click", () => {
    const phone = document.getElementById("udhaar-phone");
    const amount = document.getElementById("udhaar-amount");
    const date = document.getElementById("udhaar-date");
    after(
      khata.addUdhaar(phone.value, Number(amount.value), date.value),
      "Udhaar added.",
      [amount]
    );
  });

  document.getElementById("btn-add-payment").addEventListener("click", () => {
    const phone = document.getElementById("pay-phone");
    const amount = document.getElementById("pay-amount");
    const date = document.getElementById("pay-date");
    after(
      khata.addPayment(phone.value, Number(amount.value), date.value),
      "Payment received.",
      [amount]
    );
  });

  render();
})();
