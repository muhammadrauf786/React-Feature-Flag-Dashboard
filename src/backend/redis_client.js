const Redis = require('ioredis');

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: 1, // fast fail if no local redis running
});

redis.on('error', (err) => {
    console.warn("⚠️ Redis not connected (Running in memory fallback mode)");
});

// Fallback memory cache if Redis isn't running locally
const memCache = {};

async function setFlag(key, data) {
    try {
        if (redis.status === 'ready') {
            await redis.set(\`flag:\${key}\`, JSON.stringify(data));
        } else {
            memCache[key] = data;
        }
    } catch(e) {
        memCache[key] = data;
    }
}

async function getFlag(key) {
    try {
        if (redis.status === 'ready') {
            const val = await redis.get(\`flag:\${key}\`);
            return val ? JSON.parse(val) : null;
        }
        return memCache[key] || null;
    } catch (e) {
        return memCache[key] || null;
    }
}

module.exports = { getFlag, setFlag, redis };
