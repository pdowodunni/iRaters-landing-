import Layout from "../components/layout/Layout";
import FAQ from "../components/sections/contact/FAQ";
import Banner from "../components/sections/shared/Banner";

import { Helmet } from "react-helmet";

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>iRaters - Contact Us</title>
        <meta
          name="description"
          content="Get in touch with iRaters for support, inquiries, or feedback. We're here to help!"
        />
        <link rel="canonical" href="https://www.iraters.ng/contact" />
        <meta property="og:title" content="iRaters - Contact Us" />
        <meta
          property="og:description"
          content="Get in touch with iRaters for support, inquiries, or feedback. We're here to help!"
        />
        <meta property="og:url" content="https://www.iraters.ng/contact" />
        <meta
          property="og:image"
          content="https://www.iraters.ng/images/og-image-contact.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="iRaters - Contact Us" />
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
        <section className="">
          <div className="section-container">
            <div className="flex flex-col items-center md:flex-row md:justify-between gap-lg">
              {/* Left Side */}
              <div className="text-center md:text-left space-y-6 max-w-md w-full">
                <div className="flex flex-col gap-1 items-start">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Contact Us
                  </h2>
                  <p className="text-gray-600">Need Help? Let’s Talk</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/images/png/mail.png"
                      alt="email"
                      // className="w-6 h-6"
                    />
                    <div className="flex flex-col items-start">
                      <p className="text-xl mb-0 text-gray-700">Email</p>
                      <p className="text-md">help@iraters.ng</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <img
                      src="/images/png/whatsapp.png"
                      alt="whatsapp"
                      // className="w-6 h-6"
                    />
                    <div className="flex flex-col items-start">
                      <p className="text-xl mb-0 text-gray-700">Whatsapp</p>
                      <p className="text-md">+234 907 5656 004</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side */}
              <div className="w-full md:max-w-md rounded-xl flex justify-center">
                <img
                  src="/images/png/contact.png"
                  alt="contact"
                  className="w-full max-w-md object-cover"
                />
              </div>
            </div>
          </div>
          <FAQ />
          <Banner />
        </section>
      </Layout>
    </>
  );
};

export default ContactPage;
