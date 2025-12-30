
const B2BContent = () => {
  const cardClass =
    "p-6 text-left shadow-lg transition rounded-[8px] flex flex-col justify-between relative bg-white";

  const badgeStyle =
    "bg-[var(--darkblue)] absolute bottom-3 right-3 w-5 h-5 text-white flex items-center justify-center text-xl";

  return (
    <section className="py-16 px-4 text-center bg-[var(--white)]">
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--black)] mb-3">
        Your one-stop-shop <br /> for <span className="text-black">B2B content</span>
      </h2>
      <p className="text-gray-500 max-w-xl mx-auto mb-12">
        From SEO to LinkedIn Thought leadership, and everything in between.
      </p>

      {/* First Row */}
      <div className="flex flex-wrap justify-center gap-6 mb-6">
        {/* Design */}
        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 350, height: 180 }}>
          <div>
            <h3 className="text-lg font-semibold mb-2">Design</h3>
            <p className="text-sm text-gray-600 mt-10">
              Standing out is easier than you think. Our designers create visuals
              that grab attention and leave a lasting impression.
            </p>
          </div>
          <div className="absolute bottom-3 right-3 w-6 h-6 bg-[var(--servviceIcon)] text-black flex items-center justify-center text-sm">
            -
          </div>
        </div>

        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 209, height: 180 }}>
          <h3 className="text-lg font-semibold mb-2">Copywriting</h3>
          <div className={badgeStyle}>+</div>
        </div>

        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 209, height: 180 }}>
          <h3 className="text-lg font-semibold mb-2">Videography</h3>
          <div className={badgeStyle}>+</div>
        </div>
      </div>

      {/* Second Row */}
      <div className="flex flex-wrap justify-center gap-5">
        {/* Motion Design */}
        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 300, height: 180 }}>
          <h3 className="text-lg font-semibold mb-2">Motion Design</h3>
          <div className={badgeStyle}>+</div>
        </div>

        {/* Thought Leadership */}
        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 209, height: 180 }}>
          <h3 className="text-lg font-semibold mb-2">Thought leadership</h3>
          <div className={badgeStyle}>+</div>
        </div>

        {/* SEO */}
        <div className={`${cardClass}`} style={{ width: "100%", maxWidth: 209, height: 180 }}>
          <h3 className="text-lg font-semibold mb-2">
            Search Engine Optimization
          </h3>
          <div className={badgeStyle}>+</div>
        </div>
      </div>
    </section>
  );
};

export default B2BContent;
