import { KonohaMark } from "@/components/konoha-mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="site-footer-top">
          <a href="#top" className="site-footer-brand" aria-label="Back to top">
            <KonohaMark className="h-8 w-8" strokeWidth={7} />
            <span className="display">Naruto</span>
            <span className="eyebrow">The Will of Fire</span>
          </a>
          <nav className="site-footer-nav" aria-label="Footer">
            <a href="#prologue">Prologue</a>
            <a href="#roster">The Twenty</a>
            <a href="#villages">Villages</a>
            <a href="#akatsuki">Akatsuki</a>
            <a href="#legacy">Credits</a>
          </nav>
        </div>
        <div className="site-footer-bottom">
          <p>
            © 2026 · Unofficial fan project. Naruto and all related characters
            © Masashi Kishimoto, Shueisha, Studio Pierrot. Artwork ©{" "}
            <a
              href="https://x.com/aestheticsguyz"
              target="_blank"
              rel="noreferrer noopener"
            >
              @aestheticsguyz
            </a>
            . No affiliation or endorsement.
          </p>
          <p className="site-footer-jp jp" lang="ja">
            火の意志は消えない。
          </p>
        </div>
      </div>
      <span className="site-footer-watermark jp" aria-hidden="true">
        火の意志
      </span>
    </footer>
  );
}
