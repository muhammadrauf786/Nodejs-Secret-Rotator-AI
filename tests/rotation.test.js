const { analyzeLogsForRollback } = require('../src/rollback_ai');

describe('AI Rollback Engine', () => {
    it('should trigger rollback on authentication failures', async () => {
        process.env.OPENAI_API_KEY = 'mock'; // Force mock behavior
        const log = "FATAL: password authentication failed for user";
        const result = await analyzeLogsForRollback(log);
        expect(result.requiresRollback).toBe(true);
    });

    it('should NOT trigger rollback on successful logs', async () => {
        process.env.OPENAI_API_KEY = 'mock';
        const log = "INFO Application healthy";
        const result = await analyzeLogsForRollback(log);
        expect(result.requiresRollback).toBe(false);
    });
});
