import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, Shield, Zap } from "lucide-react";
import appsData from "../data/apps";
import AppCard from "../components/AppCard";
import Button from "../components/Button";
import first_img from "../assets/Samethalu-S1.png";
import FloatingLines from "@/components/FloatingLines";

const Home = () => {
  const featuredApp = appsData[0];
  const otherApps = appsData.slice(1);

  return (
    <div style={{ paddingTop: "70px" }}>
      {/* <div style={{ width: "1080px", height: "1080px", position: "relative" }}>
        <FloatingLines
          linesGradient={["#E945F5", "#2F4BC0", "#E945F5"]}
          animationSpeed={1}
          interactive
          bendRadius={5}
          bendStrength={-0.5}
          mouseDamping={0.05}
          parallax
          parallaxStrength={0.2}
        />
      </div> */}
      <section
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 🔥 Background Floating Lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <FloatingLines
            linesGradient={["#E945F5", "#2F4BC0", "#E945F5"]}
            animationSpeed={1}
            interactive
            bendRadius={5}
            bendStrength={-0.5}
            mouseDamping={0.05}
            parallax
            parallaxStrength={0.2}
          />
        </div>

        {/* 🔥 Hero Content */}
        <div
          className="container"
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Hero Section */}
          {/* <section
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          background:
            "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}> */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              marginBottom: "1.5rem",
              fontWeight: 800,
              color:"var(--secondary)"
            }}
          >
            Simple Apps. <br />
            <span
              style={{
                color: "var(--primary)",
                WebkitTextStroke: "1.5px var(--secondary)",
              }}
            >
              One Purpose.
            </span>{" "}
            Perfectly Built.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="section-subtitle"
            style={{ fontSize: "1.25rem" }}
          >
            We build focused applications that solve real problems without
            unnecessary complexity. Experience technology that stays out of your
            way.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-buttons"
            style={{ display: "flex", gap: "20px", justifyContent: "center" }}
          >
            <Link to="/apps">
              <Button>Explore Our Apps</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">Learn Our Philosophy</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section
        className="glass"
        style={{ margin: "40px 0", borderLeft: "none", borderRight: "none" }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "40px",
            }}
            className="responsive-grid-2"
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  background: "var(--glass-bg)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  color: "var(--primary)",
                }}
              >
                <Zap size={30} />
              </div>
              <h3 style={{ marginBottom: "10px" }}>Focused</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Each app does one thing exceptionally well instead of many
                things poorly.
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  background: "var(--glass-bg)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  color: "var(--accent)",
                }}
              >
                <Smartphone size={30} />
              </div>
              <h3 style={{ marginBottom: "10px" }}>Lightweight</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Fast, efficient, and optimized for performance on any device.
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  background: "var(--glass-bg)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  color: "var(--primary)",
                }}
              >
                <Shield size={30} />
              </div>
              <h3 style={{ marginBottom: "10px" }}>Privacy Friendly</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                We don't track you. Your data belongs to you, and we keep it
                that way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured App Section */}
      <section>
        <div className="container">
          <h2 className="section-title">Featured Release</h2>
          <p className="section-subtitle">
            Our latest innovation in simplifying your daily life.
          </p>

          <div
            className="glass responsive-grid-1"
            style={{
              borderRadius: "var(--radius-lg)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              overflow: "hidden",
              marginTop: "40px",
            }}
          >
            <div
              style={{
                padding: "60px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  color: "var(--primary)",
                  fontWeight: 700,
                  marginBottom: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  fontSize: "0.8rem",
                }}
              >
                New Release
              </span>
              <h2 style={{ fontSize: "3rem", marginBottom: "20px" }}>
                {featuredApp.name}
              </h2>
              <p
                style={{
                  fontSize: "1.2rem",
                  color: "var(--text-muted)",
                  marginBottom: "30px",
                }}
              >
                {featuredApp.description}
              </p>
              <Link to={`/app/${featuredApp.id}`}>
                <Button icon={ArrowRight}>Learn More</Button>
              </Link>
            </div>
            <div
              style={{
                background: "linear-gradient(135deg, #1a1a1a, #0a0a0a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px",
              }}
            >
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                src={featuredApp.screenshots[0]}
                // src={first_img}
                alt={featuredApp.name}
                style={{
                  width: "80%",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 30px 60px -12px rgba(0,0,0,0.5)",
                  transform: "rotate(-5deg)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* More Apps */}
      <section style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "40px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "2.5rem" }}>Our Focused Apps</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Purpose-built tools for modern needs.
              </p>
            </div>
            <Link
              to="/apps"
              style={{
                color: "var(--primary)",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "30px",
            }}
            className="responsive-grid-3"
          >
            {otherApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center" }}>
        <div className="container">
          <div
            className="glass"
            style={{
              padding: "80px 40px",
              borderRadius: "var(--radius-lg)",
              background: "linear-gradient(to right, #6366f120, transparent)",
            }}
          >
            <h2 style={{ fontSize: "3rem", marginBottom: "20px" }}>
              Ready to simplify your life?
            </h2>
            <p className="section-subtitle">
              Join thousands of users who prefer clarity over complexity.
            </p>
            <Link to="/apps">
              <Button size="lg">Explore the App Store</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
