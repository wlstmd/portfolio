const certs = [
  { name: "Oracle Cloud Infrastructure Certified Foundations Associate", date: "2026.12" },
  { name: "정보처리기능사", date: "2023.09" },
  { name: "정보처리산업기사", date: "2024.12" },
  { name: "리눅스마스터", date: "2024.06" },
];

export default function Certifications() {
  return (
    <div className="bento-card span-5 reveal">
      <p className="card-label">
        <i className="card-dot" /> Certifications
      </p>
      <ul className="cert-list">
        {certs.map((c) => (
          <li key={c.name}>
            <span>{c.name}</span>
            <time>{c.date}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}
