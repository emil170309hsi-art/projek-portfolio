import "../styles/about.css";

const skills = [
  {
    name: "HTML",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.136 3.012h15.729l-1.431 16.15-6.451 2.826-6.414-2.826-1.433-16.15z" fill="#E44D26"/>
        <path d="M12 19.652l5.209-2.283 1.227-13.85H12v16.133z" fill="#F16529"/>
        <path d="M7.498 7.898h4.502v2.205H9.797l.298 3.339H12v2.205H7.736l-.238-2.655z" fill="#fff"/>
        <path d="M16.336 7.898H12v2.205h2.275l.215-2.205zM12.18 13.442H12v2.205h2.032l.201-2.205h-2.053z" fill="#EBEBEB"/>
        <path d="M7.736 16.007H12v-2.205H9.364l-.128-1.449H7.498l.238 3.654z" fill="#fff"/>
        <path d="M12 16.007h4.264l.409-4.57h-2.753l-.145 1.688H12v2.882zM16.551 7.898h-4.551v2.205h4.346l.205-2.205z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: "CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.136 3.012h15.729l-1.431 16.15-6.451 2.826-6.414-2.826-1.433-16.15z" fill="#264DE4"/>
        <path d="M12 19.652l5.209-2.283 1.227-13.85H12v16.133z" fill="#2965F1"/>
        <path d="M7.498 7.898h4.502v2.205H9.797l.298 3.339H12v2.205H7.736l-.238-2.655z" fill="#fff"/>
        <path d="M16.336 7.898H12v2.205h2.275l.215-2.205zM12.18 13.442H12v2.205h2.032l.201-2.205h-2.053z" fill="#EBEBEB"/>
        <path d="M7.736 16.007H12v-2.205H9.364l-.128-1.449H7.498l.238 3.654z" fill="#fff"/>
        <path d="M12 16.007h4.264l.409-4.57h-2.753l-.145 1.688H12v2.882zM16.551 7.898h-4.551v2.205h4.346l.205-2.205z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E"/>
        <path d="M15.518 19.148c.608.997 1.399 1.73 2.797 1.73 1.175 0 1.926-.587 1.926-1.397 0-.972-.771-1.316-2.066-1.882l-.71-.304c-2.047-.872-3.407-1.966-3.407-4.277 0-2.128 1.623-3.749 4.16-3.749 1.806 0 3.105.629 4.04 2.274l-2.212 1.42c-.487-.872-1.013-1.215-1.828-1.215-.832 0-1.36.528-1.36 1.215 0 .851.528 1.196 1.748 1.724l.71.304c2.416 1.037 3.78 2.093 3.78 4.468 0 2.56-2.01 3.962-4.708 3.962-2.64 0-4.345-1.257-5.176-2.905l2.308-1.378zM8.872 19.51c.448.793.854 1.464 1.834 1.464.936 0 1.528-.366 1.528-1.79v-9.688h2.853v9.749c0 2.95-1.73 4.292-4.255 4.292-2.28 0-3.603-1.179-4.275-2.598l2.315-1.429z" fill="#000"/>
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="2.05" fill="#61DAFB"/>
        <ellipse cx="12" cy="12" rx="10.1" ry="3.3" stroke="#61DAFB" stroke-width="1.1" fill="none" transform="rotate(0 12 12)"/>
        <ellipse cx="12" cy="12" rx="10.1" ry="3.3" stroke="#61DAFB" stroke-width="1.1" fill="none" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10.1" ry="3.3" stroke="#61DAFB" stroke-width="1.1" fill="none" transform="rotate(-60 12 12)"/>
      </svg>
    ),
  },
  {
    name: "Git & GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.09.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
      </svg>
    ),
  },
];

const education = [
  {
    title: "SMA IT HSI",
    year: "2020 - 2023",
    description: "Jurusan IT",
  },
  {
    title: "PONPES Alhidayah",
    year: "2017 - 2020",
    description: "Diniyyah",
  },
];

function About() {
  return (
    <section className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Profil Lengkap</h3>
            <p>
              Halo! Saya Muhammad Emil Fikar, seorang pengembang web yang
              memiliki passion dalam dunia teknologi informasi. Saya percaya
              bahwa teknologi dapat menjadi solusi untuk berbagai masalah dan
              saya ingin berkontribusi dalam menciptakan solusi tersebut.
            </p>
            <h3>Informasi Pribadi</h3>
            <ul>
              <li>Nama Lengkap: Muhammad Emil Fikar</li>
              <li>Tempat, Tanggal Lahir: 17 Maret 2009</li>
              <li>Alamat: Lampung</li>
              <li>Email: emil@gmail.com</li>
              <li>Telepon: 0812-3456-7890</li>
            </ul>
          </div>
          <div className="skills-section">
            <h3>Skill</h3>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">{skill.icon}</div>
                  <div className="skill-name">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="education-section">
            <h3>Riwayat Pendidikan</h3>
            {education.map((edu, index) => (
              <div className="education-card" key={index}>
                <h4>{edu.title}</h4>
                <p>{edu.year}</p>
                <p>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
