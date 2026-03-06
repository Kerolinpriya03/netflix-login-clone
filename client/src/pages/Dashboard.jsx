import { useNavigate } from "react-router-dom";

/* Trending */
import t1 from "../assets/movies/trending1.jpg";
import t2 from "../assets/movies/trending2.jpg";
import t3 from "../assets/movies/trending3.jpg";
import t4 from "../assets/movies/trending4.jpg";
import t5 from "../assets/movies/trending5.jpg";
import t6 from "../assets/movies/trending6.jpg";
import t7 from "../assets/movies/trending7.jpg";
import t8 from "../assets/movies/trending8.jpg";

/* Comedy */
import c1 from "../assets/movies/comedy1.jpg";
import c2 from "../assets/movies/comedy2.jpg";
import c3 from "../assets/movies/comedy3.jpg";
import c4 from "../assets/movies/comedy4.jpg";
import c5 from "../assets/movies/comedy5.jpg";
import c6 from "../assets/movies/comedy6.jpg";
import c7 from "../assets/movies/comedy7.jpg";
import c8 from "../assets/movies/comedy8.jpg";

/* Sci-Fi */
import s1 from "../assets/movies/scific1.jpg";
import s2 from "../assets/movies/scific2.jpg";
import s3 from "../assets/movies/scific3.jpg";
import s4 from "../assets/movies/scific4.jpg";
import s5 from "../assets/movies/scific5.jpg";
import s6 from "../assets/movies/scific6.jpg";
import s7 from "../assets/movies/scific7.jpg";
import s8 from "../assets/movies/scific8.jpg";

/* Documentary */
import d1 from "../assets/movies/doc1.jpg";
import d2 from "../assets/movies/doc2.jpg";
import d3 from "../assets/movies/doc3.jpg";
import d4 from "../assets/movies/doc4.jpg";
import d5 from "../assets/movies/doc5.jpg";
import d6 from "../assets/movies/doc6.jpg";
import d7 from "../assets/movies/doc4.jpg";
import d8 from "../assets/movies/doc4.jpg";

/* Action */
import a1 from "../assets/movies/action1.jpg";
import a2 from "../assets/movies/action2.jpg";
import a3 from "../assets/movies/action3.jpg";
import a4 from "../assets/movies/action4.jpg";
import a5 from "../assets/movies/action5.jpg";
import a6 from "../assets/movies/action6.jpg";
import a7 from "../assets/movies/action7.jpg";
import a8 from "../assets/movies/action8.jpg";

/* Animation */
import an1 from "../assets/movies/animation1.jpg";
import an2 from "../assets/movies/animation2.jpg";
import an3 from "../assets/movies/animation3.jpg";
import an4 from "../assets/movies/animation4.jpg";
import an5 from "../assets/movies/animation5.jpg";
import an6 from "../assets/movies/animation6.jpg";
import an7 from "../assets/movies/animation7.jpg";
import an8 from "../assets/movies/animation8.jpg";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  const sections = [
    { title: "Trending Now", movies: [t1, t2, t3, t4,t5,t6,t7,t8] },
    { title: "Comedy", movies: [c1, c2, c3, c4,c5,c6,c7,c8] },
    { title: "Sci-Fi", movies: [s1, s2, s3, s4,s5,s6,s7,s8] },
    { title: "Documentaries", movies: [d1, d2, d3, d4,d5,d6,d7,d8] },
    { title: "Action", movies: [a1, a2, a3, a4,a5,a6,a7,a8] },
    { title: "Animation", movies: [an1, an2, an3, an4,an5,an6,an7,an8] }
  ];

  return (
    <div style={styles.page}>
      
      <div style={styles.header}>
        <h1 style={styles.logo}>NETFLIX</h1>

        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      </div>

      {sections.map((section, index) => (
        <div key={index} style={styles.section}>
          <h2>{section.title}</h2>

          <div style={styles.row}>
            {section.movies.map((movie, i) => (
              <img
                key={i}
                src={movie}
                alt="movie"
                style={styles.poster}

                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "scale(1.1)";
                }}

                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />
            ))}
          </div>
        </div>
      ))}

    </div>
  );
}

const styles = {

  page: {
    backgroundColor: "black",
    minHeight: "100vh",
    padding: "20px",
    color: "white"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logo: {
    color: "#E50914",
    fontSize: "32px"
  },

  logout: {
    padding: "8px 15px",
    backgroundColor: "#E50914",
    border: "none",
    color: "white",
    cursor: "pointer",
    borderRadius: "4px"
  },

  section: {
    marginTop: "30px"
  },

  row: {
    display: "flex",
    gap: "15px",
    marginTop: "10px"
  },

  poster: {
    width: "180px",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "transform 0.3s ease"
  }
};