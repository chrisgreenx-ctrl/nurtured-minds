import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    title: "College Planning & Application Support",
    description:
      "We provide expert, step-by-step guidance through the entire college search and application journey, helping neurodiverse students find and get into institutions where they can truly thrive.",
    href: "/services",
  },
  {
    title: "Executive Function Coaching",
    description:
      "Our specialized coaching helps students master essential skills like time management, planning, and organization, building the foundation for academic success and lifelong independence.",
    href: "/services",
  },
  {
    title: "Post-Secondary Transition Support",
    description:
      "We equip students with the strategies and skills needed to successfully navigate the critical transition from high school to college, addressing academic, social, and independent living challenges.",
    href: "/services",
  },
];

export default function ServicesOverviewSection() {
  return (
    <section className="w-full bg-muted py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How We Can Help: Our Core Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="flex flex-col bg-background shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-primary">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter>
                <Link href={service.href}>
                  <Button
                    variant="link"
                    className="p-0 text-secondary hover:text-secondary/80"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="secondary">
            <Link href="/services">Explore All Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
