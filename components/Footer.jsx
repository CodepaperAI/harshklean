import { siteConfig } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img
          className="footer-logo"
          src={siteConfig.logoUrl}
          alt="HAARSH KLEAN"
          width="80"
          height="80"
        />
        <p>
          Professional residential cleaning services in Saskatoon. We take care of the
          cleaning so you can make the most of your week.
        </p>
      </div>
      <div className="footer-links">
        <a href={siteConfig.mainUrl}>Main Website</a>
        <a href="/#articles">Articles</a>
        <a href="/#clusters">Topics</a>
        <a href={`tel:${siteConfig.phone}`}>(306) 914-3628</a>
      </div>
      <p className="copyright">
        &copy; 2026 HAARSH KLEAN. Proudly serving Saskatoon &amp; surrounding areas.
      </p>
    </footer>
  );
}
