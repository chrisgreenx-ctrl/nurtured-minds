import { Link } from "wouter";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  UsersRound,
  Puzzle,
  HeartHandshake,
  CheckCircle2,
  CalendarCheck,
} from "lucide-react";

const philosophyPoints = [
  {
    icon: <Sparkles className="h-10 w-10 text-secondary mb-4" />,
    title: "Focusing on Strengths",
    text: "At the heart of our practice is a strength-based methodology. We believe that every student possesses unique talents and abilities. Our approach focuses on identifying and nurturing these strengths, using them as a foundation for growth and success.",
  },
  {
    icon: <UsersRound className="h-10 w-10 text-secondary mb-4" />,
    title: "Personalized and Comprehensive Guidance",
    text: "We are deeply committed to personalized guidance. We understand that no two students are alike, especially those with diverse learning profiles. Our consulting services are tailored to each individual's specific needs, learning style, and aspirations.",
  },
  {
    icon: <Puzzle className="h-10 w-10 text-secondary mb-4" />,
    title: "Building Essential Life Skills",
    text: "Our work extends beyond college applications; we strive to foster self-awareness in every student. Through our process, students gain a deeper understanding of their learning preferences, executive function skills, and personal strengths.",
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-secondary mb-4" />,
    title: "A Holistic View of Student Success",
    text: "We focus on developing essential life skills for college success, encompassing not only academic prowess but also vital social and emotional intelligence. We equip students with tools for effective planning, organization, time management, and communication.",
  },
];

const benefits = [
  {
    title: "Deep and Specialized Expertise",
    description:
      "Gain access to leading knowledge in neurodiversity, specifically Learning Disabilities (LD), ADHD, and Autism Spectrum, coupled with focused experience in navigating the complexities of post-secondary transitions.",
  },
  {
    title: "Truly Personalized and Strength-Focused Guidance",
    description:
      "Experience a highly individualized approach that puts your student at the center. We go beyond traditional college counseling, recognizing and building upon their inherent strengths.",
  },
  {
    title: "Demonstrated Success in Optimal College Matching",
    description:
      'Benefit from our proven track record of guiding students to identify and gain admission to "best fit" colleges and universities where they truly thrive.',
  },
  {
    title: "Empathetic and Unwavering Support System",
    description:
      "Partner with a team that genuinely understands the journey. We provide compassionate, patient, and steadfast support for both students and their families.",
  },
  {
    title: "Empowering Self-Advocacy and Essential Life Skills",
    description:
      "We go beyond college placement, equipping students with crucial self-advocacy skills, executive function abilities, and other essential life skills.",
  },
];

export default function About() {
  return (
    <MainLayout>
      {/* Our Story Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Our Story: A Passion for Empowering Neurodiverse Learners
              </h1>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Nurtured Minds was born from a simple yet powerful belief:
                  every student, regardless of their neurological profile, holds
                  the potential for a brilliant future and deserves the
                  opportunity to thrive. Our journey began with a deep-seated
                  passion for advocacy and a personal understanding of the
                  challenges and unique strengths associated with learning
                  differences, ADHD, and Autism Spectrum conditions.
                </p>
                <p>
                  Our core mission is to change that narrative. We are dedicated
                  to providing expert, empathetic, and highly personalized
                  educational consulting for neurodiverse students and their
                  families. We move beyond one-size-fits-all solutions, focusing
                  instead on a strength-based approach that honors the
                  individual.
                </p>
                <p>
                  From navigating the complexities of college applications to
                  developing robust self-advocacy skills, we are committed
                  partners in our students' journeys. We believe that with the
                  right guidance, the right support, and a firm belief in their
                  own abilities, neurodiverse learners can achieve extraordinary
                  things.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                alt="Stylized illustration of a brain with colorful accents"
                className="rounded-xl object-contain aspect-square max-w-[550px] w-full"
                src="/images/Gemini_Generated_Image_rqp7iarqp7iarqp7.png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Our Guiding Philosophy
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {philosophyPoints.map((point) => (
              <div
                key={point.title}
                className="flex flex-col items-start p-6 bg-background rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                {point.icon}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {point.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Cheri Section */}
      <section className="w-full bg-background py-16 md:py-24 lg:py-32">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-3 lg:gap-16">
            <div className="flex justify-center md:col-span-1">
              <div className="relative w-[300px] h-[375px] md:w-full md:h-auto">
                <img
                  src="/images/CheriGaylord.png"
                  alt="Cheri Gaylord, Founder & Principal Consultant"
                  className="rounded-lg shadow-xl object-cover w-full h-full"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                  Cheri Gaylord, M.A.
                </h2>
                <p className="mt-2 text-lg font-medium text-secondary">
                  Founder & Principal Consultant
                </p>
              </div>

              <div className="space-y-6 text-muted-foreground">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Background & Expertise
                  </h3>
                  <p>
                    Cheri Gaylord is the founder and principal of Gaylord
                    Educational Consulting, a leading Independent Educational
                    Consultant (IEC) with a specialized focus on post-secondary
                    transitions for students with learning disabilities (LD),
                    ADHD, and those on the Autism Spectrum.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Credentials
                  </h3>
                  <p>
                    Cheri earned a Certificate in Independent Educational
                    Consulting from the prestigious University of California,
                    Irvine.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    My Motivation
                  </h3>
                  <p className="mb-4">
                    Cheri's mission is deeply personal. After family members
                    were diagnosed with learning disabilities, she became a
                    dedicated and outspoken advocate, turning her passion into a
                    profession. She left a successful career in finance to
                    pursue her true calling.
                  </p>
                  <p>
                    As a parent who has guided her own son through his college
                    journey, Cheri understands the hopes and concerns of the
                    families she serves. She is more than a consultant; she is a
                    partner, coach, and tireless advocate committed to helping
                    your child realize their educational dreams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Why Partner with Nurtured Minds?
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-gradient-to-r from-amber-50 to-orange-100">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground mb-6">
            Ready to Start the Conversation?
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground md:text-lg mb-10">
            Let's explore how Nurtured Minds can support your student's unique
            journey to college success and beyond. A brighter future starts with
            a simple step.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/contact">
                <CalendarCheck className="mr-2 h-6 w-6" />
                Book a Free Discovery Call
              </Link>
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
