const contacts = [
  { href: "mailto:wlstmd@wlstmd.cloud", icon: "fa-solid fa-envelope", name: "Email", value: "wlstmd@wlstmd.cloud" },
  { href: "https://github.com/wlstmd", icon: "fa-brands fa-github", name: "GitHub", value: "github.com/wlstmd" },
  { href: "https://www.linkedin.com/in/wlstmd", icon: "fa-brands fa-linkedin", name: "LinkedIn", value: "linkedin.com/in/wlstmd" },
  { href: "https://www.instagram.com/wlstmd_", icon: "fa-brands fa-instagram", name: "Instagram", value: "instagram.com/wlstmd_" },
];

export default function Connect() {
  return (
    <section id="connect" className="section connect-section">
      <div className="section-title reveal">
        <p className="kicker">elsewhere</p>
        <h2>Connect</h2>
      </div>

      <div className="connect-grid">
        {contacts.map((c) => {
          const external = c.href.startsWith("http");
          return (
            <a
              key={c.name}
              href={c.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="connect-card reveal"
            >
              <i className={c.icon} />
              <div>
                <strong>{c.name}</strong>
                <small>{c.value}</small>
              </div>
              <i className="fa-solid fa-arrow-up-right-from-square arrow" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
