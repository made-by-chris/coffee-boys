'use client';

import { useState, useEffect } from 'react';

// Client-side computation example
// This runs in the browser after the page loads

export default function ClientComputationPage() {
    const [clientTime, setClientTime] = useState<string>('');
    const [fibResult, setFibResult] = useState<number | null>(null);
    const [processedData, setProcessedData] = useState<number | null>(null);
    const [isComputing, setIsComputing] = useState(false);

    // Client-side computation functions
    const fibonacci = (n: number): number => {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    };

    const processData = () => {
        const data = Array.from({ length: 1000 }, (_, i) => i);
        return data
            .map(x => x * x)
            .filter(x => x % 2 === 0)
            .reduce((sum, x) => sum + x, 0);
    };

    const runComputations = async () => {
        setIsComputing(true);
        
        // Update time (client-side)
        setClientTime(new Date().toISOString());
        
        // Simulate async computation to show it's happening on client
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Run heavy computations on client
        const fib = fibonacci(35);
        const processed = processData();
        
        setFibResult(fib);
        setProcessedData(processed);
        setIsComputing(false);
    };

    useEffect(() => {
        // Initial client-side time
        setClientTime(new Date().toISOString());
    }, []);

    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                <h1 className="text-2xl font-bold">Client-Side Computation</h1>
                <div className="space-y-4">
                    <p><strong>Client Time:</strong> {clientTime}</p>
                    <p><strong>Fibonacci(35):</strong> {fibResult ?? 'Not computed yet'}</p>
                    <p><strong>Processed Data Sum:</strong> {processedData ?? 'Not computed yet'}</p>
                    
                    <button 
                        onClick={runComputations}
                        disabled={isComputing}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
                    >
                        {isComputing ? 'Computing...' : 'Run Computations'}
                    </button>
                    
                    <p className="text-sm text-gray-600">
                        These computations happen in your browser after you click the button.
                        The page loads first, then computations run on the client.
                    </p>
                </div>
            </main>
        </div>
    );
}
