"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Instagram, MapPin, ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export default function PortfolioContent({ projects }) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", zIndex: -1 }}>
           <div style={{ position: "absolute", top: "10%", left: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)" }} />
           <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(147,197,253,0.2) 0%, transparent 70%)", borderRadius: "50%", filter: "blur(40px)" }} />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2rem", width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeInUp}
            style={{ flex: "1 1 500px" }}
          >
            <h1 style={{ fontSize: "5rem", lineHeight: 1.1, marginBottom: "1rem" }}>
              Hi, my name is <br/> 
              <span style={{ color: "var(--accent-color)" }}>Harsh Wadkute</span>
            </h1>
            <p style={{ fontSize: "1.2rem", color: "#cbd5e1", marginBottom: "2rem", maxWidth: "600px" }}>
              I'm a student at MITAOE. I am a first-year college student currently pursuing my B.Tech degree in Electronics and Telecommunication. I love programming and electronics!
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <a href="#projects" className="btn">View Projects</a>
              <a href="#contact" className="btn" style={{ background: "transparent", border: "1px solid var(--glass-border)" }}>Contact Me</a>
            </div>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             style={{ flex: "1 1 400px", display: "flex", justifyContent: "center" }}
          >
             <div className="glass" style={{ padding: "1rem", borderRadius: "50%", overflow: "hidden", width: "350px", height: "350px", position: "relative" }}>
                 <Image src="/harsh_passport_photo-removebg-preview.png" alt="Harsh Wadkute" fill style={{ objectFit: "cover", borderRadius: "50%" }} />
             </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2>About Me</h2>
          <div className="glass" style={{ padding: "3rem" }}>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#e2e8f0" }}>
              Welcome to my portfolio! I am excited to learn and grow during my college journey and am eager to gain new skills and knowledge that will help me in my future career. This is a comprehensive collection which highlights my achievements and provides an overview of my academic background and interests.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section id="education">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2>Education</h2>
          <div className="grid-container">
            {[
              { title: "SSC", img: "/scottish.png", inst: "Scottish Academy", score: "84.5%", batch: "2021" },
              { title: "HSC (12th)", img: "/bharat.png", inst: "Bharat Bharti", score: "MHTCET: 90.5", batch: "2023" },
              { title: "B.Tech (EnTC)", img: "/mit.png", inst: "MITAOE", score: "Pursuing", batch: "2024 - Present" }
            ].map((edu, idx) => (
              <motion.div key={idx} className="card glass" whileHover={{ y: -10 }}>
                <div style={{ height: "150px", position: "relative", marginBottom: "1rem", background: "white", borderRadius: "8px", padding: "1rem" }}>
                  <Image src={edu.img} alt={edu.title} fill style={{ objectFit: "contain", padding: "1rem" }} />
                </div>
                <h3>{edu.title}</h3>
                <p style={{ color: "#94a3b8", marginBottom: "0.5rem" }}>{edu.inst}</p>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", fontSize: "0.9rem" }}>
                  <span style={{ color: "var(--accent-color)" }}>{edu.score}</span>
                  <span>Batch: {edu.batch}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2>Skills</h2>
          <div className="glass" style={{ padding: "2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", padding: "1rem", borderBottom: "1px solid var(--glass-border)", fontWeight: "bold", color: "var(--accent-color)" }}>
              <span>Skill</span>
              <span>Experience Level</span>
            </div>
            {[
              { name: "C Programming", level: "Beginner Level" },
              { name: "Python", level: "Beginner Level" },
              { name: "FrontEnd Web Development", level: "Beginner Level" }
            ].map((skill, idx) => (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", padding: "1.5rem 1rem", borderBottom: idx !== 2 ? "1px solid rgba(255,255,255,0.05)" : "none", transition: "background 0.3s" }} className="skill-row">
                <span>{skill.name}</span>
                <span style={{ color: "#94a3b8" }}>{skill.level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2>Projects</h2>
          {projects.length === 0 ? (
            <div style={{ textAlign: "center", color: "#94a3b8", padding: "3rem" }}>
              <p>No projects added yet. Add some to MongoDB!</p>
            </div>
          ) : (
            <div className="grid-container">
              {projects.map((project) => (
                <motion.div key={project._id} className="card glass" whileHover={{ y: -10 }}>
                  {project.imageUrl && (
                    <div style={{ height: "200px", position: "relative", marginBottom: "1rem", borderRadius: "8px", overflow: "hidden" }}>
                      <Image src={project.imageUrl} alt={project.title} fill style={{ objectFit: "cover" }} />
                    </div>
                  )}
                  <h3>{project.title}</h3>
                  <p style={{ color: "#cbd5e1", marginBottom: "1rem", fontSize: "0.95rem" }}>{project.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    {project.technologies?.map(tech => (
                      <span key={tech} style={{ fontSize: "0.8rem", padding: "0.2rem 0.6rem", background: "rgba(59,130,246,0.2)", color: "#60a5fa", borderRadius: "12px" }}>{tech}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.9rem" }}><Github size={16} /> Code</a>
                    )}
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.9rem", color: "var(--accent-color)" }}><ExternalLink size={16} /> Live</a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ minHeight: "80vh" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2>Get In Touch</h2>
          <div className="grid-container" style={{ maxWidth: "900px" }}>
            <div className="card glass" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", textAlign: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(59,130,246,0.2)", display: "flex", justifyContent: "center", alignItems: "center", color: "#60a5fa" }}><Mail size={24} /></div>
              <h3>Email</h3>
              <p style={{ color: "#94a3b8" }}>hvw.769@gmail.com</p>
            </div>
            <div className="card glass" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", textAlign: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(59,130,246,0.2)", display: "flex", justifyContent: "center", alignItems: "center", color: "#60a5fa" }}><Phone size={24} /></div>
              <h3>Phone</h3>
              <p style={{ color: "#94a3b8" }}>9230531039</p>
            </div>
            <div className="card glass" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", textAlign: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(59,130,246,0.2)", display: "flex", justifyContent: "center", alignItems: "center", color: "#60a5fa" }}><Instagram size={24} /></div>
              <h3>Instagram</h3>
              <p style={{ color: "#94a3b8" }}><a href="https://instagram.com/harsh_wadkute" target="_blank" rel="noopener noreferrer">@harsh_wadkute</a></p>
            </div>
            <div className="card glass" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", textAlign: "center" }}>
              <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "rgba(59,130,246,0.2)", display: "flex", justifyContent: "center", alignItems: "center", color: "#60a5fa" }}><MapPin size={24} /></div>
              <h3>Address</h3>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Hindavi Colony, Vighneshwar Nagar, Near MITAOE, Alandi-412105</p>
            </div>
          </div>
        </motion.div>
      </section>

      <footer style={{ padding: "2rem", textAlign: "center", borderTop: "1px solid var(--glass-border)", color: "#64748b" }}>
        <p>&copy; {new Date().getFullYear()} Harsh Wadkute. All rights reserved.</p>
      </footer>
    </>
  );
}
