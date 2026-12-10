export default function PageBanner({ badge, title, subtitle }) {
  return (
    <section className="page-banner">
      <div className="page-banner-inner">
        {badge && <span className="banner-badge">{badge}</span>}
        <h1 className="banner-title">{title}</h1>
        {subtitle && <p className="banner-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
