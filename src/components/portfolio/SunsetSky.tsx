import { STARS } from "./stars";

/** Decorative sunset scene behind the intro. Driven by the --p scroll variable set on the page root. */
export function SunsetSky() {
  return (
    <>
      <div className="sk-night" aria-hidden="true" />
      <div className="sk-dusk" aria-hidden="true" />
      <div className="sk-gold" aria-hidden="true" />
      <svg
        className="stars"
        aria-hidden="true"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
      >
        {STARS.map(([x, y, r, twinkle]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={r}
            className={twinkle === 1 ? "tw" : twinkle === 2 ? "tw2" : undefined}
          />
        ))}
      </svg>
      <div className="cloud c1" aria-hidden="true" />
      <div className="cloud c2" aria-hidden="true" />
      <div className="sunpos" aria-hidden="true">
        <div className="sunmove">
          <div className="halo" />
          <div className="disc" />
          <div className="disc2" />
        </div>
      </div>
      <svg className="hills" aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none">
        <path
          className="h-far"
          d="M0 70C120 30 220 60 340 45C480 25 560 80 700 62C860 40 960 10 1100 45C1240 80 1340 55 1440 35L1440 140L0 140Z"
        />
        <path
          className="h-mid"
          d="M0 100C140 70 260 105 420 85C580 62 700 110 860 98C1020 86 1160 60 1300 88L1440 96L1440 140L0 140Z"
        />
        <path
          className="h-near"
          d="M0 125C200 108 360 130 560 120C760 108 960 132 1160 118C1280 110 1380 118 1440 114L1440 140L0 140Z"
        />
      </svg>
      <div className="w-night" aria-hidden="true" />
      <div className="w-dusk" aria-hidden="true" />
      <div className="w-gold" aria-hidden="true" />
      <div className="refl" aria-hidden="true" />
      <div className="fade" aria-hidden="true" />
      <div className="scrim" aria-hidden="true" />
    </>
  );
}
