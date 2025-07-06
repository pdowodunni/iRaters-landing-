import { type ReactNode } from "react";
import { RotatedEllipseShadow } from "../../../utils/Shadow";

const StyledBox = ({
  color = "#2C2C2C",
  children,
}: {
  color: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={`
        flex flex-row justify-center items-center
        w-[60px] h-[60px]
        shadow-[inset_0px_3.875px_7.75px_rgba(255,255,255,0.3)]
        rounded-[7.95722px]
        flex-none order-0 flex-grow-0
      `}
      style={{ backgroundColor: color }}
    >
      {children}
    </div>
  );
};

const About = () => {
  const FEATURES = [
    {
      icon: "/images/png/stopwatch.png",
      color: "#2C2C2C",
      title: "Speed & Convenience",
      description:
        "iRaters is built for people who value time. From lightning-fast payouts to a smooth mobile experience, every feature is designed to get you from trade to cash in minutes not hours. Whether you're on the go or just chilling at home, iRaters makes converting your gift cards and crypto as easy as sending a text.",
    },
    {
      icon: "/images/png/trust.png",
      title: "Security",
      color: "#F7931A",
      description:
        "Your digital assets deserve serious protection. iRaters uses bank-grade security protocols and a fully verified system to ensure every transaction is safe, transparent, and scam-free. What you see is what you get no shady rates, no surprise fees, just complete peace of mind.",
    },
    {
      icon: "/images/png/text-message.png",
      title: "24/7 Support",
      color: "#1F27B6",
      description:
        "Things don’t always go as planned and that’s why we don’t clock out. With 24/7 customer support, you’ll always have real people ready to help. Whether it's a quick question or an unexpected hiccup, our team is just a message away, ready to make it right.",
    },
    {
      icon: "/images/png/puzzle.png",
      title: "Flexibility",
      color: "#FFC107",
      description:
        "We know one-size-fits-all doesn’t cut it. iRaters supports a wide range of gift cards and cryptocurrencies, with competitive rates and multiple payout options tailored to you. Whether you're trading weekly or once in a while, you’ll always get top value and total control over how you cash out.",
    },
  ];

  return (
    <section className="section-spacing text-center flex flex-col gap-sm overflow-hidden">
      <div className="relative section-container flex flex-col gap-lg">
        <RotatedEllipseShadow />
        <div className="flex flex-col gap-sm">
          <span className="section-badge">About us</span>
          <div className="flex flex-col gap-md">
            <h2 className="section-title">
              A faster, safer way because we needed one too.
            </h2>
            <p className="max-w-5xl text-[18px] mx-auto text-black">
              iRATERS is a fast, secure platform that lets you trade your gift
              cards and crypto into cash all from your phone. With
              lightning-fast payouts, transparent rates, and 24/7 support, it’s
              the smarter way to unlock value from your digital assets anytime,
              anywhere.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {FEATURES.map((f, idx) => (
            <div
              key={idx}
              className="px-6 py-10 rounded-xl bg-white flex flex-col items-start gap-5"
            >
              <StyledBox color={f.color}>
                <img src={f.icon} alt={f.description} className="no-select" />
              </StyledBox>
              <div className="flex flex-col gap-0">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
