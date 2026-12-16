const StarWrapper = (Component, idName) =>
  function HOC() {
    return (
      <section className="relative z-0 mx-auto w-full max-w-[1360px] px-5 py-12 sm:px-10 sm:py-16">
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>

        <Component />
      </section>
    );
  };

export default StarWrapper;
