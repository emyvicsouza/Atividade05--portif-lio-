import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contato">
      <div className="contact-inner">
        <div className="contact-left">
          <p className="contact-pre">bora conversar</p>
          <h2 className="contact-title">
            manda um <span className="highlight-c">oi</span>
          </h2>
          <p className="contact-text">
            seja para um projeto, uma collab ou só pra trocar ideia
            sobre billie eilish, pode me chamar.
          </p>
          <div className="contact-social">
            <a
              href="https://github.com/emyvicsouza"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <span className="social-icon">⌥</span> github
            </a>
            <a
              href="https://instagram.com/esd0ll"
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              <span className="social-icon">◎</span> @esd0ll
            </a>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form">
            <div className="field-group">
              <label className="field-label">nome</label>
              <input type="text" className="field-input" placeholder="seu nome aqui" />
            </div>
            <div className="field-group">
              <label className="field-label">email</label>
              <input type="email" className="field-input" placeholder="seu@email.com" />
            </div>
            <div className="field-group">
              <label className="field-label">mensagem</label>
              <textarea className="field-input field-textarea" rows="5" placeholder="oi emily, vim falar sobre..."></textarea>
            </div>
            <button className="send-btn" type="submit">
              enviar mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
