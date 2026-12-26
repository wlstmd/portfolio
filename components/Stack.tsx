const ICON = "https://api.iconify.design";

const proficient = [
  { name: "AWS", icon: `${ICON}/logos/aws.svg` },
  { name: "Kubernetes", icon: `${ICON}/logos/kubernetes.svg` },
  { name: "Docker", icon: `${ICON}/logos/docker-icon.svg` },
  { name: "Terraform", icon: `${ICON}/logos/terraform-icon.svg` },
  { name: "ArgoCD", icon: `${ICON}/logos/argo-icon.svg` },
  { name: "NestJS", icon: `${ICON}/logos/nestjs.svg` },
];
const usable = [
  { name: "Go", icon: `${ICON}/logos/go.svg` },
  { name: "React", icon: `${ICON}/logos/react.svg` },
  { name: "Git", icon: `${ICON}/logos/git-icon.svg` },
  { name: "CNCF Projects", icon: `${ICON}/simple-icons/cncf.svg` },
  { name: "Jenkins", icon: `${ICON}/logos/jenkins.svg` },
];

export default function Stack() {
  return (
    <>
      <div className="bento-card span-6 reveal">
        <p className="card-label">
          <i className="card-dot card-dot-accent" /> Proficient
        </p>
        <div className="skill-list">
          {proficient.map((s) => (
            <div key={s.name} className="skill-row">
              <img src={s.icon} alt="" width={20} height={20} />
              {s.name}
            </div>
          ))}
        </div>
      </div>
      <div className="bento-card span-6 reveal">
        <p className="card-label">
          <i className="card-dot" /> Usable
        </p>
        <div className="skill-list">
          {usable.map((s) => (
            <div key={s.name} className="skill-row">
              <img src={s.icon} alt="" width={20} height={20} />
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
