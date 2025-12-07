import {
  HelpCircle,
  University,
  ListChecks,
  Milestone,
  Sparkles,
  UserCheck,
  LucideIcon,
} from "lucide-react";

interface ListItemProps {
  icon: LucideIcon;
  text: string;
}

const ListItem = ({ icon: Icon, text }: ListItemProps) => (
  <li className="flex items-start space-x-3">
    <div className="flex-shrink-0 mt-1">
      <Icon className="h-6 w-6 text-secondary" aria-hidden="true" />
    </div>
    <p className="text-muted-foreground">{text}</p>
  </li>
);

export default function WhoWeHelpSection() {
  const challenges = [
    {
      icon: HelpCircle,
      text: "Feeling overwhelmed by the college search and application process?",
    },
    {
      icon: University,
      text: "Unsure how to find colleges that offer the right learning support for LD, ADHD, or Autism?",
    },
    {
      icon: ListChecks,
      text: "Struggling with executive functions like planning, organization, or time management?",
    },
    {
      icon: Milestone,
      text: "Concerned about the transition from high school to college and independent living?",
    },
    {
      icon: Sparkles,
      text: "Seeking a strength-based approach that focuses on your child's potential, not just their challenges?",
    },
    {
      icon: UserCheck,
      text: "Looking for expert guidance to help your student build self-advocacy and essential life skills?",
    },
  ];

  return (
    <section className="w-full bg-muted py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Is This You? Guiding Students and Families on Their Unique Path
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We specialize in supporting high school and college students with
            learning disabilities (LD), ADHD, and those on the Autism Spectrum,
            along with their families. We understand the unique challenges and
            strengths that come with neurodiversity.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 gap-x-8 gap-y-6">
          {challenges.map((item, index) => (
            <ListItem key={index} icon={item.icon} text={item.text} />
          ))}
        </ul>
      </div>
    </section>
  );
}
