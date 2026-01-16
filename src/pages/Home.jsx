import "./Home.css";

export default function Home() {
  return (
    <section className="page home">
      <div className="home-inner">
        <h1 className="home-title">САБРАЊЕ</h1>

        <p className="home-subtitle">
          Место где се вредности не заборављају.
        </p>

        <div className="home-divider"></div>

        <p className="home-quote">
          „Све што није сабрано — расуто је.“
        </p>
      </div>
    </section>
  );
}
