import RevealText from './RevealText';

export default function PageHero({ eyebrow, title, subtitle, image, alt, theme = 'dark' }) {
  return (
    <header className={`page-hero page-hero--${theme}`}>
      <div className="page-hero__bg" aria-hidden="true">
        <img src={image} alt="" className="page-hero__ambient" />
        <img src={image} alt={alt || title} className="page-hero__img" loading="eager" />
        <div className="page-hero__scrim" />
      </div>

      <div className="container page-hero__inner">
        <span className="eyebrow">{eyebrow}</span>
        <RevealText text={title} as="h1" className="display-xl page-hero__title" />
        {subtitle && <p className="editorial-lead page-hero__subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}
