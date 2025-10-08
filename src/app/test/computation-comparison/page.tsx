import Link from 'next/link';

export default function ComputationComparisonPage() {
    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start max-w-4xl">
                <h1 className="text-3xl font-bold text-center">Server vs Client Computation Examples</h1>
                
                <div className="grid md:grid-cols-2 gap-8 w-full">
                    {/* Server-side example */}
                    <div className="border rounded-lg p-6 bg-green-50">
                        <h2 className="text-xl font-semibold mb-4 text-green-800">Server-Side Computation</h2>
                        <p className="mb-4 text-sm text-gray-700">
                            Computations happen on the server before the page is sent to the browser.
                        </p>
                        <ul className="mb-4 text-sm space-y-1">
                            <li>• Runs during build time or request time</li>
                            <li>• No JavaScript needed in browser</li>
                            <li>• Faster initial page load</li>
                            <li>• SEO-friendly</li>
                            <li>• Can access server resources</li>
                        </ul>
                        <Link 
                            href="/test/server-computation"
                            className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                            View Server Example
                        </Link>
                    </div>

                    {/* Client-side example */}
                    <div className="border rounded-lg p-6 bg-blue-50">
                        <h2 className="text-xl font-semibold mb-4 text-blue-800">Client-Side Computation</h2>
                        <p className="mb-4 text-sm text-gray-700">
                            Computations happen in the browser after the page loads.
                        </p>
                        <ul className="mb-4 text-sm space-y-1">
                            <li>• Runs in the user's browser</li>
                            <li>• Interactive and dynamic</li>
                            <li>• Can respond to user actions</li>
                            <li>• Uses browser resources</li>
                            <li>• May cause loading delays</li>
                        </ul>
                        <Link 
                            href="/test/client-computation"
                            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            View Client Example
                        </Link>
                    </div>
                </div>

                <div className="mt-8 p-4 bg-gray-100 rounded-lg">
                    <h3 className="font-semibold mb-2">Key Differences:</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <h4 className="font-medium text-green-800">Server-Side (SSR/SSG)</h4>
                            <ul className="space-y-1">
                                <li>• Computed before page delivery</li>
                                <li>• Static or server-rendered content</li>
                                <li>• Better for SEO and performance</li>
                                <li>• No client-side JavaScript required</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium text-blue-800">Client-Side (CSR)</h4>
                            <ul className="space-y-1">
                                <li>• Computed after page loads</li>
                                <li>• Interactive and responsive</li>
                                <li>• Can update without page refresh</li>
                                <li>• Requires JavaScript enabled</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
