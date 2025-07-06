const Story = () => {
  return (
    <section className="relative section-spacing bg-[#1B207C] text-white min-h-[650px] flex justify-center items-center">
      <div className="section-container w-full h-full text-center flex flex-col justify-center items-center">
        <div className="mb-6">
          <img
            src="/images/png/logo-button.png"
            alt="iRaters Icon"
            className="mx-auto w-[110px] h-[110px] absolute top-10 left-10"
          />
        </div>
        <h2 className="section-title">Our Story</h2>
        <p className="mx-auto text-lg text-gray-300">
          iRaters started with a simple goal: help everyday people unlock the
          full value of their digital assets without stress. Whether you're
          trading your first gift card or cashing out crypto on the go, we’ve
          created a platform that works fast, stays fair, and always puts users
          first.
        </p>
        <p className="mx-auto text-lg text-gray-300 mt-4">
          Since launch, we’ve grown into a trusted solution for thousands across
          Nigeria delivering instant payouts, 24/7 support, and an experience
          that just works.
        </p>
      </div>
    </section>
  );
};

export default Story;
