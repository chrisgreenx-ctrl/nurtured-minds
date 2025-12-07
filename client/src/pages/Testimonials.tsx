import { Link } from "wouter";
import MainLayout from "@/components/layout/MainLayout";
import TestimonialDisplayBlock from "@/components/testimonials/TestimonialDisplayBlock";
import { Button } from "@/components/ui/button";
import { CalendarCheck } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";

// Default testimonials data (used when database is empty)
const defaultTestimonials = [
  {
    id: 1,
    quote:
      "With two daughters having learning challenges, Nurtured Minds helped us navigate the entire college application journey. From researching colleges with the right support systems (IEP/504) to providing expert essay coaching for UC applications, their professional and caring approach was invaluable. My daughter now attends one of the colleges they suggested. We whole heartedly recommend them to any family.",
    attribution: "Parent of two Nurtured Minds clients",
    photoUrl: null,
  },
  {
    id: 2,
    quote:
      "Cheri was instrumental in helping my son find the right college fit. Her understanding of his ADHD and learning style made all the difference. She didn't just help with applications; she helped him understand himself better and advocate for his needs. He's now thriving at a school that truly supports him.",
    attribution: "Mother of a College Sophomore",
    photoUrl: null,
  },
  {
    id: 3,
    quote:
      "The executive function coaching my daughter received was transformative. She went from constantly struggling with deadlines and organization to managing her time effectively and feeling confident about her abilities. Nurtured Minds gave her tools she'll use for life.",
    attribution: "Parent of a High School Junior",
    photoUrl: null,
  },
  {
    id: 4,
    quote:
      "As a student on the autism spectrum, I was terrified of the college transition. Nurtured Minds helped me prepare not just academically, but socially and emotionally. They connected me with resources I didn't know existed and helped me build the confidence to succeed independently.",
    attribution: "College Freshman, former Nurtured Minds student",
    photoUrl: null,
  },
  {
    id: 5,
    quote:
      "Cheri's personalized approach was exactly what our family needed. She took the time to truly understand our son's strengths and challenges, and her recommendations were spot-on. The college he's attending now has an amazing support system, and he's happier than we've ever seen him.",
    attribution: "Parents of a College Junior",
    photoUrl: null,
  },
];

export default function Testimonials() {
  const { data: testimonialsData, isLoading } = trpc.testimonials.list.useQuery();

  // Use database testimonials if available, otherwise use defaults
  const testimonials =
    testimonialsData && testimonialsData.length > 0
      ? testimonialsData
      : defaultTestimonials;

  return (
    <MainLayout>
      {/* Header Section */}
      <header className="py-12 bg-muted">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Success Stories
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from families who have experienced the Nurtured Minds
            difference. Their journeys inspire us every day.
          </p>
        </div>
      </header>

      {/* Testimonials Grid */}
      <main className="container py-12 md:py-16">
        {isLoading ? (
          <div className="space-y-8 max-w-4xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialDisplayBlock
                key={testimonial.id}
                quote={testimonial.quote}
                attribution={testimonial.attribution}
                photoUrl={testimonial.photoUrl}
              />
            ))}
          </div>
        )}

        {/* CTA Section */}
        <section className="mt-16 text-center py-12 bg-muted rounded-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join the many families who have found success with Nurtured Minds.
            Schedule your free discovery call today.
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/contact">
              <CalendarCheck className="mr-2 h-5 w-5" />
              Book a Free Discovery Call
            </Link>
          </Button>
        </section>
      </main>
    </MainLayout>
  );
}
