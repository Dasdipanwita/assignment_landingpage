'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Rocket } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                <Rocket className="h-6 w-6 text-primary" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-foreground">LaunchUI</span>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link href="#features" className="text-muted hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Features
                            </Link>
                            <Link href="#testimonials" className="text-muted hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Testimonials
                            </Link>
                            <Link href="#pricing" className="text-muted hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Pricing
                            </Link>
                            <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/25">
                                Get Started
                            </button>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-muted hover:text-foreground hover:bg-surface focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-background border-b border-surface animate-in slide-in-from-top-5 fade-in duration-200">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="#features" className="text-muted hover:text-foreground block px-3 py-2 rounded-md text-base font-medium">
                            Features
                        </Link>
                        <Link href="#testimonials" className="text-muted hover:text-foreground block px-3 py-2 rounded-md text-base font-medium">
                            Testimonials
                        </Link>
                        <Link href="#pricing" className="text-muted hover:text-foreground block px-3 py-2 rounded-md text-base font-medium">
                            Pricing
                        </Link>
                        <div className="pt-4">
                            <button className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-3 rounded-lg text-base font-medium transition-colors shadow-lg shadow-primary/25">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
