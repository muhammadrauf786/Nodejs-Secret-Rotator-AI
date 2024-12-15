const { SecretsManagerClient, GetRandomPasswordCommand } = require('@aws-sdk/client-secrets-manager');
const { updateDatabasePassword } = require('./rds_connector');

const client = new SecretsManagerClient({ region: process.env.AWS_REGION || 'us-east-1' });

async function rotateSecret(secretId) {
    let newPassword = "MockSecurePassword123!";

    if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_ACCESS_KEY_ID !== 'mock') {
        try {
            const cmd = new GetRandomPasswordCommand({
                PasswordLength: 32,
                ExcludeCharacters: '"@/\\\\'
            });
            const response = await client.send(cmd);
            newPassword = response.RandomPassword;
            
            // In a real AWS Lambda Secret Rotation hook:
            // 1. CreateSecret (AWSPENDING)
            // 2. setSecret (Update DB) -> updateDatabasePassword
            // 3. testSecret
            // 4. finishSecret (Promote to AWSCURRENT)
        } catch (error) {
            console.error("AWS Secrets Manager Error:", error.message);
            throw error;
        }
    }

    // Step 2: Mutate the database
    await updateDatabasePassword('app_user', newPassword);

    return newPassword;
}

module.exports = { rotateSecret };
