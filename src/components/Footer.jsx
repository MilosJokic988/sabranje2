import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>САБРАЊЕ © {new Date().getFullYear()}</p>
      <span>Све што није сабрано — расуто је.</span>
    </footer>
  );
}
