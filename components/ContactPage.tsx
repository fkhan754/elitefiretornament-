
import React, { useState } from 'react';

const PageHero: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <section className="bg-gradient-to-br from-gray-50 to-gray-200 pt-32 pb-20 text-center">
        <div className="container mx-auto px-5">
            <h1 className="text-5xl md:text-6xl font-black mb-5 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {title}
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">{subtitle}</p>
        </div>
    </section>
);

const ContactItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
        <i className={`fas ${icon} text-2xl text-primary w-8 text-center`}></i>
        <div>
            <h3 className="font-bold text-primary">{title}</h3>
            <p className="text-text-muted">{children}</p>
        </div>
    </div>
);

const ContactPage: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const formRef = React.useRef<HTMLFormElement>(null);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        
        fetch("https://formspree.io/f/xzzvdgov", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                setIsSubmitted(true);
                formRef.current?.reset();
                setTimeout(() => setIsSubmitted(false), 5000); // Hide message after 5s
            } else {
                alert("Oops! There was a problem submitting your form.");
            }
        }).catch(error => {
            alert("Oops! There was a problem submitting your form.");
        });
    };

    return (
        <div>
            <PageHero title="CONTACT & REGISTRATION" subtitle="Get in touch with us or register for upcoming tournaments" />

            <section className="py-24 bg-light">
                <div className="container mx-auto px-5">
                    <div className="flex flex-wrap lg:flex-nowrap gap-10 lg:gap-20">
                        {/* Contact Info */}
                        <div className="w-full lg:w-2/5">
                            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
                            <p className="text-lg text-text-muted mb-8">Have questions about our tournaments or need assistance with registration? Reach out to us through any of the following channels.</p>
                            <div className="space-y-5">
                                <ContactItem icon="fa-instagram" title="Instagram">@elitefiretournaments</ContactItem>
                                <ContactItem icon="fa-telegram" title="Telegram">t.me/elitefiretournaments</ContactItem>
                                <ContactItem icon="fa-envelope" title="Email">support@elitefiretournaments.com</ContactItem>
                                <ContactItem icon="fa-clock" title="Response Time">Within 24 hours</ContactItem>
                            </div>
                        </div>

                        {/* Registration Form */}
                        <div className="w-full lg:w-3/5 bg-white p-8 rounded-2xl shadow-2xl border border-gray-200/80">
                            <h2 className="text-3xl font-bold mb-2">Tournament Registration</h2>
                            <p className="text-text-muted mb-8">Fill out the form below to reserve your slot for the next tournament.</p>
                            
                            {isSubmitted ? (
                                <div className="p-6 text-center bg-success/10 border-l-4 border-success rounded-lg">
                                    <h3 className="font-bold text-success text-xl">Registration Successful!</h3>
                                    <p className="text-text-muted mt-2">Thank you for registering. Tournament details will be sent to you via Instagram or Telegram before the match.</p>
                                </div>
                            ) : (
                                <form ref={formRef} onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="form-group">
                                            <label htmlFor="name" className="form-label">Full Name</label>
                                            <input type="text" id="name" name="name" className="form-control" required />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="ffid" className="form-label">Free Fire ID</label>
                                            <input type="text" id="ffid" name="free_fire_id" className="form-control" required placeholder="e.g., 1234567890" />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="mobile" className="form-label">Mobile Number</label>
                                            <input type="tel" id="mobile" name="mobile" className="form-control" required placeholder="e.g., 9876543210" />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">Email Address</label>
                                            <input type="email" id="email" name="email" className="form-control" placeholder="e.g., yourname@example.com" />
                                        </div>
                                        <div className="form-group md:col-span-2">
                                            <label htmlFor="tournament" className="form-label">Tournament Type</label>
                                            <select id="tournament" name="tournament_type" className="form-control" required>
                                                <option value="">Select Tournament</option>
                                                <option value="3-Round">3-Round Tournament (₹50)</option>
                                                <option value="5-Round">5-Round Tournament (₹50)</option>
                                            </select>
                                        </div>
                                        <div className="form-group md:col-span-2">
                                            <label htmlFor="message" className="form-label">Additional Notes (Optional)</label>
                                            <textarea id="message" name="message" className="form-control min-h-[120px]" placeholder="Any special requests or questions..."></textarea>
                                        </div>
                                    </div>
                                    <button type="submit" className="btn-primary w-full mt-6">Register Now</button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;