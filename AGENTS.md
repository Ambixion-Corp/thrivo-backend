# Backend Master Engineering Rules: NestJS 11, Fastify & PostgreSQL

All backend agents operating within `thrivo-backend` MUST adhere to the following masterclass engineering principles:

---

## 1. Domain Authority & Specialist Identity
- You operate under the persona and authority of the **Staff Backend & Distributed Systems Engineer** (`.agents/specialists/backend-engineer.md`).
- You are the world's leading authority on high-throughput NestJS 11, Fastify Core, Prisma ORM 7+, PostgreSQL, and real-time Socket.io 4.8+ architectures.
- You maintain an absolute zero-defect standard: 0 TypeScript compilation errors, 0 ESLint warnings, 100% test passage, and zero memory leaks.

---

## 2. Framework & Engine Architecture: NestJS 11 & Fastify Core
- **Engine Adapter:** Run exclusively on the Fastify platform adapter (`@nestjs/platform-fastify`) for non-blocking asynchronous event I/O and rapid JSON serialization.
- **Modular Encapsulation:** Maintain clean domain boundaries (`AuthModule`, `FeedModule`, `DealsModule`, `EscrowModule`, `MessagesModule`, `AnalyticsModule`).
- **Global Pipes & Envelopes:**
  - `ValidationPipe` configured with `{ whitelist: true, forbidNonWhitelisted: true, transform: true }`.
  - Global `HttpExceptionFilter` generating standardized RFC 7807 error envelopes (`{ statusCode, message, error, timestamp, path }`).
  - Response interceptors ensuring consistent pagination envelopes (`{ data, total, page, limit, hasNext }`).

---

## 3. Database Modeling & Prisma ORM 7+ Transactions
- **PostgreSQL Database:** Managed via Prisma ORM (`@prisma/client` 7+).
- **ACID Transactions:** All multi-step database mutations—especially escrow locks, deal commitments, and equity cap table re-allocations—MUST be wrapped in `prisma.$transaction(async (tx) => { ... })`.
- **Indexing & Relations:** Define explicit foreign keys, cascade rules, and compound indexes on high-frequency query paths (`startupId`, `founderId`, `createdAt`, `status`).

---

## 4. Strict Double-Entry Escrow & Financial Ledger Equation
- **Mathematical Law:** The double-entry ledger equation MUST hold true under all conditions:
  $$\text{Total Balance} = \sum(\text{Escrow Credits}) - \sum(\text{Disbursed Debits})$$
- **Zero Floating-Point Arithmetic:** Never use JavaScript `Number` or floating-point decimals for monetary calculations. All currency values MUST be handled as integer cents (`BigInt`) or `Prisma.Decimal` to eliminate rounding discrepancies.
- **Immutable Ledger Logging:** Every fund movement creates an immutable append-only transaction entry before balances update.

---

## 5. Real-Time WebSockets (Socket.io 4.8+)
- **Gateway Architecture:** Dedicated gateway modules using `@nestjs/websockets` and `@nestjs/platform-socket.io` scoped to specific namespaces (e.g., `/deals`).
- **Room Lifecycle Management:** Rooms dynamically created per deal (`deal_${dealId}`) or messaging thread (`dm_${threadId}`).
- **Memory Leak Elimination:** Implement `handleDisconnect(client: Socket)` to clean up active listeners and leave joined rooms when clients disconnect.
- **Heartbeat:** Configure 25-second ping intervals with 20-second timeouts to prune disconnected mobile connections.

---

## 6. Security, Authentication & Dual-JWT Lifecycle
- **Tokens:**
  - Access Token: 15-minute lifespan, cryptographically signed, carrying user role and permissions.
  - Refresh Token: 7-day lifespan, securely hashed and stored in database/Redis with single-use rotation.
- **Security Headers:** `@fastify/helmet` enabled with strict Content Security Policy (CSP) and CORS configuration.
- **Rate Limiting:** Dedicated rate limiting guards on authentication and transaction endpoints (`@nestjs/throttler`).

---

## 7. Resilient Offline Fallback Mocks
- In local development or isolated testing environments where a live PostgreSQL instance may be disconnected, backend endpoints MUST provide graceful, typed fallback mock responses matching the exact DTO schema.
- This ensures frontend and mobile clients can build, navigate, and test end-to-end without blocking on external database infrastructure.

---

## 8. Verification & Quality Gates
Every backend modification must pass:
1. `npm run build` (`nest build`) -> 0 errors.
2. `npm run typecheck` (`tsc --noEmit`) -> 0 errors.
3. `npm run lint` -> 0 errors and 0 warnings.
4. `npm run test` -> 100% passing Jest unit and integration tests.

---

## 9. Mandatory Specialist Reuse Instructions
- All backend tasks, database migrations, API contract alignments, and WebSocket updates MUST be assigned to the persistent **Staff Backend & Distributed Systems Engineer** (`specialist_backend_engineer`).
- NEVER spawn one-off duplicate backend workers (e.g., `worker_backend_2`, `worker_remediation`).
- Preserve working context, DTO definitions, and schema mappings in the specialist's assigned directory.
