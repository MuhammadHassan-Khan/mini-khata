// logic.js — the rules only. Must not touch the page or localStorage.

function createKhata(savedData) {
  // Restore saved data (R7) or start empty.
  const data = {
    customers: (savedData && Array.isArray(savedData.customers)) ? savedData.customers : [],
    transactions: (savedData && Array.isArray(savedData.transactions)) ? savedData.transactions : []
  };

  function refused(error) {
    return { ok: false, error: error };
  }

  // R1, R6: a customer needs a name, a phone number and a whole-rupee limit above 0.
  // Two customers cannot have the same phone number. A refusal changes nothing.
  function addCustomer(customer) {
    const name = (customer && typeof customer.name === "string") ? customer.name.trim() : "";
    const phone = (customer && typeof customer.phone === "string") ? customer.phone.trim() : "";
    const limit = customer ? customer.limit : undefined;

    if (!name) return refused("Name is required.");
    if (!phone) return refused("Phone number is required.");
    if (!Number.isInteger(limit) || limit <= 0) {
      return refused("Udhaar limit must be a whole number of rupees above 0.");
    }
    if (data.customers.some(c => c.phone === phone)) {
      return refused("Another customer already uses this phone number.");
    }

    data.customers.push({ name: name, phone: phone, limit: limit });
    return { ok: true };
  }

  // R2, R4, R6: whole rupees above 0, and the balance may reach the limit but never pass it.
  // A refusal changes nothing.
  function addUdhaar(phone, amount, date) {
    const p = (typeof phone === "string") ? phone.trim() : "";
    const customer = data.customers.find(c => c.phone === p);
    if (!customer) return refused("No customer has this phone number.");
    if (!Number.isInteger(amount) || amount <= 0) {
      return refused("Udhaar amount must be a whole number of rupees above 0.");
    }
    if (getBalance(p) + amount > customer.limit) {
      return refused("This udhaar would go above the limit of Rs. " + customer.limit + ".");
    }

    data.transactions.push({ phone: p, type: "udhaar", amount: amount, date: date });
    return { ok: true };
  }

  // R2, R5, R6: whole rupees above 0, never more than the balance.
  // A refusal changes nothing.
  function addPayment(phone, amount, date) {
    const p = (typeof phone === "string") ? phone.trim() : "";
    const customer = data.customers.find(c => c.phone === p);
    if (!customer) return refused("No customer has this phone number.");
    if (!Number.isInteger(amount) || amount <= 0) {
      return refused("Payment amount must be a whole number of rupees above 0.");
    }
    if (amount > getBalance(p)) {
      return refused("A payment cannot be more than the balance of Rs. " + getBalance(p) + ".");
    }

    data.transactions.push({ phone: p, type: "payment", amount: amount, date: date });
    return { ok: true };
  }

  // R3: balance = all udhaar minus all payments, separately for each phone.
  function getBalance(phone) {
    const p = (typeof phone === "string") ? phone.trim() : "";
    let balance = 0;
    for (const t of data.transactions) {
      if (t.phone !== p) continue;
      balance += (t.type === "udhaar") ? t.amount : -t.amount;
    }
    return balance;
  }
  function getData() { return { customers: data.customers, transactions: data.transactions }; }

  return { addCustomer, addUdhaar, addPayment, getBalance, getData };
}
