import { Link } from "wouter";
import MainLayout from "@/components/layout/MainLayout";
import ServiceDetailCard from "@/components/services/ServiceDetailCard";
import { Button } from "@/components/ui/button";
import { CalendarCheck, GraduationCap, Brain, Compass, Briefcase, LucideIcon } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";

// Icon mapping for services
const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Brain,
  Compass,
  Briefcase,
};

// Default services data (used when database is empty)
const defaultServices = [
  {
    id: 1,
    title: "Comprehensive College Planning & Application Support",
    description:
      "We provide expert, step-by-step guidance through the entire college search and application journey, specifically tailored for neurodiverse students. Our goal is to help students find and get into institutions where they can truly thrive.",
    entails: JSON.stringify([
      "In-depth assessment of student's academic profile, learning style, and personal interests.",
      "Research and identification of colleges with strong support programs for LD, ADHD, or Autism.",
      "Strategic application planning, including timeline management and essay brainstorming.",
      "Guidance on requesting and presenting documentation for accommodations.",
      "Interview preparation and mock interviews.",
    ]),
    intendedFor:
      "High school students (9th-12th grade) and their families seeking a structured, supportive approach to college admissions.",
    iconName: "GraduationCap",
  },
  {
    id: 2,
    title: "Executive Function Coaching",
    description:
      "Our specialized coaching helps students master essential executive function skills like time management, planning, organization, and task initiation. We build the foundation for academic success and lifelong independence.",
    entails: JSON.stringify([
      "Personalized assessment of current executive function strengths and challenges.",
      "Development of customized strategies for organization, planning, and prioritization.",
      "Techniques for improving focus, attention, and task completion.",
      "Tools and systems for managing homework, projects, and deadlines.",
      "Regular check-ins and progress monitoring.",
    ]),
    intendedFor:
      "Middle school, high school, and college students who struggle with organization, time management, or staying on top of academic demands.",
    iconName: "Brain",
  },
  {
    id: 3,
    title: "Post-Secondary Transition Support",
    description:
      "We equip students with the strategies and skills needed to successfully navigate the critical transition from high school to college, addressing academic, social, and independent living challenges.",
    entails: JSON.stringify([
      "Pre-college preparation workshops covering self-advocacy, campus resources, and study skills.",
      "Guidance on connecting with disability services and securing necessary accommodations.",
      "Strategies for managing the social aspects of college life.",
      "Support for developing independent living skills (budgeting, self-care, etc.).",
      "Ongoing check-ins during the first year of college.",
    ]),
    intendedFor:
      "High school seniors preparing for college and college freshmen navigating their first year.",
    iconName: "Compass",
  },
  {
    id: 4,
    title: "Self-Advocacy Skills Development",
    description:
      "Empower your student to understand their unique learning profile and confidently communicate their needs. Self-advocacy is a critical skill for success in college and beyond.",
    entails: JSON.stringify([
      "Helping students understand their diagnoses and learning differences.",
      "Coaching on how to articulate needs to professors, advisors, and support staff.",
      "Role-playing scenarios for requesting accommodations.",
      "Building confidence in speaking up for oneself.",
      "Resources for ongoing self-advocacy development.",
    ]),
    intendedFor:
      "Any student who needs to learn how to effectively advocate for their educational needs and accommodations.",
    iconName: "Briefcase",
  },
];

export default function Services() {
  const { data: servicesData, isLoading } = trpc.services.list.useQuery();

  // Use database services if available, otherwise use defaults
  const services = servicesData && servicesData.length > 0 ? servicesData : defaultServices;

  return (
    <MainLayout>
      {/* Header Section */}
      <header className="py-12 bg-muted">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored support to help neurodiverse students navigate their
            educational journey with confidence and success.
          </p>
        </div>
      </header>

      {/* Services Grid */}
      <main className="container py-12 md:py-16">
        {isLoading ? (
          <div className="grid gap-8 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-96 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const IconComponent = iconMap[service.iconName] || Briefcase;
              let entailsArray: string[];
              try {
                entailsArray = JSON.parse(service.entails);
              } catch {
                entailsArray = [service.entails];
              }

              return (
                <ServiceDetailCard
                  key={service.id}
                  serviceTitle={service.title}
                  description={service.description}
                  entails={entailsArray}
                  intendedFor={service.intendedFor}
                  icon={IconComponent}
                />
              );
            })}
          </div>
        )}

        {/* CTA Section */}
        <section className="mt-16 text-center py-12 bg-muted rounded-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Schedule a free discovery call to discuss your student's unique
            needs and how we can help.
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
