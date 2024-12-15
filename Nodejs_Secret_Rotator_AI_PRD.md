# Product Requirements Document (PRD)

**Project Title:** Node.js Secret Rotator AI
**Category:** Full Stack Cloud & DevOps
**Target Audience:** SREs, Security Engineers.

## 1. Executive Summary & Objective
Rotating database passwords is a terrifying chore. The "Node.js Secret Rotator AI" is a secure AWS Lambda (or cron script). It connects to AWS Secrets Manager, generates a new secure password, updates the RDS database, and restarts the required EC2 instances. If a rotation fails, the AI analyzes the deployment logs to immediately rollback the change.

## 2. Core Features & Capabilities
- **AWS Secrets Manager Integration:** Uses `@aws-sdk/client-secrets-manager` to safely handle lifecycle hooks.
- **Database Mutation:** Uses `pg` to execute `ALTER USER ... PASSWORD ...` dynamically.
- **AI Rollback Engine:** If the application health check fails after rotation, the LLM reads the error trace to confirm it's an Auth issue before initiating a rollback to the previous secret.

## 3. Technical Specifications & Architecture
- **Language:** Node.js (JavaScript).
- **Paradigm:** Security Automation / Lambda.
- **Dependencies:** `@aws-sdk/client-secrets-manager`, `pg`, `openai`.

### 3.1 Required Directory Structure
```text
Nodejs_Secret_Rotator_AI/
├── Nodejs_Secret_Rotator_AI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── rotator.js
│   ├── rollback_ai.js
│   └── rds_connector.js
└── tests/
    └── rotation.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "DevSecOps Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Node Secret Rotator script`.
  - **Commit 2:** Message: `Add AWS Secrets Manager SDK and PostgreSQL mutation logic`.
  - **Commit 3:** Message: `Integrate AI-driven log analysis and automated rollback`.

## 5. Security & Edge Cases
- **Zero Downtime:** Changing a DB password instantly drops active connections. The rotation script MUST support the "Double Password" strategy (where valid connections can use either the old or new password for 24 hours) before fully revoking the old secret.
