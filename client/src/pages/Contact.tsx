import { useEffect } from "react";
import MainLayout from "@/components/layout/MainLayout";
import { ContactForm } from "@/components/contact/ContactForm";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  // Load Calendly widget script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <MainLayout>
      <div className="bg-background text-foreground">
        {/* Header */}
        <header className="py-12 bg-muted">
          <div className="container text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to answer your questions and help you schedule your
              free discovery call. Reach out to us using the form below or
              through our contact details.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="container py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Column: Contact Info & Form */}
            <section className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Contact Information
                </h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-secondary" />
                    <a
                      href="tel:9494631886"
                      className="hover:text-foreground transition-colors"
                    >
                      (949) 463-1886
                    </a>
                  </li>
                  <li className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-secondary" />
                    <a
                      href="mailto:cheri@nurturedminds.net"
                      className="hover:text-foreground transition-colors"
                    >
                      cheri@nurturedminds.net
                    </a>
                  </li>
                  <li className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3 text-secondary" />
                    <span>
                      Laguna Niguel, CA (Virtual services available nationwide)
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </section>

            {/* Right Column: Calendly & What to Expect */}
            <section className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Schedule Your Free Discovery Call
                </h2>
                <p className="text-muted-foreground mb-4">
                  This is the primary way to book your initial consultation.
                  Please use the Calendly embed below to find a time that works
                  for you.
                </p>

                {/* Calendly inline widget */}
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/nurturedminds/free-consultation?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=f4a261"
                  style={{ minWidth: "320px", height: "700px" }}
                />
              </div>

              <div className="p-6 bg-muted rounded-lg border">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  What to Expect
                </h3>
                <p className="text-muted-foreground text-sm">
                  After you submit the contact form or book a call via Calendly,
                  we'll aim to respond within 24 business hours. Your free
                  discovery call will typically be a 15-minute chat to discuss
                  your needs and how Nurtured Minds can support your student's
                  journey.
                </p>
              </div>
            </section>
          </div>
        </main>
      </div>
    </MainLayout>
  );
}
