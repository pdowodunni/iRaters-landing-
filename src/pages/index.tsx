import Layout from "../components/layout/Layout";
import About from "../components/sections/home/About";
import Feature from "../components/sections/home/Feature";
import Hero from "../components/sections/home/Hero";
import Marquee from "../components/sections/home/Marquee";
import Testimonial from "../components/sections/home/Testimonial";
import Banner from "../components/sections/shared/Banner";

import { Helmet } from "react-helmet";

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>iRaters - Home</title>
        <meta
          name="description"
          content="Welcome to iRaters, your go-to platform for rating and reviewing products and services. Join our community today!"
        />
        <link rel="canonical" href="https://www.iraters.ng/" />
        <meta property="og:title" content="iRaters - Home" />
        <meta
          property="og:description"
          content="Welcome to iRaters, your go-to platform for rating and reviewing products and services. Join our community today!"
        />
        <meta property="og:url" content="https://www.iraters.ng/" />
        <meta
          property="og:image"
          content="https://www.iraters.ng/images/og-image.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="iRaters - Home" />
        <meta
          name="twitter:description"
          content="Welcome to iRaters, your go-to platform for rating and reviewing products and services. Join our community today!"
        />
        <meta
          name="twitter:image"
          content="https://www.iraters.ng/images/og-image.png"
        />
      </Helmet>

      <Layout>
        <Hero />
        <About />
        <Marquee />
        <Feature />
        <Testimonial />
        <Banner />
      </Layout>
    </>
  );
};

export default LandingPage;
