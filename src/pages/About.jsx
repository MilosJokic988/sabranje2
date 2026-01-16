import "./About.css";

export default function About() {
  return (
    <section className="page about">
      <div className="about-inner">
        <h2 className="about-title">О Сабрању</h2>

        <p className="about-text">
          Сабрање је настало из потребе за смиреним разговором,  
          у времену у којем је све убрзано, подељено и гласно.
        </p>

        <p className="about-text">
          Не тражимо сагласност, нити намећемо истине.  
          Тражимо простор у којем се може мислити, слушати  
          и говорити без страха и без журбе.
        </p>

        <p className="about-text">
          Сабрање верује да идентитет није препрека,  
          већ темељ. Да вредности нису прошлост,  
          већ оријентир.
        </p>

        <div className="about-divider"></div>

        <p className="about-signature">
          Сабрање није одговор.  
          Сабрање је почетак.
        </p>
      </div>
    </section>
  );
}
