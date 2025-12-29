import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none">
                <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-white/5 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
                    <span className="text-sm font-medium text-muted">v2.0 is now live</span>
                </div>

                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                    <span className="text-foreground">Build products </span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                        faster than ever
                    </span>
                </h1>

                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    Deploy your landing page in minutes with our modern, high-performance templates.
                    Focus on your business, not the boilerplate.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    <Link
                        href="#"
                        className="group flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
                    >
                        Start Building Free
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        href="#"
                        className="group flex items-center justify-center gap-2 px-8 py-4 bg-surface hover:bg-surface/80 text-foreground border border-white/5 rounded-xl font-semibold text-lg transition-all hover:scale-105"
                    >
                        View Demo
                    </Link>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-muted animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-secondary" />
                        <span>No credit card required</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-secondary" />
                        <span>14-day free trial</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-secondary" />
                        <span>Cancel anytime</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
