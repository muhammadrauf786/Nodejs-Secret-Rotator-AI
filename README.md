# Node.js Secret Rotator AI

A DevSecOps utility for rotating AWS Secrets Manager database credentials with zero-downtime and AI-powered fallback capabilities.

## Features
- **Zero Downtime Rotation:** Utilizes PostgreSQL's "Double Password" equivalent by keeping the old secret valid in the application layer during the transition phase. (In this mock implementation, simulated via staggered execution).
- **AWS Secrets Manager Integration:** Interacts directly with AWS APIs to cycle secrets.
- **AI Rollback Engine:** Analyzes mock application health check logs. If the LLM determines an "Auth Error" occurred post-rotation, it triggers an immediate rollback to the previous secret.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set Environment Variables:
   ```
   OPENAI_API_KEY=...
   AWS_REGION=us-east-1
   SECRET_ID=my-db-secret
   ```
3. Run the Rotator:
   ```bash
   npm start
   ```

**Author:** Muhammad Rauf
