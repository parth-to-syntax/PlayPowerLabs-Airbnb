# System Architecture Overview

This document provides a high-level explanation of the production architecture diagram (`Architecture.png`), outlining how this frontend implementation would scale into a robust, secure, and highly available property marketplace.

The architecture is divided into seven distinct layers, emphasizing a microservices approach, defense-in-depth security, and asynchronous processing.

## 1. Client & Edge Layer
The public entry point into the system.
* **CDN (Content Delivery Network):** Handles global, low-latency delivery of static assets and property images.
* **WAF (Web Application Firewall):** Provides DDoS protection and filters malicious traffic before it hits the application.
* **Load Balancer:** Distributes incoming HTTPS traffic across healthy frontend and API instances.

## 2. Frontend / Web Layer
* **React / Next.js Web Application:** The consumer-facing UI (represented by this repository). It handles client-side routing and API communication.
* **Security:** Maintains zero secrets on the client side, relying entirely on secure auth states and public configurations.

## 3. API & Application Layer (Private Network)
The core business logic runs in a protected private network, managed by a horizontal pool of stateless backend instances.
* **API Gateway:** Acts as the single entry point for API calls, managing authentication validation, routing, and rate limiting.
* **Microservices:**
  * **Auth / User Service:** Registration, login, and identity management.
  * **Authorization / RBAC:** Enforces strict server-side permissions (Host vs. Guest vs. Admin).
  * **Property / Listing Service:** Manages property inventory and availability.
  * **Search Service:** Handles complex location queries and filtering.
  * **Booking Service:** Orchestrates reservations and the booking lifecycle.
  * **Payment & Review Services:** Processes transactions and handles user ratings.
  * **Notification Service:** Triggers emails and booking alerts.

## 4. Data & Storage Layer
* **PostgreSQL (Primary & Read Replicas):** The relational source of truth for users, listings, bookings, and financial data. Read replicas allow the system to scale heavily read-dominant traffic (like users browsing listings).
* **Redis:** Provides fast, in-memory caching for active sessions and strict rate-limiting.
* **OpenSearch:** Powers the fast, complex, geographical search filtering required by a property marketplace.
* **Object Storage (S3):** Securely stores high-resolution media and signed URLs for property images.

## 5. Security & Identity Management
* **Secrets Manager / Vault:** Strictly controls DB credentials, API keys, and JWT signing keys.
* **Private Data Controls:** The database layer has zero public access. Connections are encrypted, and access follows least-privilege principles.

## 6. Asynchronous Processing Layer
Ensures the main API remains fast by offloading heavy tasks.
* **Message Queue (Kafka/SQS):** Buffers events like new bookings, payment processing, or image uploads.
* **Worker Pool:** Consumes the queue to perform heavy lifting (e.g., resizing uploaded property images, indexing new listings into OpenSearch, or dispatching email notifications) with reliable retry mechanisms.

## 7. Infrastructure & DevOps
* **CI/CD Pipeline (GitHub Actions):** Automates testing and deployment.
* **Security Gates:** Runs SAST (Static Application Security Testing), dependency vulnerability scans, and secret scanning before any code is approved.
* **Kubernetes / Managed Platform:** Orchestrates containerized services, providing auto-scaling, self-healing, and zero-downtime rolling deployments.

## Observability & Auditing
A robust production system requires deep visibility:
* **Monitoring & Alerting:** Tracks infrastructure health and triggers alerts for anomalous behavior or auth spikes.
* **Centralized Logging & Audit Trails:** Securely aggregates application logs and tracks sensitive administrative actions.
* **Disaster Recovery:** Automated, Point-in-Time Recovery (PITR) backups across multiple availability zones.
