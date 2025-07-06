const Feature = () => {
  return (
    <section className="section-spacing section-container text-center flex flex-col gap-lg">
      <div className="flex ">
        <span className="section-badge">Our Features</span>
      </div>
      <div>
        <img
          src="/images/png/feature.png"
          alt="Our features image"
          className="no-select"
        />
      </div>
    </section>
  );
};

export default Feature;
