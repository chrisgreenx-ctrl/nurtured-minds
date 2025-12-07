import { Link } from "wouter";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";

export default function TestimonialSnippetSection() {
  const { data: testimonials } = trpc.testimonials.list.useQuery();

  // Use first testimonial from DB or fallback
  const testimonial = testimonials?.[0] || {
    quote:
      "With two daughters having learning challenges, Nurtured Minds helped us navigate the entire college application journey. From researching colleges with the right support systems (IEP/504) to providing expert essay coaching for UC applications, their professional and caring approach was invaluable. My daughter now attends one of the colleges they suggested. We whole heartedly recommend them to any family.",
    attribution: "Parent of two Nurtured Minds clients",
  };

  return (
    <section className="w-full bg-background py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative mb-8">
            <Quote className="absolute -top-4 -left-4 md:-top-6 md:-left-6 h-16 w-16 md:h-24 md:w-24 text-secondary/20 transform rotate-0" />
            <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed relative z-10">
              <p>&ldquo;{testimonial.quote}&rdquo;</p>
            </blockquote>
          </div>
          <figcaption className="mt-6 text-md font-semibold text-primary">
            — {testimonial.attribution}
          </figcaption>

          <div className="mt-10">
            <Button
              asChild
              variant="outline"
              className="text-secondary border-secondary hover:bg-secondary/10 hover:text-secondary"
            >
              <Link href="/testimonials">Read More Success Stories</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
