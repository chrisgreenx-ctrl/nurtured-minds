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
import { toast } from "sonner";

const blogPosts = [
  {
    title: "5 Key Executive Function Skills for College Success",
    excerpt:
      "Discover the essential organizational and planning skills that help neurodiverse students thrive in higher education.",
    imageUrl: "/placeholder.svg",
    href: "#",
  },
  {
    title: "How to Find a Truly Supportive College for Students with LD",
    excerpt:
      "Navigating college support services can be tough. Here's what to look for to ensure your student gets the right help.",
    href: "#",
    imageUrl: "/placeholder.svg",
  },
  {
    title: "The Power of Self-Advocacy: A Guide for Neurodiverse Teens",
    excerpt:
      "Empower your teen to understand their needs and confidently ask for the accommodations they need to succeed.",
    href: "#",
    imageUrl: "/placeholder.svg",
  },
];

export default function BlogTeaserSection() {
  const handleBlogClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.info("Blog feature coming soon!");
  };

  return (
    <section className="w-full bg-muted py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Insights from Our Blog
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              onClick={handleBlogClick}
              className="block group"
            >
              <Card className="flex flex-col h-full bg-background shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative w-full h-48 bg-muted">
                    <img
                      src={post.imageUrl}
                      alt={`Featured image for blog post titled: ${post.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <CardTitle className="text-lg font-semibold text-primary mb-2">
                    {post.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {post.excerpt}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <span className="text-sm font-semibold text-secondary flex items-center group-hover:underline">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </CardFooter>
              </Card>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => toast.info("Blog feature coming soon!")}
          >
            Visit Our Blog
          </Button>
        </div>
      </div>
    </section>
  );
}
