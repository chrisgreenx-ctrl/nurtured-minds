import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ContactConfirmation() {
  return (
    <MainLayout>
      <div className="min-h-[70vh] flex items-center justify-center py-16 px-4">
        <div className="max-w-lg w-full text-center">
          {/* Success Icon */}
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Thank You for Reaching Out!
          </h1>

          {/* Message */}
          <p className="text-lg text-muted-foreground mb-8">
            Your message has been received. We'll get back to you within 24-48 hours 
            to discuss how we can help your student thrive.
          </p>

          {/* What's Next Section */}
          <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-semibold text-lg mb-3">What Happens Next?</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">1.</span>
                <span>We'll review your message and learn about your needs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">2.</span>
                <span>Cheri will reach out to schedule a free discovery call</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">3.</span>
                <span>Together, we'll create a personalized plan for success</span>
              </li>
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <a
                href="https://calendly.com/cherigaylord/discovery-call"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book a Discovery Call Now
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Return to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
