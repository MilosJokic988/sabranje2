import "./OurGold.css";

const values = [
  {
    title: "Истина",
    text: "Без истине нема разговора. Без разговора нема заједнице.",
  },
  {
    title: "Част",
    text: "Част није савршенство, већ одговорност за оно што јесмо.",
  },
  {
    title: "Заједништво",
    text: "Сабрани смо онда када слушамо једни друге.",
  },
  {
    title: "Постојаност",
    text: "Вредности које трају не настају преко ноћи.",
  },
  {
    title: "Памћење",
    text: "Народ који памти зна куда иде.",
  },
];

export default function OurGold() {
  return (
    <section className="page gold">
      <div className="gold-inner">
        <h2 className="gold-title">Наше злато</h2>

        <div className="gold-list">
          {values.map((v, i) => (
            <div
              className="gold-item"
              key={i}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
