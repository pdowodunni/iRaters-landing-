import { motion } from "framer-motion";

const Marquee = () => {
  const LOGOS = [
    { src: "/images/png/marquee/a.png", alt: "Bitcoin" },
    { src: "/images/png/marquee/b.png", alt: "Ethereum" },
    { src: "/images/png/marquee/c.png", alt: "eBay" },
    { src: "/images/png/marquee/d.png", alt: "Xbox" },
    { src: "/images/png/marquee/e.png", alt: "Google Play" },
  ];

  const marqueeAnim = {
    animate: {
      x: ["0%", "-110.5%"],
      transition: { repeat: Infinity, ease: "linear", duration: 20 },
    },
  };

  const logoList = [...LOGOS, ...LOGOS];

  return (
    <section className="section-spacing ">
      <div className="section-container overflow-hidden relative">
        {/* <----------Gradient Background------------> */}
        <div className="left-0 absolute w-[20%] h-full bg-gradient-to-r from-white to-transparent z-5" />
        <div className="right-0 absolute w-[20%] h-full bg-gradient-to-l from-white to-transparent z-5" />
        <motion.div
          className="flex gap-5 lg:gap-10 select-none pointer-events-none"
          variants={marqueeAnim}
          animate="animate"
        >
          {logoList.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              className="w-[50%] lg:w-[100%] object-contain"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
