import Layout from "../components/layout/Layout";
import Banner from "../components/sections/shared/Banner";

import { Helmet } from "react-helmet";

const TermsOfservice = () => {
  return (
    <>
      <Helmet>
        <title>iRaters - Terms and Conditions</title>
        <meta
          name="terms of Service"
          content="Get in touch with iRaters for support, inquiries, or feedback. We're here to help!"
        />
        <link rel="canonical" href="https://www.iraters.ng/terms-of-service" />
        <meta property="og:title" content="iRaters - Terms of Service" />
        <meta
          property="og:description"
          content="Get in touch with iRaters for support, inquiries, or feedback. We're here to help!"
        />
        <meta
          property="og:url"
          content="https://www.iraters.ng/terms-of-service"
        />
        <meta
          property="og:image"
          content="https://www.iraters.ng/images/og-image-contact.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="iRaters - Terms of Service" />
        <meta
          name="twitter:description"
          content="Get in touch with iRaters for support, inquiries, or feedback. We're here to help!"
        />
        <meta
          name="twitter:image"
          content="https://www.iraters.ng/images/og-image-contact.png"
        />
      </Helmet>

      <Layout>
        <section className="section-container">
          <div className="text-center items-center flex flex-col gap-md pb-20 md:pb-24">
            <h1 className="section-title max-w-[700px] w-full text-center">
              Terms of <span className="text-primary">Service</span>
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Welcome to iRaters App. By using our app, you agree to these Terms
              of Service. Please read them carefully.
            </p>
          </div>
          {/* New shii */}
          <div className="mx-auto text-start">
            <div className="space-y-6 text-[15px] leading-relaxed text-lg md:text-xl">
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  1.
                  <span className="text-primary">Description of the App</span>
                </p>
                <p>
                  The iRaters app is designed for trading your giftcards &
                  digital assets for cash seamlessly.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  2. <span className="text-primary">User Accounts</span>
                </p>
                <p>
                  To use our app, you must create a user account. You agree to
                  provide accurate and complete information when creating your
                  account, and to keep your account information up-to-date. You
                  are responsible for maintaining the security of your account
                  and password, and for any activity that occurs under your
                  account.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  3. <span className="text-primary">User Conduct</span>
                </p>
                <p>
                  You agree to use our app only for lawful purposes and in a
                  manner consistent with all applicable laws and regulations.
                  You agree not to use our app to:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>
                    Upload, post, or transmit any content that is unlawful,
                    harmful, threatening, abusive, harassing, defamatory,
                    vulgar, obscene, or otherwise objectionable;
                  </li>
                  <li>
                    Impersonate any person or entity, or falsely state or
                    otherwise misrepresent yourself or your affiliation with any
                    person or entity;
                  </li>
                  <li>
                    Engage in any activity that interferes with or disrupts our
                    app, or the servers and networks connected to our
                  </li>
                  <li>
                    Attempt to gain unauthorized access to our app or to any
                    other user's account;
                  </li>
                  <li>
                    Use our app to promote or engage in any commercial activity;
                  </li>
                  <li>
                    Collect or store personal data about other users without
                    their consent;
                  </li>
                  <li>Violate any applicable laws or regulations.</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  4. <span className="text-primary">Intellectual Property</span>
                </p>
                <p>
                  The iRaters App and all content and materials contained in the
                  app, including but not limited to text, graphics, logos,
                  images, and software, are the property of iRaters or its
                  licensors and are protected by copyright, trademark, and other
                  intellectual property laws. You agree not to reproduce,
                  modify, distribute, or otherwise use any of the content or
                  materials in the app without our prior written consent.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  5.{" "}
                  <span className="text-primary">
                    Disclaimers & Limitations of Liability
                  </span>
                </p>
                <p>
                  The iRaters app is provided on an "as is" and "as available"
                  basis, without warranties of any kind, express or implied. We
                  do not warrant that the app will be error-free or
                  uninterrupted, or that the content or materials contained in
                  the app will be accurate or complete. We are not responsible
                  for any losses or damages arising from your use of the app,
                  including but not limited to direct, indirect, incidental,
                  punitive, and consequential damages.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  6. <span className="text-primary">Contact Us</span>
                </p>
                <p>
                  If you have any questions or concerns about these Terms of
                  Service or the iRaters App, please contact us at:{" "}
                  <a
                    href="mailto:help@iraters.ng"
                    className="text-blue-600 underline"
                  >
                    help@iraters.ng
                  </a>
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  7. <span className="text-primary">Termination</span>
                </p>
                <p>
                  We reserve the right to terminate your access to the app at
                  any time, for any reason, without notice or liability to you.
                  Upon termination, you must cease all use of the app and delete
                  all copies of the app from your device.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  8. <span className="text-primary">Governing Law</span>
                </p>
                <p>
                  These Terms of Service and your use of the iRaters App shall
                  be governed by and construed in accordance with the laws of
                  Nigeria, without giving effect to any principles of conflicts
                  of law.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  9. <span className="text-primary">Entire Agreement</span>
                </p>
                <p>
                  These Terms of Service constitute the entire agreement between
                  you and iRaters with respect to your use of the app, and
                  supersede all prior or contemporaneous communications and
                  proposals, whether oral or written, between you and iRaters.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  10. <span className="text-primary">Severability</span>
                </p>
                <p>
                  If any provision of these Terms of Service is found to be
                  invalid or unenforceable, the remaining provisions shall
                  remain in full force and effect.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  11. <span className="text-primary">Waiver</span>
                </p>
                <p>
                  Our failure to enforce any right doesn’t waive that right.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  12. <span className="text-primary">Assignment</span>
                </p>
                <p>
                  You may not assign these Terms or your rights without consent.
                  We may assign them without notice.
                </p>
              </div>
            </div>
          </div>
          <Banner />
        </section>
      </Layout>
    </>
  );
};

export default TermsOfservice;
