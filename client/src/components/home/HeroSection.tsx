import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CalendarCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 items-center">
          {/* Left Side: Text Content */}
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Empowering Neurodiverse Students to Thrive in College and Beyond
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Expert educational consulting for students with learning
              differences, ADHD, and Autism. We guide you to the right college
              and the right support.
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">
                <CalendarCheck className="mr-2 h-6 w-6" />
                Book a Free Discovery Call
              </Link>
            </Button>
          </div>

          {/* Right Side: Visual */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/images/hero-students-collaborating.jpg"
              alt="Diverse group of students collaborating with an instructor in a bright, modern classroom setting."
              className="rounded-lg shadow-xl object-cover w-full max-w-[500px] h-auto aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
