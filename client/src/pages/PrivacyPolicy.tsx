import MainLayout from "@/components/layout/MainLayout";

export default function PrivacyPolicy() {
  return (
    <MainLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <main className="flex-grow py-8 md:py-12 lg:py-16">
          <div className="container max-w-4xl">
            <article className="prose max-w-none space-y-6">
              <h1>Privacy Policy</h1>
              <p className="text-sm text-muted-foreground mt-0 mb-6">
                Last Updated: June 12, 2025
              </p>

              <section>
                <h2>1. Introduction</h2>
                <p>
                  Welcome to Nurtured Minds. We are committed to protecting your
                  personal information and your right to privacy. If you have
                  any questions or concerns about this privacy notice, or our
                  practices with regards to your personal information, please
                  contact us.
                </p>
                <p>
                  This privacy notice describes how we might use your
                  information if you visit our website, engage with us in other
                  related ways – including any sales, marketing, or events.
                </p>
              </section>

              <section>
                <h2>2. Information We Collect</h2>
                <p>
                  We collect personal information that you voluntarily provide
                  to us when you express an interest in obtaining information
                  about us or our products and services, when you participate in
                  activities on the Website or otherwise when you contact us.
                </p>
                <p>
                  The personal information that we collect depends on the
                  context of your interactions with us and the Website, the
                  choices you make and the products and features you use. The
                  personal information we collect may include the following:
                </p>
                <ul>
                  <li>Names</li>
                  <li>Email addresses</li>
                  <li>Phone numbers</li>
                  <li>Mailing addresses</li>
                </ul>
              </section>

              <section>
                <h2>3. How We Use Your Information</h2>
                <p>
                  We use personal information collected via our Website for a
                  variety of business purposes described below. We process your
                  personal information for these purposes in reliance on our
                  legitimate business interests, in order to enter into or
                  perform a contract with you, with your consent, and/or for
                  compliance with our legal obligations.
                </p>
                <h3>3.1. To provide and manage your requests</h3>
                <p>
                  We may use your information to provide you with the requested
                  service and to manage your account with us.
                </p>
                <h3>3.2. To send administrative information</h3>
                <p>
                  We may use your personal information to send you product,
                  service and new feature information and/or information about
                  changes to our terms, conditions, and policies.
                </p>
              </section>

              <section>
                <h2>4. Sharing Your Information</h2>
                <p>
                  We only share information with your consent, to comply with
                  laws, to provide you with services, to protect your rights, or
                  to fulfill business obligations.
                </p>
              </section>

              <section>
                <h2>5. Data Security</h2>
                <p>
                  We have implemented appropriate technical and organizational
                  security measures designed to protect the security of any
                  personal information we process. However, despite our
                  safeguards and efforts to secure your information, no
                  electronic transmission over the Internet or information
                  storage technology can be guaranteed to be 100% secure.
                </p>
              </section>

              <section>
                <h2>6. Your Privacy Rights</h2>
                <p>
                  Depending on your location, you may have certain rights
                  regarding your personal information, including the right to
                  access, correct, or delete your data. To exercise these
                  rights, please contact us using the information below.
                </p>
              </section>

              <section>
                <h2>7. Contact Us</h2>
                <p>
                  If you have questions or comments about this notice, you may
                  email us at{" "}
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
