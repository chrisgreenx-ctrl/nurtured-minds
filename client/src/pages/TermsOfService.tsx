import MainLayout from "@/components/layout/MainLayout";

export default function TermsOfService() {
  return (
    <MainLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-grow py-8 md:py-12 lg:py-16">
          <div className="container max-w-4xl">
            <article className="prose max-w-none space-y-6">
              <h1>Terms of Service</h1>
              <p className="text-sm text-muted-foreground mt-0 mb-6">
                Last Updated: December 7, 2025
              </p>

              <section>
                <h2>1. Agreement to Terms</h2>
                <p>
                  By accessing or using the Nurtured Minds website and services,
                  you agree to be bound by these Terms of Service. If you
                  disagree with any part of these terms, you may not access our
                  services.
                </p>
              </section>

              <section>
                <h2>2. Description of Services</h2>
                <p>
                  Nurtured Minds provides educational consulting services for
                  students with learning differences, ADHD, Autism, and other
                  neurodiverse conditions. Our services include but are not
                  limited to:
                </p>
                <ul>
                  <li>College planning and selection guidance</li>
                  <li>Executive function coaching</li>
                  <li>Self-advocacy skill development</li>
                  <li>Transition planning support</li>
                  <li>Educational consulting and assessments</li>
                </ul>
              </section>

              <section>
                <h2>3. User Responsibilities</h2>
                <p>When using our services, you agree to:</p>
                <ul>
                  <li>
                    Provide accurate and complete information when requested
                  </li>
                  <li>
                    Maintain the confidentiality of any account credentials
                  </li>
                  <li>Use our services only for lawful purposes</li>
                  <li>
                    Not interfere with or disrupt our services or servers
                  </li>
                  <li>
                    Respect the intellectual property rights of Nurtured Minds
                  </li>
                </ul>
              </section>

              <section>
                <h2>4. Intellectual Property</h2>
                <p>
                  All content on this website, including text, graphics, logos,
                  images, and software, is the property of Nurtured Minds and is
                  protected by copyright and other intellectual property laws.
                  You may not reproduce, distribute, or create derivative works
                  from our content without express written permission.
                </p>
              </section>

              <section>
                <h2>5. Limitation of Liability</h2>
                <p>
                  Nurtured Minds provides educational consulting services and
                  guidance. We do not guarantee specific outcomes such as
                  college admission or academic success. Our services are
                  advisory in nature, and final decisions regarding education
                  remain with the student and their family.
                </p>
                <p>
                  To the fullest extent permitted by law, Nurtured Minds shall
                  not be liable for any indirect, incidental, special,
                  consequential, or punitive damages arising from your use of
                  our services.
                </p>
              </section>

              <section>
                <h2>6. Payment Terms</h2>
                <p>
                  Payment terms for consulting services will be outlined in
                  individual service agreements. Discovery calls are provided at
                  no charge. Fees for ongoing services are due as specified in
                  your service agreement.
                </p>
              </section>

              <section>
                <h2>7. Confidentiality</h2>
                <p>
                  We understand the sensitive nature of educational and personal
                  information shared during our consulting relationship. We
                  maintain strict confidentiality of all client information in
                  accordance with our Privacy Policy.
                </p>
              </section>

              <section>
                <h2>8. Termination</h2>
                <p>
                  Either party may terminate the consulting relationship at any
                  time with written notice. Upon termination, any outstanding
                  fees for services rendered will become due.
                </p>
              </section>

              <section>
                <h2>9. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time.
                  Changes will be effective immediately upon posting to this
                  website. Your continued use of our services after changes
                  constitutes acceptance of the modified terms.
                </p>
              </section>

              <section>
                <h2>10. Governing Law</h2>
                <p>
                  These Terms of Service shall be governed by and construed in
                  accordance with the laws of the State of California, without
                  regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2>11. Contact Information</h2>
                <p>
                  If you have any questions about these Terms of Service, please
                  contact us at{" "}
                  <a
                    href="mailto:cheri@nurturedminds.net"
                    className="text-primary hover:underline"
                  >
                    cheri@nurturedminds.net
                  </a>{" "}
                  or by post to:
                </p>
                <p>
                  Nurtured Minds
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
