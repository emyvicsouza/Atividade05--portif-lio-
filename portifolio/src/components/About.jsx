import React from "react";
import "./About.css";

const About = () => {
  const interesses = [
    { icon: "🎸", label: "Guitarra" },
    { icon: "📚", label: "Leitura" },
    { icon: "✏️", label: "Desenho" },
    { icon: "👗", label: "Moda" },
    { icon: "🎬", label: "Cinema" },
    { icon: "🎵", label: "Música" },
    { icon: "🎭", label: "Artes Cênicas" },
    { icon: "🖼️", label: "Artes Visuais" },
  ];

  const musicas = ["pop", "mpb", "soul", "k-pop", "indie"];

  const techs = [
    { name: "HTML / CSS", level: 80 },
    { name: "JavaScript", level: 60 },
    { name: "React", level: 55 },
    { name: "C#", level: 45 },
  ];

  return (
    <section className="about-section" id="sobre">
      <div className="about-header">
        <p className="about-pre">— quem sou</p>
        <h2 className="about-title">
          além do <span className="highlight">código</span>
        </h2>
      </div>

      <div className="about-grid">

        {/* Bio */}
        <div className="about-card bio-card">
          <p className="card-label">bio</p>
          <p className="about-bio">
            oi!!! sou a emily, também conhecida como{" "}
            <strong>emy</strong>. sou estudante de desenvolvimento de sistema,
            mas minha alma mora entre a arte, a moda, a cinematografia
            e as artes cênicas. faço trabalho voluntário na escola e
            ainda arrisco umas notas na guitarra.
          </p>
          <p className="about-bio" style={{ marginTop: "12px" }}>
            a arte pra mim é a maneira mais linda de demonstrar os sentimentos mais profundos do ser humano.
          </p>
          <div className="music-tags">
            <span className="tag-label"> música que escuto:</span>
            <div className="tags-row">
              {musicas.map(m => (
                <span key={m} className="music-chip">{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Interesses */}
        <div className="about-card interests-card">
          <p className="card-label">interesses</p>
          <div className="interests-grid">
            {interesses.map((item) => (
              <div key={item.label} className="interest-item">
                <span className="interest-icon">{item.icon}</span>
                <span className="interest-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="about-card skills-card">
          <p className="card-label">habilidades técnicas</p>
          <div className="skills-list">
            {techs.map(t => (
              <div key={t.name} className="skill-row">
                <div className="skill-header">
                  <span className="skill-name">{t.name}</span>
                  <span className="skill-pct">{t.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-fill"
                    style={{ width: `${t.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <p className="about-note">ainda aprendendo.</p>
        </div>

      </div>
    </section>
  );
};

export default About;
