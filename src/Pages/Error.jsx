import React from 'react';
import { Link, useRouteError } from 'react-router-dom';

const Error = () => {
    const error = useRouteError();

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center px-6">
            <div className="max-w-md text-center">
                {/* Animated Icon/Text Section */}
                <div className="relative">
                    <h1 className="text-9xl font-black text-primary/10 select-none">404</h1>
                    <p className="text-2xl font-bold tracking-tight text-base-content sm:text-4xl absolute inset-0 flex items-center justify-center">
                        Uh-oh!
                    </p>
                </div>

                <div className="mt-6">
                    <h2 className="text-xl font-semibold text-base-content">
                        Page Not Found
                    </h2>
                    <p className="mt-4 text-base-content/70">
                        Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
                    </p>
                    
                    {/* Display Technical Error if available */}
                    {error && (
                        <div className="mt-4 p-2 bg-error/10 border border-error/20 rounded-lg text-error text-xs font-mono inline-block">
                            {error.statusText || error.message}
                        </div>
                    )}

                    <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                        <Link
                            to="/"
                            className="btn btn-primary px-8 shadow-lg shadow-primary/20"
                        >
                            Back to Home
                        </Link>
                        
                        <button 
                            onClick={() => window.history.back()}
                            className="btn btn-outline btn-ghost"
                        >
                            Go Back
                        </button>
                    </div>
                </div>

                {/* Footer decorations */}
                <div className="mt-12 flex justify-center gap-4 opacity-50">
                    <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-secondary animate-bounce [animation-delay:-.3s]"></div>
                    <div className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:-.5s]"></div>
                </div>
            </div>
        </div>
    );
};

export default Error;