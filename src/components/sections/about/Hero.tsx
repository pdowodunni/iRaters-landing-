const Hero = () => {
  return (
    <section className="pb-20 md:pb-24">
      <div className="text-center items-center flex flex-col gap-md section-container">
        <h1 className="section-title max-w-[700px] w-full text-center">
          Built for <span className="text-primary">Speed</span>, Backed by{" "}
          <span className="text-primary">Trust</span>
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          At iRaters, we're on a mission to make trading gift cards and crypto
          as simple, safe, and fast as sending a text. We know how frustrating
          it is to deal with sketchy platforms, slow payments, or confusing
          rates—and that's exactly what we set out to fix.
        </p>

        <div className="rounded-xl overflow-hidden shadow-lg max-w-4xl mx-auto mt-5 no-select">
          <img
            src="/images/png/group.png"
            alt="iRaters Team"
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
