
function Hero({ openRegister }) {
  return (
    <section style={styles.hero}>

      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h1 style={styles.heading}>
          Find Your Dream Job Faster with RecruitPro
        </h1>

        <p style={styles.text}>
          Connect students and companies through smart recruitment
          and application tracking.
        </p>

        <div style={styles.buttons}>
          
          {/* ✅ OPEN REGISTER MODAL */}
          <button 
            style={styles.primaryBtn} 
            onClick={openRegister}
          >
            Get Started
          </button>

          {/* OPTIONAL (no routing now) */}
          <button style={styles.secondaryBtn}>
            Browse Jobs
          </button>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <img
          src="https://illustrations.popsy.co/gray/work-from-home.svg"
          alt="job portal"
          style={styles.image}
        />
      </div>

    </section>
  );
}

const styles = {
  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "60px 80px",
    minHeight: "90vh",
    fontFamily: "Arial"
  },

  left: {
    width: "50%"
  },

  heading: {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "20px"
  },

  text: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px"
  },

  buttons: {
    display: "flex",
    gap: "15px"
  },

  primaryBtn: {
    backgroundColor: "#6C63FF",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  secondaryBtn: {
    backgroundColor: "white",
    border: "2px solid #6C63FF",
    color: "#6C63FF",
    padding: "12px 24px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  right: {
    width: "45%"
  },

  image: {
    width: "100%"
  }
};

export default Hero;