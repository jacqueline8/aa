import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header
      style={{
        background: "#045A33FF",
        color: "pink",
        padding: "12px",
        display: "flex",
        justifyContent: "space-between",
      }}

    >
      <h1> 🍓Jacqueline Luna </h1>
      <nav style={{ display: "flex", gap: "12px" }}>
        <Link to="/" style={{ color: "pink" }}>Inicio</Link>
        <Link to="/experience" style={{ color: "pink" }}>Experiencia</Link>
        {/* <Link to="/typescript" style={{ color: "white" }}>TypeScript</Link> */}
        <Link to="/react" style={{ color: "white" }}>React</Link>
        <Link to="/contact" style={{ color: "pink" }}>Contacto</Link>
        <Link to="/reactConceptsExamples" style={{ color: "pink" }}>ReactConceptsExamples</Link>
          

      </nav>
    </header>
  );
}