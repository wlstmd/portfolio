import Image from "next/image";

const flagship = {
  name: "Personal Cloud Platform",
  period: "2025 – Present",
  summary:
    "오라클 클라우드(OCI) 쿠버네티스 클러스터 위에서 ArgoCD로 GitOps 배포 파이프라인을 운영하는 개인 인프라 프로젝트. 아래 서비스들을 각각 독립된 워크로드로 배포·관리하고 있다.",
  points: [
    "ArgoCD의 App-of-Apps 패턴으로 여러 서비스의 매니페스트를 하나의 Git 저장소에서 관리하고 자동 동기화",
    "ArgoCD Image Updater가 GHCR에 올라온 새 컨테이너 이미지를 감지하면 매니페스트를 자동으로 갱신",
    "Kubernetes Gateway API의 HTTPRoute로 서비스별 서브도메인을 라우팅",
  ],
  tech: ["OCI", "Kubernetes", "ArgoCD", "Traefik", "GHCR"],
};

type DeployProject = {
  name: string;
  href: string;
  desc: string;
  img?: string;
  icon?: string;
  tags: string[];
};

const deployed: DeployProject[] = [
  {
    name: "입김 편지",
    href: "https://ipgim.wlstmd.cloud",
    desc: "김 서린 창문에 손가락으로 쓰는 편지. 받은 사람이 입김을 불면 글씨가 떠오른다.",
    img: "/images/projects/live-ipgim.jpg",
    tags: ["Next.js", "Canvas"],
  },
  {
    name: "Daily AI",
    href: "https://daily-ai.wlstmd.cloud",
    desc: "집중 타이머, AI 학습 로드맵, PDF/PPT 기반 AI 퀴즈 코치를 제공하는 개인용 생산성 앱. 웹은 Next.js, 네이티브 앱은 SwiftUI로 구성.",
    icon: "fa-solid fa-brain",
    tags: ["Next.js", "SwiftUI", "Neon Postgres", "Clerk"],
  },
  {
    name: "KMU Room Finder",
    href: "https://kmu-room-finder.wlstmd.cloud",
    desc: "계명대 성서·대명 캠퍼스의 지금 비어있는 강의실을 지도에서 바로 확인하는 서비스. 공식 시간표 기반으로 매 학기 갱신.",
    img: "/images/projects/live-roomfinder.png",
    tags: ["Next.js", "Kakao Map", "Scheduled Sync"],
  },
  {
    name: "Keycap",
    href: "https://keycap.wlstmd.cloud",
    desc: "스트레스를 풀어주는 귀여운 온라인 키캡 클릭 토이. 자유모드와 타임어택 모드를 지원.",
    img: "/images/projects/live-keycap.png",
    tags: ["React", "Vite", "Supabase"],
  },
  {
    name: "Terminal",
    href: "https://terminal.wlstmd.cloud",
    desc: "브라우저에서 바로 실행되는 웹 터미널. 자기소개와 기술 스택을 커맨드로 탐색할 수 있다.",
    img: "/images/projects/live-terminal.png",
    tags: ["JavaScript", "xterm.js"],
  },
  {
    name: "Tree",
    href: "https://tree.wlstmd.cloud",
    desc: "파티클로 그려지는 인터랙티브 홀리데이 트리. 캔버스 기반 비주얼 실험 프로젝트.",
    img: "/images/projects/live-tree.png",
    tags: ["Canvas", "WebGL"],
  },
  {
    name: "민원 AI",
    href: "https://minwon-ai.wlstmd.cloud",
    desc: "대구 남구 생활민원 서비스. 사진 한 장을 올리면 AI가 민원 유형을 분류하고 담당 부서·접수 내용까지 자동으로 정리해준다.",
    img: "/images/projects/live-minwon-ai.png",
    tags: ["Next.js", "AI Vision"],
  },
  {
    name: "기숙사 택배 관리 시스템",
    href: "https://dormitory.wlstmd.cloud",
    desc: "기숙사 퇴사 택배 운송장 신청을 한곳에서 받고, 층별 명단을 자동으로 정리해주는 서비스.",
    img: "/images/projects/live-dormitory-admin.png",
    tags: ["Next.js"],
  },
  {
    name: "AWS Cost",
    href: "https://github.com/GBSWHS/AWS-Cost",
    desc: "AWS 계정 ID만 입력하면 이번 달 AWS 사용 비용을 바로 확인할 수 있는 대시보드.",
    img: "/images/projects/proj-aws-cost-hq.png",
    tags: ["React", "NestJS", "AWS Cost Explorer API"],
  },
  {
    name: "GBSWHS Github Registrar",
    href: "https://notion.wlstmd.cloud/0fb7b6d3-7d82-454b-af8d-89f620dda756",
    desc: "학교 GitHub Organization에 학생을 안전하게 초대하는 시스템. 접속 IP를 학교 IP와 대조해, 교내 사용자만 GitHub OAuth로 가입할 수 있도록 구현.",
    img: "/images/projects/proj-gbswhs-registrar-hq.png",
    tags: ["NestJS", "GitHub OAuth"],
  },
  {
    name: "Marine Project",
    href: "https://notion.wlstmd.cloud/1d57ed89-b6d1-80f6-95cd-fe5c0ee2cd25",
    desc: "해양 레저 중 해파리 쏘임 사고를 줄이기 위해 카카오맵 API로 위험 지역을 시각화하고, 사용자가 직접 위험 지역을 신고할 수 있는 웹 서비스.",
    img: "/images/projects/proj-marine-hq.png",
    tags: ["JSP", "Oracle", "Kakao Map"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-title reveal">
        <p className="kicker">built things</p>
        <h2>Projects</h2>
      </div>

      <div className="bento-grid">
        <div className="bento-card span-12 reveal">
          <div className="project-feature-head">
            <strong>Personal Cloud Platform</strong>
            <time>{flagship.period}</time>
          </div>
          <p className="project-feature-summary">{flagship.summary}</p>
          <ul className="project-feature-points">
            {flagship.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="project-feature-foot">
            <div className="project-tags">
              {flagship.tech.map((t) => (
                <span key={t} className="project-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {deployed.map((p) => (
          <a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="bento-card deploy-card span-4 reveal"
          >
            {p.img ? (
              <div className="deploy-thumb">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
            ) : (
              <div className="deploy-icon-thumb">
                <i className={p.icon} />
              </div>
            )}
            <div className="deploy-head">
              <strong>{p.name}</strong>
              <i
                className="fa-solid fa-arrow-up-right-from-square"
                style={{ fontSize: "0.72rem", color: "var(--text-tertiary)" }}
              />
            </div>
            <p className="deploy-desc">{p.desc}</p>
            <div className="deploy-foot project-tags">
              {p.tags.map((t) => (
                <span key={t} className="project-tag">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
