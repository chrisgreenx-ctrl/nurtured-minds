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
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";

// Fallback posts for when database is empty
const fallbackPosts = [
  {
    id: 1,
    slug: "executive-function-skills-college-success",
    title: "5 Key Executive Function Skills for College Success",
    excerpt:
      "Discover the essential organizational and planning skills that help neurodiverse students thrive in higher education.",
    imageUrl: "/images/blog-executive-function.jpg",
  },
  {
    id: 2,
    slug: "finding-supportive-college-learning-disabilities",
    title: "How to Find a Truly Supportive College for Students with LD",
    excerpt:
      "Navigating college support services can be tough. Here's what to look for to ensure your student gets the right help.",
    imageUrl: "/images/blog-supportive-college.jpg",
  },
  {
    id: 3,
    slug: "self-advocacy-guide-neurodiverse-teens",
    title: "The Power of Self-Advocacy: A Guide for Neurodiverse Teens",
    excerpt:
      "Empower your teen to understand their needs and confidently ask for the accommodations they need to succeed.",
    imageUrl: "/images/blog-self-advocacy.jpg",
  },
];

export default function BlogTeaserSection() {
  const { data: posts, isLoading } = trpc.blog.list.useQuery({ limit: 3 });

  const displayPosts = posts && posts.length > 0 ? posts : fallbackPosts;

  return (
    <section className="w-full bg-muted py-16 md:py-24 lg:py-32">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Insights from Our Blog
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3 mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="block group"
              >
                <Card className="flex flex-col h-full bg-background shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative w-full h-48 bg-muted">
                      <img
                        src={post.imageUrl || "/images/blog-placeholder.jpg"}
                        alt={`Featured image for blog post titled: ${post.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/images/Gemini_Generated_Image_rqp7iarqp7iarqp7.png";
                        }}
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
              </Link>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="secondary">
            <Link href="/blog">Visit Our Blog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
