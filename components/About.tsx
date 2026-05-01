import { FadeUp } from './FadeUp';

const points = [
  'Each token is backed by a real, audited property under a regulated SPV.',
  'Rental yields and appreciation distributed automatically via smart contracts.',
  'Trade your shares 24/7 on the secondary market — no 60-day escrow.',
];

const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div>
            <FadeUp className="about-eyebrow">— Why TokenAsset</FadeUp>
            <FadeUp as="h2" className="about-heading" delay={1}>
              Real estate built for the way the world <em>actually moves.</em>
            </FadeUp>
            <FadeUp as="p" className="about-body" delay={2}>
              For decades, owning property meant lump-sum capital, paperwork measured in
              months, and borders you couldn&apos;t cross. We rebuilt the experience from
              the ground up — fractional, instant, and verifiable on-chain.
            </FadeUp>
            <ul className="about-points">
              {points.map((p, i) => (
                <FadeUp as="li" key={p} delay={(i < 2 ? 3 : 4) as 3 | 4}>
                  <span className="check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{p}</span>
                </FadeUp>
              ))}
            </ul>
          </div>

          <FadeUp className="about-visual" delay={2}>
            <video autoPlay muted loop playsInline poster="/video-poster.jpg" preload="metadata">
              <source src="/video-hero.mp4" type="video/mp4" />
            </video>
            <span className="visual-float">Live tokenization</span>
            <div className="visual-badge">
              <span className="vb-num">+9.4%</span>
              <span className="vb-label">YTD performance</span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
