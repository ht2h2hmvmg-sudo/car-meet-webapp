import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <Link to="/" style={styles.logo}>🚗 Raduni Auto</Link>
        <div>
          <Link to="/crea-evento" style={styles.btn}>+ Crea Evento</Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "64px",
    background: "#cc0000",
    color: "#fff",
  },
  logo: {
    color: "white",
    fontWeight: "bold",
    fontSize: "20px",
    textDecoration: "none"
  },
  btn: {
    padding: "8px 12px",
    background: "white",
    color: "#cc0000",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "700",
    marginLeft: "8px"
  }
};
