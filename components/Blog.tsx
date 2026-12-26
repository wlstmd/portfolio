export default function Blog() {
  return (
    <section id="blog" className="section">
      <a href="https://blog.wlstmd.cloud" target="_blank" rel="noreferrer" className="bento-card span-12 blog-banner reveal">
        <div className="blog-banner-row">
          <div className="blog-banner-icon">
            <i className="fa-solid fa-book-open" />
          </div>
          <div>
            <p className="kicker">writing</p>
            <h2>Blog</h2>
            <p className="blog-desc">
              ISFJ 개발자의 이야기 — Cloud &amp; DevOps를 공부하며 꾸준히 성장하고 있습니다.
            </p>
          </div>
        </div>
        <span className="btn-primary">
          Read the blog <i className="fa-solid fa-arrow-up-right-from-square" />
        </span>
      </a>
    </section>
  );
}
