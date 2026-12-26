import Image from "next/image";

const coursework = [
  "C",
  "Computer Systems",
  "Networking",
  "Security",
  "Java / Spring Boot",
  "React",
  "JSP",
  "Database",
  "HTML / CSS",
  "JavaScript",
  "Git",
];

export default function About() {
  return (
    <div className="bento-card span-7 reveal">
      <p className="card-label">
        <i className="card-dot" /> Education
      </p>
      <div className="edu-row">
        <Image
          src="/images/notion/school-emblem.png"
          alt="경북소프트웨어마이스터고등학교"
          width={96}
          height={96}
          className="edu-emblem"
        />
        <div className="edu-block">
          <p className="card-title">경북소프트웨어마이스터고등학교</p>
          <p className="card-sub">소프트웨어개발과 · 2023.03 – 2026.01</p>
        </div>
      </div>
      <div className="edu-course-list">
        {coursework.map((c) => (
          <span key={c} className="tag">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
