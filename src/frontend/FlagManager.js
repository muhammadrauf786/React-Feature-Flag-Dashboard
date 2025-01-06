import React, { useState } from 'react';

export default function FlagManager({ flagKey }) {
    const [prompt, setPrompt] = useState('');
    const [rules, setRules] = useState([]);
    const [loading, setLoading] = useState(false);

    const generateRule = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:3000/api/flags/generate-rule', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ naturalLanguage: prompt })
            });
            const data = await res.json();
            setRules(data.rules);
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">{flagKey}</h2>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Enabled</div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">AI Targeting Rules</h3>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        placeholder="e.g., Only for users where email ends in @apple.com"
                        className="flex-1 p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button 
                        onClick={generateRule}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                    >
                        {loading ? 'Generating...' : 'Generate JSON'}
                    </button>
                </div>
            </div>
            
            {rules.length > 0 && (
                <div className="bg-slate-900 text-green-400 p-4 rounded-md overflow-x-auto text-sm font-mono">
                    <pre>{JSON.stringify({ rules }, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}
