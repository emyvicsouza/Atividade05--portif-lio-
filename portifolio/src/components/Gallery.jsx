import React from "react";
import "./Gallery.css";

const Gallery = () => {
  const projetos = [
    {
      id: 1,
      nome: "guitarra",
      desc: "acho que é uma das maneiras de expressar os sentimentos seja tocando, cantando ou escrevendo alguma letra. quando eu começei a tocar foi muito bom pois eu descobri umas das maneiras de me expressar sem precisar dizer oq eu sinto. ",
      techs: ["React", "JavaScript"],
      status: "feito",
    },
    {
      id: 2,
      nome: "moda",
      desc: "gosto muito de coisas excêntricas, ou seja gosto de roupas e acessorios bem pesados ou pelo menos que mostre sua personalidade em forma de um look. eu gosto de estudar sobre moda. é muito bom pra mim me aprofundar no assunto porque eu desejo trabalhar com isso.",
      techs: ["C#", "HTML", "CSS", "React"],
      status: "feito",
    },

    
    {
      id: 3,
      nome: "teatro (musical)",
      desc: "por meio das minhas habilidades com os instrumentos musicais, colocá-los ao palco abriria portas ao meu eu intríseco.",
      techs: ["C#", "React", "SQL"],
      status: "em progresso",
    },
  ];

  return (
    <section className="gallery-section" id="projetos">
      <div className="gallery-header">
        <p className="gallery-pre"> o que construí</p>
        <h2 className="gallery-title">
          meus <span className="highlight-g">projetos</span>
        </h2>
      </div>

      <div className="gallery-grid">
        {projetos.map((proj) => (
          <div key={proj.id} className="proj-card">
            <div className="proj-card-top">
              <div className="window-dots">
                <div className="dot-r"></div>
                <div className="dot-y"></div>
                <div className="dot-g"></div>
              </div>
              <span className={`status-badge ${proj.status === 'em progresso' ? 'in-progress' : ''}`}>
                {proj.status}
              </span>
            </div>

            <div className="proj-card-body">
              <p className="proj-code-hint">const projeto =</p>
              <h3 className="proj-name">"{proj.nome}"</h3>
              <p className="proj-desc">{proj.desc}</p>

              <div className="proj-techs">
                {proj.techs.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="proj-card-footer">
              <a href="https://github.com/emyvicsouza/React" target="_blank" rel="noreferrer" className="proj-link">
                ver no github →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
