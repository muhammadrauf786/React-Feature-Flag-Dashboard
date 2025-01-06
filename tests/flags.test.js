const { setFlag, getFlag } = require('../src/backend/redis_client');

describe('Redis/MemCache Client', () => {
    it('should correctly set and get flags even without redis connection', async () => {
        await setFlag('test_flag', { enabled: true, rules: [] });
        const flag = await getFlag('test_flag');
        expect(flag).toBeDefined();
        expect(flag.enabled).toBe(true);
    });
});
