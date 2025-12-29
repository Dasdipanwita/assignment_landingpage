import { Zap, Shield, Smartphone, Globe, BarChart, Layers } from 'lucide-react';

const content = [
    {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Optimized for speed with zero-config caching and edge delivery.',
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'Bank-grade security standards with automated compliance checks.',
    },
    {
        icon: Smartphone,
        title: 'Mobile First',
        description: 'Responsive design that works perfectly on every device, everywhere.',
    },
    {
        icon: Globe,
        title: 'Global Scale',
        description: 'Deploy to 35+ regions automatically with a single click.',
    },
    {
        icon: BarChart,
        title: 'Real-time Analytics',
        description: 'Detailed insights into your traffic, performance, and user behavior.',
    },
    {
        icon: Layers,
        title: 'Seamless Integration',
        description: 'Connect with your favorite tools and services in seconds.',
    },
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-surface/30 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Everything you need to <span className="text-primary">scale</span>
                    </h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Our platform provides powerful tools to help you build, deploy, and manage your applications with ease.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {content.map((item, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl bg-background border border-surface hover:border-primary/50 transition-colors duration-300"
                        >
                            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                <item.icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                            <p className="text-muted leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
