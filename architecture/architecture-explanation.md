# Vacation Rental Marketplace — Production Architecture

This document details the high-level production architecture for a scalable, global vacation rental marketplace (such as Airbnb). It contrasts the **Production-Scale Microservices & Data Infrastructure** with our **Frontend Assessment Scope**.

![Production Architecture Diagram](production-architecture.png)

---

## 1. Assessment Scope vs. Production Architecture

| Architectural Domain | Frontend Take-Home Assessment Scope | Production-Scale System |
| :--- | :--- | :--- |
| **Frontend Architecture** | Desktop SPA (`React 19` + `Vite`), single codebase | Distributed Web SPA + iOS/Android Native Apps |
| **State Management** | Local React state (`useState`, `useRef`) | Redux Toolkit / React Query + Local Persistence |
| **Data Layer** | Static JavaScript schema (`listingData.js`) | Dynamic REST / GraphQL APIs via API Gateway |
| **Media Assets** | Local `/public/images/` static files | Dynamic Image Resizing & Global CDN Delivery |
| **Authentication** | Unauthenticated public view | OAuth2.0 / OpenID Connect + JWT Access Tokens |
| **Database & Cache** | None (Client-side memory) | PostgreSQL Primary/Replica + Redis Cluster |

---

## 2. Production Tier Breakdown

### A. Edge & API Gateway Tier
1. **Cloudflare / AWS CloudFront CDN**: Delivers static React bundles, dynamic image transformations (WebP/AVIF formatting based on client Accept headers), and global low-latency edge caching.
2. **Web Application Firewall (WAF)**: Filters malicious traffic, SQL injection attempts, bot scrapers, and DDoS attacks.
3. **Kong / Envoy API Gateway**: Handles API routing, rate limiting, request validation, CORS management, and JWT authentication termination.

### B. Microservices Cluster (Kubernetes Orchestration)
1. **Listing Service**: Manages property details, room configurations, host rules, and metadata.
2. **Reservation & Calendar Engine**: Manages real-time booking holds, optimistic locking for date availability, and calendar sync (iCal).
3. **Search & Discovery Engine**: Powers instant geo-spatial search queries (radius search, bounding box), pricing filters, and ranking algorithms.
4. **Payment & Payout Gateway**: Integrates with Stripe / Adyen for multi-currency guest payments, escrow holds, and host payouts.

### C. Data Storage, Search & Caching Tier
1. **PostgreSQL (Primary + Read Replicas)**: ACID-compliant relational data store for bookings, payments, host records, and transactional state.
2. **Redis Cluster**: Distributed in-memory cache for pricing calculations, session states, search query results, and rate limiting counters.
3. **Elasticsearch Cluster**: Inverted index engine for high-performance geospatial queries, keyword search, and fuzzy matching.
4. **AWS S3 / Cloudflare R2**: Object storage for original and transformed property photography, host identification docs, and receipts.
