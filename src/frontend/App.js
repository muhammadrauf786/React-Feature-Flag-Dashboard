import React from 'react';
import FlagManager from './FlagManager';

export default function App() {
    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Feature Flags</h1>
                    <p className="text-gray-500">Manage rollouts across your application</p>
                </header>
                
                <FlagManager flagKey="new_dashboard" />
                <div className="mt-8"></div>
                <FlagManager flagKey="beta_feature" />
            </div>
        </div>
    );
}
