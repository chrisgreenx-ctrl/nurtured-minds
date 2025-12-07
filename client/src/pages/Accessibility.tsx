import MainLayout from "@/components/layout/MainLayout";

export default function Accessibility() {
  return (
    <MainLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-grow py-8 md:py-12 lg:py-16">
          <div className="container max-w-4xl">
            <article className="prose max-w-none space-y-6">
              <h1>Accessibility Statement</h1>
              <p className="text-sm text-muted-foreground mt-0 mb-6">
                Last Updated: December 7, 2025
              </p>

              <section>
                <h2>Our Commitment to Accessibility</h2>
                <p>
                  At Nurtured Minds, we are committed to ensuring digital
                  accessibility for people of all abilities. We believe that
                  everyone deserves equal access to information and services,
                  and we continuously work to improve the accessibility of our
                  website to ensure we provide an inclusive experience for all
                  visitors.
                </p>
                <p>
                  As an organization dedicated to supporting neurodiverse
                  students, accessibility is not just a legal requirement for
                  us—it's a core value that reflects our mission to empower all
                  learners.
                </p>
              </section>

              <section>
                <h2>Accessibility Standards</h2>
                <p>
                  We strive to conform to the Web Content Accessibility
                  Guidelines (WCAG) 2.1 at Level AA. These guidelines explain
                  how to make web content more accessible for people with
                  disabilities and more user-friendly for everyone.
                </p>
              </section>

              <section>
                <h2>Accessibility Features</h2>
                <p>
                  Our website includes the following accessibility features:
                </p>
                <h3>Navigation and Structure</h3>
                <ul>
                  <li>Clear and consistent navigation throughout the site</li>
                  <li>Descriptive page titles and headings</li>
                  <li>Skip navigation links for keyboard users</li>
                  <li>Logical reading order and content structure</li>
                </ul>

                <h3>Visual Design</h3>
                <ul>
                  <li>
                    Sufficient color contrast between text and backgrounds
                  </li>
                  <li>Resizable text without loss of functionality</li>
                  <li>
                    Content that does not rely solely on color to convey
                    information
                  </li>
                  <li>Clear visual focus indicators for interactive elements</li>
                </ul>

                <h3>Content</h3>
                <ul>
                  <li>Alternative text for images</li>
                  <li>Descriptive link text</li>
                  <li>Clear and simple language</li>
                  <li>Consistent labeling of form fields</li>
                </ul>

                <h3>Interaction</h3>
                <ul>
                  <li>Full keyboard navigation support</li>
                  <li>Forms with clear labels and error messages</li>
                  <li>Adequate time to read and interact with content</li>
                  <li>No content that flashes more than three times per second</li>
                </ul>
              </section>

              <section>
                <h2>Assistive Technology Compatibility</h2>
                <p>
                  Our website is designed to be compatible with the following
                  assistive technologies:
                </p>
                <ul>
                  <li>Screen readers (such as JAWS, NVDA, and VoiceOver)</li>
                  <li>Screen magnification software</li>
                  <li>Speech recognition software</li>
                  <li>Keyboard-only navigation</li>
                </ul>
              </section>

              <section>
                <h2>Known Limitations</h2>
                <p>
                  While we strive for comprehensive accessibility, some content
                  may have limitations:
                </p>
                <ul>
                  <li>
                    Third-party content (such as embedded calendars or videos)
                    may not fully meet accessibility standards
                  </li>
                  <li>
                    PDF documents may have varying levels of accessibility
                  </li>
                  <li>
                    Some older content may not yet be fully optimized for
                    accessibility
                  </li>
                </ul>
                <p>
                  We are actively working to address these limitations and
                  improve accessibility across all our content.
                </p>
              </section>

              <section>
                <h2>Feedback and Assistance</h2>
                <p>
                  We welcome your feedback on the accessibility of our website.
                  If you encounter any accessibility barriers or have
                  suggestions for improvement, please contact us:
                </p>
                <ul>
                  <li>
                    Email:{" "}
                    <a
                      href="mailto:cheri@nurturedminds.net"
                      className="text-primary hover:underline"
                    >
                      cheri@nurturedminds.net
                    </a>
                  </li>
                  <li>Phone: (949) 555-0123</li>
                </ul>
                <p>
                  We try to respond to accessibility feedback within 2 business
                  days. If you need assistance accessing any content or services
                  on our website, we will work with you to provide the
                  information in an alternative format.
                </p>
              </section>

              <section>
                <h2>Alternative Formats</h2>
                <p>
                  If you need information from our website in an alternative
                  format, such as large print, audio, or braille, please contact
                  us and we will do our best to accommodate your request.
                </p>
              </section>

              <section>
                <h2>Continuous Improvement</h2>
                <p>
                  Accessibility is an ongoing effort. We regularly review our
                  website and make updates to improve accessibility. Our team
                  receives training on accessibility best practices, and we
                  incorporate accessibility considerations into our design and
                  development processes.
                </p>
              </section>

              <section>
                <h2>Contact Us</h2>
                <p>
                  For questions about our accessibility efforts or to request
                  assistance, please contact:
                </p>
                <p>
                  Nurtured Minds
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:cheri@nurturedminds.net"
                    className="text-primary hover:underline"
                  >
                    cheri@nurturedminds.net
                  </a>
                  <br />
                  Laguna Niguel, CA
                </p>
              </section>
            </article>
          </div>
        </main>
      </div>
    </MainLayout>
  );
}
