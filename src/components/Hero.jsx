import { cafe } from "../data.js";

const stats = [
  { value: "4am", label: "Ovens on" },
  { value: "Weekly", label: "Fresh roast" },
  { value: "Local", label: "Farm partners" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Neighborhood café · Est. 2019</p>
          <h1>{cafe.tagline}</h1>
          <p className="hero__lead">
            Small-batch coffee, pastries baked before sunrise, and plates made with
            ingredients from farms down the road. Pull up a chair.
          </p>
          <div className="hero__actions">
            <a href="#menu" className="btn">
              See the menu
            </a>
            <a href="#reserve" className="btn btn--ghost">
              Reserve a table
            </a>
          </div>

          <ul className="hero__stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__arch">
            <span className="hero__cup">☕</span>
          </div>
          <span className="hero__chip hero__chip--a">🥐 Baked this morning</span>
          <span className="hero__chip hero__chip--b">🌱 Locally sourced</span>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        ↓
      </div>
    </section>
  );
}