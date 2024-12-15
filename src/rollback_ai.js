const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function analyzeLogsForRollback(logs) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        // Mock simple logic
        const requiresRollback = logs.includes("FATAL: password authentication failed");
        return {
            requiresRollback,
            reason: requiresRollback ? "Authentication failure detected in application logs post-rotation." : "System stable."
        };
    }

    const systemPrompt = \`You are a Senior DevSecOps AI.
    Analyze the provided application error logs immediately following a database password rotation.
    Determine if the errors are related to Authentication (e.g., 'password authentication failed', 'Access denied').
    If yes, trigger a rollback.
    
    Output JSON ONLY:
    {
      "requiresRollback": boolean,
      "reason": "string"
    }\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: \`Application Logs:\\n\${logs}\` }
            ],
            temperature: 0.1,
        });

        const content = response.choices[0].message.content || "{}";
        return JSON.parse(content);
    } catch (error) {
        throw new Error(\`AI Analysis Failed: \${error.message}\`);
    }
}

module.exports = { analyzeLogsForRollback };
