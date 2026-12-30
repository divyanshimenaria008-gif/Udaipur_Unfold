import './BrandLogo.css';

/**
 * Udaipur Unfolded Brand Logo System
 * Faithfully reflects the user's shared ChatGPT logo reference:
 * - Sweeping dusty-rose "U" ribbon wave + tiny butter-yellow crown
 * - Soft pink sun + cream palace domes behind the wave
 * - Warm cocoa "Unfolded" script feel + tiny sparkle accent
 *
 * Variants:
 * - 'compact'  : Crisp symbol + wordmark for powder-lavender Navbar & Footer
 * - 'hero'     : Displays the exact downloaded reference artwork styled seamlessly as a glowing scrapbook emblem
 * - 'sticker'  : Die-cut paper sticker version for scrapbook spreads
 */
export default function BrandLogo({ variant = 'compact', animate = true }) {
  if (variant === 'hero') {
    return (
      <div className={`blogo-hero ${animate ? 'blogo-hero--anim' : ''}`}>
        <img
          src="/images/brand/logo-reference.jpg"
          alt="Udaipur Unfolded logo — dusty-rose U with crown, pink sun, City Palace, camera, Polaroids, and paper airplane"
          className="blogo-hero__img"
        />
      </div>
    );
  }

  if (variant === 'sticker') {
    return (
      <div className={`blogo-sticker ${animate ? 'blogo-sticker--anim' : ''}`} aria-label="Udaipur Unfolded sticker">
        <img src="/images/brand/logo-reference.jpg" alt="Udaipur Unfolded" />
      </div>
    );
  }

  /* Compact crisp vector mark for Navbar & Footer (matches reference palette & elements exactly!) */
  return (
    <span className={`blogo-compact ${animate ? 'blogo-compact--anim' : ''}`}>
      <svg
        width="38"
        height="34"
        viewBox="0 0 48 42"
        fill="none"
        aria-hidden="true"
        className="blogo-compact__mark"
      >
        {/* Soft dusty-rose sun */}
        <circle cx="29" cy="17" r="9.5" fill="#F3D5D9" className="bl-sun" />
        {/* Tiny butter-yellow crown perched above U */}
        <path
          d="M9 12 L11 6 L14.5 9.5 L18 6 L20 12 Z"
          fill="#F5D58B"
          stroke="#514047"
          strokeWidth="1.4"
          strokeLinejoin="round"
          className="bl-crown"
        />
        {/* Delicate palace domes */}
        <path
          d="M23 23 Q25 18 27.5 18 Q30 18 32 23 M33 23 Q34.5 19 37 19 Q39.5 19 41 23 M22 23 H42 V27 H22 Z"
          fill="#FFFDF9"
          stroke="#514047"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="bl-palace"
        />
        {/* Sweeping dusty-rose U wave flourish */}
        <path
          d="M9 15 C9 28 16 33 22 27 C27 22 35 26 42 29"
          stroke="#D9829D"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="bl-wave"
        />
        <path
          d="M9 15 V26 C9 33 19 35 22 25 V17"
          stroke="#B85F7C"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="bl-u"
        />
        {/* Finishing tiny sparkle */}
        <path
          d="M41 9 L42 11.4 L44.4 12.4 L42 13.4 L41 15.8 L40 13.4 L37.6 12.4 L40 11.4 Z"
          fill="#F5D58B"
          className="bl-spark"
        />
      </svg>

      <span className="blogo-compact__text">
        <span className="blogo-compact__u">Udaipur</span>
        <span className="blogo-compact__sub">Unfolded</span>
      </span>
    </span>
  );
}
