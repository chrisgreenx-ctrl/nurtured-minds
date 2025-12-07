import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function FinalCTASection() {
  return (
    <section className="w-full bg-primary text-primary-foreground py-16 md:py-24 lg:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-8">
          Ready to Nurture Your Child&apos;s Potential?{" "}
          <br className="hidden sm:inline" />
          Let&apos;s Talk.
        </h2>

        <div className="mb-6">
          <Button asChild variant="secondary" size="lg">
            <Link href="/contact">Book a Free Discovery Call</Link>
          </Button>
        </div>

        <div>
          <button
            onClick={() => toast.info("Free guide download coming soon!")}
            className="text-sm text-primary-foreground/80 hover:text-primary-foreground hover:underline transition-colors duration-300"
          >
            Or, download our Free Guide to College Accommodations
          </button>
        </div>
      </div>
    </section>
  );
}
