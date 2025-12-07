import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Linkedin, Facebook, Instagram, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for subscribing! Feature coming soon.");
  };

  return (
    <footer className="bg-muted text-muted-foreground py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Column 1: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-foreground hover:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-foreground hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-foreground hover:underline"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-foreground hover:underline"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-foreground hover:underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Legal & Support */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Legal & Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-foreground hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-foreground hover:underline"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="hover:text-foreground hover:underline"
                >
                  Accessibility Statement
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Information & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Contact Us
            </h3>
            <div className="space-y-2 mb-6">
              <p className="flex items-center">
                <Phone size={16} className="mr-2" />
                <a href="tel:9494631886" className="hover:text-foreground">
                  (949) 463-1886
                </a>
              </p>
              <p className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a
                  href="mailto:cheri@nurturedminds.net"
                  className="hover:text-foreground"
                >
                  cheri@nurturedminds.net
                </a>
              </p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-4">
              Stay Updated
            </h3>
            <form
              className="flex flex-col sm:flex-row gap-2"
              onSubmit={handleNewsletterSubmit}
            >
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-background flex-grow"
                aria-label="Email for newsletter"
              />
              <Button type="submit" variant="outline">
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-2">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Bottom Row: Copyright & Social Media */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-muted-foreground mb-4 md:mb-0">
            &copy; {currentYear} Nurtured Minds. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              aria-label="Nurtured Minds on LinkedIn"
              className="text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                toast.info("LinkedIn link coming soon");
              }}
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              aria-label="Nurtured Minds on Facebook"
              className="text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                toast.info("Facebook link coming soon");
              }}
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              aria-label="Nurtured Minds on Instagram"
              className="text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                toast.info("Instagram link coming soon");
              }}
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        {/* Admin Link */}
        <div className="mt-6 text-center">
          <Link
            href="/admin"
            className="text-xs text-muted-foreground/50 hover:text-muted-foreground"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
