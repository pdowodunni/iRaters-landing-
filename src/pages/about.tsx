import Layout from "../components/layout/Layout";
import Hero from "../components/sections/about/Hero";
import Story from "../components/sections/about/Story";
import Team from "../components/sections/about/Team";
import Banner from "../components/sections/shared/Banner";

import { Helmet } from "react-helmet";

const AboutPage = () => {
  return (
    <>
    {/* FOR SEO */}
      <Helmet> 
        <title>iRaters - About Us</title>
        <meta
          name="description"
          content="Learn more about iRaters, our mission, vision, and the team behind the platform."
        />
        <link rel="canonical" href="https://www.iraters.ng/about" />
        <meta property="og:title" content="iRaters - About Us" />
        <meta
          property="og:description"
          content="Learn more about iRaters, our mission, vision, and the team behind the platform."
        />
        <meta property="og:url" content="https://www.iraters.ng/about" />
        <meta
          property="og:image"
          content="https://www.iraters.ng/images/og-image-about.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="iRaters - About Us" />
        <meta
          name="twitter:description"
          content="Learn more about iRaters, our mission, vision, and the team behind the platform."
        />
        <meta
          name="twitter:image"
          content="https://www.iraters.ng/images/og-image-about.png"
        />
      </Helmet>

      <Layout>
        <Hero />
        <Story />
        <Team />
        <Banner />
      </Layout>
    </>
  );
};

export default AboutPage;
