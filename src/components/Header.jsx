
import profileImage from "../assets/profile.jpg";

function Header() {
  return (
    <header className="hero">
      <div className="hero-image">
        <img src={profileImage} alt="Profile portrait" />
      </div>

      <div className="hero-details">
        <p className="hero-subtitle">
          PROFESSIONAL PORTFOLIO
        </p>

        <h1 className="hero-name">
          YOUR NAME
        </h1>

        <div className="hero-line"></div>

        <p className="hero-role">
          YOUR PROFESSIONAL TITLE
        </p>
      </div>

      <div className="hero-decoration">
        <span>PROFILE</span>
        <span>PORTFOLIO</span>
        <span>2026</span>
      </div>
    </header>
  );
}

export default Header;
