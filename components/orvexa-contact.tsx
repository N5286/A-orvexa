export function OrvexaContact() {
    return (
        <section id="contact" className="w-full py-20 bg-secondary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
                        Contact Us
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
                        Let&apos;s bring your vision to life.
                    </h2>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="p-8 bg-card rounded border border-border">
                        <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                            Book a Consultation
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Reach out and we&apos;ll help you plan the perfect interior experience for your space.
                        </p>
                    </div>

                    <div className="p-8 bg-card rounded border border-border">
                        <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                            Message Us
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            Chat with us directly on WhatsApp and get a fast response from our design team.
                        </p>
                        <a
                            href="https://wa.me/254716940297"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                        >
                            Open WhatsApp
                        </a>
                    </div>

                    <div className="p-8 bg-card rounded border border-border">
                        <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                            Contact Details
                        </h3>
                        <ul className="space-y-4 text-muted-foreground">
                            <li>
                                <strong className="text-foreground">Phone:</strong> +254 716 940 297
                            </li>
                            <li>
                                <strong className="text-foreground">Email:</strong> info@orvexainteriors.com
                            </li>
                            <li>
                                <strong className="text-foreground">Location:</strong> Nairobi, Kenya
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
