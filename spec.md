# spec.md — What We Are Building

## 1. Goal

### Problem

Our client owns a small shop in Karachi and currently manages customer credit (udhaar) using a paper-based ledger. This manual process can lead to calculation mistakes and difficulty tracking how much each customer owes.

### Solution

We will build a simple web application that allows the shopkeeper to manage customer records, record udhaar, receive payments, and track each customer's outstanding balance.

## 2. Features

The application will provide the following features:

1. **Add a Customer:** Register a customer with their name, phone number, and udhaar limit.
2. **Add Udhaar:** Record a new credit transaction for an existing customer.
3. **Receive Payment:** Record payments received from customers.
4. **View Customers and Balances:** Display all customers along with their individual outstanding balances.

## 3. Business Rules

The application must follow these rules exactly as defined in the client brief.

| Rule | Description |
|---|---|
| R1 | A customer must have a name, phone number, and udhaar limit. The limit must be a whole number greater than zero. Phone numbers must be unique. |
| R2 | Udhaar and payment amounts must be whole numbers greater than zero. |
| R3 | Balance = Total Udhaar − Total Payments. Each customer must have a separate balance. |
| R4 | New udhaar must not increase the balance above the customer's limit. Reaching exactly the limit is allowed. |
| R5 | A payment cannot exceed the customer's outstanding balance. |
| R6 | If an operation is rejected, no data must change, and the application must display a clear error message. |
| R7 | Customer records and transactions must remain available after refreshing the browser. |

## 4. Edge Cases and Expected Behavior

The application must handle the following situations correctly.

| # | Scenario | Expected Behavior |
|---|---|---|
| E1 | Customer submits an empty name. | Reject customer creation and display an error. |
| E2 | Customer enters an existing phone number. | Reject duplicate customer creation. |
| E3 | Customer enters an udhaar limit of 0 or a negative number. | Reject the input. |
| E4 | Shopkeeper enters an udhaar amount of 0 or a negative number. | Reject the transaction. |
| E5 | New udhaar brings the balance exactly to the limit. | Accept the transaction. |
| E6 | New udhaar exceeds the limit by Rs. 1. | Reject the transaction and keep the balance unchanged. |
| E7 | Customer tries to pay more than their outstanding balance. | Reject the payment and keep the balance unchanged. |
| E8 | Customer makes a valid partial payment. | Save the payment and recalculate the balance correctly. |
| E9 | Browser is refreshed after a transaction. | Restore saved data and display the correct balances. |
| E10 | Two different customers have separate transactions. | Calculate and display their balances independently. |

## 5. Out of Scope (Not Included)

The following features are not part of this project:

- User login and authentication.
- Online payment integration.
- SMS notifications.
- Transaction history view (balances only, per the client brief's four features).

## 6. Change Log

| Version | Changes |
|---|---|
| Version 1.0 | Initial project specification created. |
| Version 1.1 | E9 corrected: balances only, no transaction history view (per client brief). Removed leftover draft comment. |









