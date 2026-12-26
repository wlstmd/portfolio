import Image from "next/image";

export default function Hero({ postCount }: { postCount: string }) {
  return (
    <header className="hero" id="top">
      <div className="hero-inner">
        <Image
          src="/images/notion/hero-bear.png"
          alt=""
          width={88}
          height={88}
          className="hero-icon"
        />

        <h1 className="hero-title">성장하는 엔지니어 유진승입니다</h1>

        <div className="hero-intro">
          <p>
            👋 안녕하세요! <strong>DevOps 엔지니어</strong>를 희망하고 있는
            유진승입니다.
          </p>
          <p className="hl-strong">
            배움을 나누며 함께 성장하는 걸 즐기고, 반복되는 일은 자동화로
            줄이는 걸 좋아합니다. 🙏
          </p>
        </div>

        <div className="hero-stats">
          <a
            href="https://blog.wlstmd.cloud"
            target="_blank"
            rel="noreferrer"
            className="hero-stat"
          >
            <i className="fa-solid fa-book-open" />
            <div>
              <strong>{postCount}개</strong>
              <span>블로그 포스팅</span>
            </div>
          </a>
          <a href="#projects" className="hero-stat">
            <i className="fa-solid fa-arrows-rotate" />
            <div>
              <strong>GitOps</strong>
              <span>ArgoCD 자동 배포</span>
            </div>
          </a>
          <a href="#about" className="hero-stat">
            <i className="fa-solid fa-server" />
            <div>
              <strong>DevOps</strong>
              <span>소프트웨어개발과 전공</span>
            </div>
          </a>
        </div>

        <div className="cta-row">
          <a
            href="https://github.com/wlstmd"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <i className="fa-brands fa-github" /> View GitHub
          </a>
          <a href="#projects" className="btn-link">
            See projects <i className="fa-solid fa-chevron-right" />
          </a>
        </div>
      </div>
    </header>
  );
}
