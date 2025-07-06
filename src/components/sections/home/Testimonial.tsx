import useEmblaCarousel from "embla-carousel-react";
import { RotatedEllipseShadow } from "../../../utils/Shadow";
import { Star } from "../../icons";

const Testimonial = () => {
  const [emblaRef] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const TESTIMONIALS = [
    {
      rating: 5,
      text: "Don't just take our word for it, see why people are switching to iRaters every day.",
      name: "Oluwapelumi Joseph",
    },
    {
      rating: 5,
      text: "Great 👍 EZE ELECHE AMADI, the app is very good for trading BTC, you can buy giftcards, and use it for trading the app is very reliable and recommended 👍 👌 😀 ✅️",
      name: "Kehinde Babalola",
    },
    {
      rating: 5,
      text: "I will always love and trade with iRaters, tested and trusted to trade with. The App is users friendly, the interface is easy to access, greatest Coin vendor at all time, iRaters be boss.",
      name: "Peter Aggrey",
    },
    {
      rating: 5,
      text: "For me, iRaters app is the best at the moment, when it comes to digital currency, good rate and punctuality, good customer service response top notch I encourage you to use this app️",
      name: "Oluwapelumi Joseph",
    },
    { rating: 5, text: "I will always love...", name: "Kehinde Babalola" },
    { rating: 5, text: "For me, iRaters app...", name: "Peter Aggrey" },
  ];

  return (
    <section className="section-spacing overflow-hidden">
      <div className="section-container relative flex flex-col gap-lg">
        <RotatedEllipseShadow />

        <div className="flex flex-col gap-sm">
          <span className="section-badge">Testimonial</span>
          <div className="flex flex-col gap-md">
            <h2 className="section-title">You Trade. We deliver.</h2>
            <p className="max-w-[600px] text-[18px] mx-auto text-black">
              Don't just take our word for it, see why people are switching to
              iRaters every day.
            </p>
          </div>
        </div>

        {/* Embla Carousel */}
        <div className="overflow-hidden pb-4" ref={emblaRef}>
          {/* 👇 This is the actual track Embla slides */}
          <div className="flex gap-4">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="min-w-[300px] md:min-w-[450px] max-w-[350px] md:max-w-[500px] flex-shrink-0 bg-white rounded-xl py-6 px-4 text-start"
              >
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, index) => (
                    <Star key={index} />
                  ))}
                </div>
                <p className="text-gray-900 mb-4">"{t.text}”</p>
                <p className="font-semibold text-gray-900">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
