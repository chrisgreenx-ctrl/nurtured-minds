import {
  ClipboardList,
  TrendingUp,
  Sparkles,
  GraduationCap,
  LucideIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface PrincipleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PrincipleCard = ({
  icon: Icon,
  title,
  description,
}: PrincipleCardProps) => (
  <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 bg-background">
    <CardHeader className="items-center pb-4">
      <div className="bg-secondary/10 p-3 rounded-full mb-4">
        <Icon className="h-8 w-8 text-secondary" />
      </div>
      <CardTitle className="text-xl font-semibold text-primary text-center">
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent className="flex-grow">
      <p className="text-muted-foreground text-sm text-center">{description}</p>
    </CardContent>
  </Card>
);

export default function OurApproachSection() {
  const principles = [
    {
      icon: ClipboardList,
      title: "Personalized Planning",
      description:
        "We craft a unique roadmap for each student, considering their individual learning style, academic goals, and personal aspirations. Our tailored strategies ensure every step is aligned with their journey to success.",
    },
    {
      icon: TrendingUp,
      title: "Essential Skill Building",
      description:
        "We focus on developing crucial executive functions, self-advocacy, and life skills. Students gain the tools and confidence needed to navigate academic challenges and thrive independently.",
    },
    {
      icon: Sparkles,
      title: "Strength-Based Focus",
      description:
        "Our approach highlights and builds upon each student's inherent strengths and talents. By fostering self-awareness and confidence, we empower them to see their neurodiversity as a source of unique capability.",
    },
    {
      icon: GraduationCap,
      title: "Best-Fit College Matching",
      description:
        "We go beyond academics to find colleges that offer the right supportive environment, resources, and community. Our goal is to identify institutions where neurodiverse students can truly flourish.",
    },
  ];

  return (
    <section className="w-full bg-background py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Approach: Personalized, Strength-Based, Empowering
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We believe in a holistic and individualized approach to educational
            consulting, focusing on empowering students to achieve their full
            potential.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <PrincipleCard
              key={index}
              icon={principle.icon}
              title={principle.title}
              description={principle.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
