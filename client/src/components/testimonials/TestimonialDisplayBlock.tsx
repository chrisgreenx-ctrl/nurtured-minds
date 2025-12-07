import { UserCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TestimonialDisplayBlockProps {
  quote: string;
  attribution: string;
  photoUrl?: string | null;
  photoAlt?: string;
  className?: string;
}

export default function TestimonialDisplayBlock({
  quote,
  attribution,
  photoUrl,
  photoAlt = "Client photo",
  className,
}: TestimonialDisplayBlockProps) {
  return (
    <Card
      className={cn(
        "w-full bg-card shadow-lg hover:shadow-xl transition-shadow duration-300",
        className
      )}
    >
      <CardContent className="p-6 md:p-8 flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-6">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={photoAlt}
            className="rounded-full object-cover w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 border-2 border-secondary/50"
          />
        ) : (
          <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted flex items-center justify-center border-2 border-border">
            <UserCircle2 className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
        <div className="flex flex-col">
          <blockquote className="mb-4">
            <p className="text-lg md:text-xl italic text-foreground leading-relaxed">
              "{quote}"
            </p>
          </blockquote>
          <cite className="text-sm md:text-base text-muted-foreground not-italic">
            &mdash; {attribution}
          </cite>
        </div>
      </CardContent>
    </Card>
  );
}
