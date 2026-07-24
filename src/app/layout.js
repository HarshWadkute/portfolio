import "./globals.css";

export const metadata = {
  title: "Harsh Wadkute | Portfolio",
  description: "Personal portfolio of Harsh Wadkute, student at MITAOE.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar glass">
          <div className="logo" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>HW</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  );
}
