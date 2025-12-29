import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'CTO at TechFlow',
        content: "This platform has completely transformed how we build and deploy. The speed and security are unmatched.",
        stars: 5,
    },
    {
        name: 'Michael Ross',
        role: 'Founder of Designify',
        content: "I've tried every solution out there, but this is the only one that truly delivers on its promises. Highly recommended!",
        stars: 5,
    },
    {
        name: 'Jessica Wong',
        role: 'Lead Developer',
        content: "The developer experience is incredible. It just works out of the box, saving us hours of configuration time.",
        stars: 5,
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Loved by <span className="text-secondary">developers</span>
                    </h2>
                    <p className="text-muted text-lg">
                        Join thousands of satisfied users who build with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-2xl bg-surface/50 backdrop-blur-sm border border-surface hover:border-secondary/50 transition-colors"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.stars)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                                ))}
                            </div>
                            <p className="text-foreground/90 mb-6 italic">&quot;{testimonial.content}&quot;</p>
                            <div>
                                <h4 className="font-semibold">{testimonial.name}</h4>
                                <p className="text-sm text-muted">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
