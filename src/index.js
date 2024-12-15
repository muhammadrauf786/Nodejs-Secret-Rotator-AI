require('dotenv').config();
const { rotateSecret } = require('./rotator');
const { analyzeLogsForRollback } = require('./rollback_ai');
const { simulateHealthCheck } = require('./rds_connector');

async function main() {
    console.log("🔐 Starting Node.js Secret Rotator AI...");
    
    const secretId = process.env.SECRET_ID || 'mock-db-secret';
    let newPassword;

    try {
        console.log(\`🔄 Rotating secret: \${secretId}\`);
        newPassword = await rotateSecret(secretId);
        console.log("✅ Secret rotation phase 1 completed. New password staged.");
        
        console.log("🩺 Running application health check...");
        const healthLog = simulateHealthCheck(newPassword);
        
        console.log("🧠 Analyzing health logs via AI...");
        const analysis = await analyzeLogsForRollback(healthLog);
        
        if (analysis.requiresRollback) {
            console.error(\`⚠️  ROLLBACK TRIGGERED: \${analysis.reason}\`);
            console.log("⏪ Reverting to previous secret state...");
            // In a real scenario, this would call AWS Secrets Manager to restore 'AWSPREVIOUS'
            console.log("✅ Rollback successful. System restored.");
        } else {
            console.log("✅ Health check passed. Finalizing rotation and revoking old credentials.");
        }
        
    } catch (error) {
        console.error("❌ Fatal Rotation Error:", error.message);
    }
}

main();
