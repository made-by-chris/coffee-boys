// Server-side computation example
// This runs on the server during build time or request time

interface PageProps {}

export default function ServerComputationPage({}: PageProps) {
    // This computation happens on the server
    const serverTime = new Date().toISOString();
    
    // Complex server-side computation
    const fibonacci = (n: number): number => {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    };
    
    const fibResult = fibonacci(35); // This will be computed on the server
    
    // Server-side data processing
    const data = Array.from({ length: 1000 }, (_, i) => i);
    const processedData = data
        .map(x => x * x)
        .filter(x => x % 2 === 0)
        .reduce((sum, x) => sum + x, 0);
    
    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                <h1 className="text-2xl font-bold">Server-Side Computation</h1>
                <div className="space-y-4">
                    <p><strong>Server Time:</strong> {serverTime}</p>
                    <p><strong>Fibonacci(35):</strong> {fibResult}</p>
                    <p><strong>Processed Data Sum:</strong> {processedData}</p>
                    <p className="text-sm text-gray-600">
                        All these computations happened on the server before the page was sent to your browser.
                    </p>
                </div>
            </main>
        </div>
    );
}
