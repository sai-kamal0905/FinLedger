# FinLedger

![Node.js](https://img.shields.io/badge/Node.js-v18-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express-API-000000?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-ODM-C14438?style=for-the-badge)
![Redis](https://img.shields.io/badge/Redis-Cache-D32F2F?style=for-the-badge&logo=redis&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-F4B400?style=for-the-badge)

---

# 🏦 FinLedger - Banking Backend System

## 📖 Introduction

**FinLedger** is a secure backend banking system built using **Node.js**, **Express**, **MongoDB**, **Mongoose**, and **Redis**.  

## 📖 Introduction

**FinLedger** is a secure and scalable backend banking system designed to simulate real-world financial transaction workflows. Built using **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, and **Redis**, this project focuses on delivering reliable transaction processing, accurate ledger management, and optimized performance through caching mechanisms.

Modern banking systems require strong data consistency, secure authentication, and efficient transaction handling. FinLedger addresses these needs by implementing structured account management, debit and credit operations, ledger tracking, and balance computation with high reliability.

The system allows users to:

- Create and manage bank accounts  
- Perform secure debit and credit transactions  
- Automatically record every transaction in a ledger system  
- Retrieve real-time account balances  
- Prevent duplicate transactions using idempotency keys  
- Receive email notifications after successful transactions  

One of the key highlights of this project is maintaining **data integrity during transactions**. By leveraging MongoDB transactions (with replica set configuration), the system ensures that account updates and ledger entries remain consistent even in failure scenarios.

To improve performance, **Redis caching** is implemented for balance retrieval. Instead of recalculating balances from the ledger on every request, the system stores frequently accessed balances in Redis, significantly reducing database load and improving response time.

Security is handled through **JWT-based authentication middleware**, ensuring that only authorized users can access and manage their accounts.

This project demonstrates practical backend engineering concepts including:

- RESTful API design  
- Middleware-based authentication  
- Database schema design and validation  
- Transaction management  
- Caching strategies  
- Error handling and debugging  
- Asynchronous operations handling  

Overall, FinLedger represents a production-style backend architecture that focuses on reliability, scalability, performance optimization, and secure financial data handling.


## 🏗️ System Architecture

```mermaid
flowchart LR
    A[User Request] --> B[Express.js Router]
    B --> C[JWT Auth Middleware]
    C --> D[Controller Layer]
    D --> E[Transaction Service / Ledger Operations]
    E --> F[MongoDB Collections]
    F --> F1[Accounts Collection]
    F --> F2[Transactions Collection]
    F --> F3[Ledger Collection]
    E --> G[Redis Cache for Balances]
    D --> H[Email Service]
    H --> I[User Notification]
    F --> J[Response Sent to User]
```
## ⚠️ Problems Faced & Solutions

### 1️⃣ Transaction Validation Failed  
**Cause:** Missing fields or schema mismatch.  
**Solution:** Ensured all required fields (`fromacc`, `toacc`, `amount`, `idempotencyKey`) are properly validated before processing the transaction.

---

### 2️⃣ Duplicate Transaction Error  
**Cause:** Same `idempotencyKey` was used multiple times.  
**Solution:** Implemented an **idempotency check** before creating a transaction to prevent duplicates.

---

### 3️⃣ Transactions Require Replica Set  
**Cause:** MongoDB single-node setup does not support multi-document transactions.  
**Solution:** Configured a **MongoDB replica set** locally for transaction support or handled single-document transactions during development.

---

### 4️⃣ Ledger Validation Errors  
**Cause:** Schema field mismatch or incorrect field names.  
**Solution:** Corrected Ledger schema fields (`account`, `transaction`, `type`, `amount`) to match the required structure.

---

### 5️⃣ Account Balance Returned Null  
**Cause:** Incorrect account-user mapping.  
**Solution:** Verified that `req.user._id` matches the account `user` field before fetching the balance.

---

### 6️⃣ Redis Caching Issues  
**Cause:** Missing account key mapping in Redis.  
**Solution:** Implemented Redis key format `account:<accountId>` to store balances and updated the cache on every transaction.

---

### 7️⃣ Email Notifications Not Sent  
**Cause:** Asynchronous handling issue.  
**Solution:** Triggered the email service **after successful transaction commit** to ensure reliability.
