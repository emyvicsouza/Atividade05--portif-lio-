import React, { useEffect, useRef } from "react";
import "./Hero.css";

const Hero = () => {
  const tagsRef = useRef([]);

  useEffect(() => {
    tagsRef.current.forEach((el, i) => {
      if (el) {
        el.style.animationDelay = `${i * 0.15}s`;
        el.classList.add('animate-in');
      }
    });
  }, []);

  return (
    <section className="hero-container" id="home">
      <div className="hero-bg-orb orb1"></div>
      <div className="hero-bg-orb orb2"></div>

      <div className="hero-content">
        <p className="hero-pre" ref={el => tagsRef.current[0] = el}>
          — desenvolvendo entre acordes e pincéis
        </p>

        <h1 className="hero-title" ref={el => tagsRef.current[1] = el}>
          olá mundo, eu sou<br />
          <span className="name-highlight">emily</span>
          <span className="name-alias"> / (emy para os próximos)</span>
        </h1>

        <p className="hero-subtitle" ref={el => tagsRef.current[2] = el}>
          estudante de dev · artista · fã de billie eilish
        </p>

        <div className="hero-tags" ref={el => tagsRef.current[3] = el}>
          <span className="tag">guitarra</span>
          <span className="tag">moda</span>
          <span className="tag">cinema</span>
          <span className="tag">leitura</span>
          <span className="tag">arte visual</span>
        </div>

        <div className="hero-cta" ref={el => tagsRef.current[4] = el}>
          <a href="#projetos" className="btn-primary">ver projetos</a>
          <a href="#sobre" className="btn-ghost">sobre mim</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-frame">
          <div className="avatar-inner">
            <img
              src="src/assets/eumesma.png"
              alt="Avatar Emily"
              className="avatar-img"
            />
          </div>
          <div className="avatar-ring"></div>
          <div className="avatar-glow"></div>
        </div>

        <div className="floating-badge badge1">
          <span>🎸</span> guitarra
        </div>
        <div className="floating-badge badge2">
          <span>🎬</span> cinema
        </div>
        <div className="floating-badge badge3">
          <span>🖤</span> billie eilish
        </div>
      </div>
    </section>
  );
};

export default Hero;
