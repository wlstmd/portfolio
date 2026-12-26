import Image from "next/image";

const ICON = "https://api.iconify.design/logos";

const focus = [
  { icon: "fa-solid fa-cloud", label: "Cloud Engineering" },
  { icon: "fa-solid fa-arrows-rotate", label: "DevOps" },
  { icon: "fa-solid fa-dharmachakra", label: "Kubernetes" },
];

const stack = [
  { name: "AWS", icon: `${ICON}/aws.svg` },
  { name: "Kubernetes", icon: `${ICON}/kubernetes.svg` },
  { name: "Docker", icon: `${ICON}/docker-icon.svg` },
  { name: "Terraform", icon: `${ICON}/terraform-icon.svg` },
  { name: "Linux", icon: `${ICON}/linux-tux.svg` },
  { name: "ArgoCD", icon: `${ICON}/argo-icon.svg` },
];

const journey = [
  { period: "2026 – Now", title: "계명대학교 입학", desc: "Tabula Rasa College" },
  { period: "2025", title: "전국기능경기대회 우수상", desc: "클라우드 컴퓨팅 직종 선수로 출전" },
  { period: "2023", title: "정보처리기능사 취득", desc: "경북소프트웨어마이스터고등학교 입학" },
];

const work = ["클라우드 인프라 구축 및 운영", "CI/CD 및 GitOps", "반복 작업 자동화"];

const interests = ["#Tech Blog", "#AI", "#Cloud", "#Movies", "#Music"];

export default function Hero({ postCount }: { postCount: string }) {
  return (
    <header className="hero" id="top">
      <div className="hero-top">
        <div className="hero-main">
          <Image
            src="/images/hero/bear-laptop.webp"
            alt=""
            width={648}
            height={612}
            priority
            className="hero-bear"
          />
          <div className="hero-copy">
            <p className="hero-hello">Hello, I&apos;m Jinseung</p>
            <h1 className="hero-title">
              문제를 분석하고, <em>자동화</em>하며 성장하는 엔지니어
            </h1>
            <div className="hero-intro">
              <p>
                안녕하세요. 클라우드와 인프라 자동화에 관심을 가지고 경험을 쌓아가는{" "}
                <strong>유진승</strong>입니다.
              </p>
              <p>
                Kubernetes와 AWS를 중심으로 안정적인 서비스 운영 환경을 고민하고,
                반복되는 작업을 자동화하는 과정에 흥미를 느낍니다.
              </p>
            </div>
            <ul className="hero-pills">
              {focus.map((f) => (
                <li key={f.label}>
                  <i className={f.icon} aria-hidden="true" /> {f.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="hero-card hero-profile">
          <div className="hero-profile-head">
            <h2 className="hero-card-title">Engineer Profile</h2>
            <span className="hero-badge">
              <i className="fa-solid fa-leaf" aria-hidden="true" /> Learning &amp; Building
            </span>
          </div>
          <div className="hero-person">
            <div className="hero-avatar">
              <Image src="/images/hero/bear-laptop.webp" alt="" width={648} height={612} />
            </div>
            <div>
              <strong>Jinseung Yu</strong>
              <p>Aspiring DevOps Engineer</p>
            </div>
            <a
              href="https://github.com/wlstmd"
              target="_blank"
              rel="noreferrer"
              className="hero-github"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
            </a>
          </div>
          <p className="hero-label">
            <i className="fa-solid fa-layer-group" aria-hidden="true" /> Technology Stack
          </p>
          <ul className="hero-stack">
            {stack.map((s) => (
              <li key={s.name}>
                <Image src={s.icon} alt="" width={24} height={24} /> {s.name}
              </li>
            ))}
          </ul>
          <p className="hero-label hero-focus">
            <i className="fa-solid fa-bullseye" aria-hidden="true" /> Current Focus
            <strong>Cloud Native</strong>
          </p>
        </aside>
      </div>

      <div className="hero-cards">
        <section className="hero-card">
          <h2 className="hero-card-title">My Journey</h2>
          <ol className="hero-journey">
            {journey.map((j) => (
              <li key={j.period}>
                <time>{j.period}</time>
                <strong>{j.title}</strong>
                <span>{j.desc}</span>
              </li>
            ))}
          </ol>
          <div className="hero-bars" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
        </section>

        <section className="hero-card">
          <h2 className="hero-card-title">What I Do</h2>
          <p className="hero-card-text">
            AWS와 Kubernetes를 중심으로 안정적인 서비스 운영 환경을 고민합니다.
          </p>
          <ul className="hero-checks">
            {work.map((w) => (
              <li key={w}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" /> {w}
              </li>
            ))}
          </ul>
          <Image
            src="/images/hero/cloud-servers.webp"
            alt=""
            width={384}
            height={540}
            className="hero-art hero-art-cloud"
          />
        </section>

        <section className="hero-card">
          <h2 className="hero-card-title">Beyond Coding</h2>
          <p className="hero-card-text">
            기술을 배우는 것에서 더 나아가,{" "}
            <a href="https://blog.wlstmd.cloud" target="_blank" rel="noreferrer">
              블로그에 {postCount}개의 글
            </a>
            을 쓰며 지식을 공유합니다.
          </p>
          <ul className="hero-tags">
            {interests.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Image
            src="/images/hero/bear-music.webp"
            alt=""
            width={342}
            height={494}
            className="hero-art hero-art-bear"
          />
        </section>
      </div>
    </header>
  );
}
