require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { getFlag, setFlag, getAllFlags } = require('./redis_client');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

// Generate ETag for Cache Invalidation
function generateETag(data) {
    return '"' + crypto.createHash('md5').update(JSON.stringify(data)).digest('hex') + '"';
}

// GET /api/flags/evaluate - Evaluates a flag for a specific user
app.post('/api/flags/evaluate', async (req, res) => {
    try {
        const { flagKey, userContext } = req.body;
        const flag = await getFlag(flagKey);
        
        if (!flag) return res.status(404).json({ error: 'Flag not found' });
        
        let isEnabled = flag.enabled;
        
        // Complex rule evaluation
        if (isEnabled && flag.rules && flag.rules.length > 0) {
            // Simplified evaluator for the demo
            isEnabled = flag.rules.some(rule => {
                if (rule.operator === 'ENDS_WITH') {
                    return userContext[rule.property]?.endsWith(rule.value);
                }
                if (rule.operator === 'EQUALS') {
                    return userContext[rule.property] === rule.value;
                }
                return false;
            });
        }

        const responsePayload = { flag: flagKey, isEnabled };
        const eTag = generateETag(responsePayload);
        
        res.setHeader('ETag', eTag);
        res.json(responsePayload);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /api/flags/generate-rule - AI JSON generation
app.post('/api/flags/generate-rule', async (req, res) => {
    try {
        const { naturalLanguage } = req.body;
        
        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return res.json({
                rules: [{ operator: 'ENDS_WITH', property: 'email', value: '@apple.com' }]
            });
        }

        const systemPrompt = \`You are a Feature Flag Rule Generator.
        Translate the user's natural language targeting rule into strict JSON.
        Allowed Operators: EQUALS, CONTAINS, ENDS_WITH, STARTS_WITH, GREATER_THAN.
        Output format ONLY: { "rules": [ { "operator": "...", "property": "...", "value": "..." } ] }\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: naturalLanguage }
            ],
            temperature: 0.1,
        });

        res.json(JSON.parse(response.choices[0].message.content));

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(\`🚀 Edge API listening on port \${PORT}\`);
    // Seed some mock data
    setFlag('new_dashboard', { enabled: true, rules: [] });
    setFlag('beta_feature', { enabled: true, rules: [{ operator: 'EQUALS', property: 'country', value: 'CA' }] });
});
