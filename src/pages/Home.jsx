import { Link } from "react-router-dom";
import "../styles/home.css";
import image from "../image/image.png"

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <img
          src={image}
          alt="Profile"
          className="hero-image"
        />
        <h1 className="hero-name">
          Muhammad <span>Emil Fikar</span>
        </h1>
        <p className="hero-description">
          Saya adalah seorang pengembang web yang antusias dalam menciptakan
          solusi digital yang inovatif. Fokus pada pengembangan frontend dengan
          React dan selalu bersemangat belajar teknologi baru.
        </p>
        <div className="hero-buttons">
          <Link to="/project" className="btn btn-primary">
            Lihat Project
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Hubungi Saya
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
