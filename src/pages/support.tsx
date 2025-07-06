import Layout from "../components/layout/Layout";

import { Helmet } from "react-helmet";

const SupportPage = () => {
  return (
    <>
      <Helmet>
        <title>iRaters - Support</title>
        <meta
          name="description"
          content="Welcome to iRaters, your go-to platform for rating and reviewing products and services. Join our community today!"
        />
        <link rel="canonical" href="https://www.iraters.ng/" />
        <meta property="og:title" content="iRaters - Support" />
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
        <meta name="twitter:title" content="iRaters - Support" />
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
        <div className="min-h-screen">
          <h1>Sorry... This page isn't ready at the moment.</h1>
        </div>
      </Layout>
    </>
  );
};

export default SupportPage;
