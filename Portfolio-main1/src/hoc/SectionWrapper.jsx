import Screen from "./Screen";

// `split` sections lay out their own <Screen>s because they need more than one.
const StarWrapper = (Component, idName, { split = false } = {}) =>
  function HOC() {
    return (
      <section className="page-section relative z-0 mx-auto w-full max-w-[1360px] px-5 py-12 sm:px-10 sm:py-16">
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>

        {split ? (
          <Component />
        ) : (
          <Screen>
            <Component />
          </Screen>
        )}
      </section>
    );
  };

export default StarWrapper;
