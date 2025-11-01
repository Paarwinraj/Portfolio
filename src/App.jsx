import React from "react";
import avatar from "./assets/me.png";

function App({ user }) {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <nav className="p-5 flex justify-between items-center bg-gray-800 shadow-md sticky top-0">
        <h1 className="text-2xl text-white font-bold hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">
          Paarwin Raj
        </h1>
        <ul className="flex gap-6">
          <li><a href="#about" className="text-xl text-white font-mono hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">About</a></li>
          <li><a href="#skills" className="text-xl text-white font-mono hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">Skills</a></li>
          <li><a href="#experience" className="text-xl text-white font-mono hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">Experience</a></li>
          <li><a href="#projects" className="text-xl text-white font-mono hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">Projects</a></li>
          <li><a href="#contact" className="text-xl text-white font-mono hover:scale-110 cursor-pointer hover:text-green-400 transition duration-300">Contact</a></li>
        </ul>
      </nav>
      <section className="flex flex-col justify-center items-center text-center h-[90vh] px-5">
        <img
          src={avatar}
          alt="Avatar"
          className="w-40 h-40 rounded-full object-cover border-4 border-green-400 shadow-xl
                     transition-transform duration-500 hover:scale-125 hover:-translate-y-3 hover:shadow-green-500"
        />
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Hi 👋, I'm <span className="text-green-400">Paarwin Raj</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl font-mono">
          I am a Full-Stack Developer | React • Firebase • Node.js
        </p>
        <a
          href="#contact"
          className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold"
        >
          Contact Me
        </a>
      </section>
      <section id="about" className="px-8 py-16">
        <h3 className="text-3xl font-bold w-fit pb-2">About Me</h3>
        <p className="text-gray-300 mt-4 max-w-3xl leading-relaxed font-mono text-2xl">
          I’m a Full-Stack Developer dedicated to learning, building, and growing in the world of web development.
          I build modern web apps using React, Firebase, and Node.js.
        </p>
      </section> <section id="skills" className="px-8 py-16 bg-gray-800">
        <h3 className="text-3xl font-bold w-fit pb-2">Skills</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React JS", "Git & GitHub", "Firebase", "Node.JS"].map(skill => (
            <div key={skill} className="bg-gray-700 p-6 rounded-xl text-center hover:bg-green-500 hover:text-black font-mono cursor-pointer transition-all duration-300">
              {skill}
            </div>
          ))}
        </div>
      </section><section id="experience" className="px-8 py-16">
        <h3 className="text-3xl font-bold w-fit pb-2">Experience</h3>
        <div className="mt-6 space-y-6 font-mono">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-[1.03] transition-all duration-300">
            <h4 className="text-xl font-bold text-green-400">NETSEA Tech Solution — Puducherry</h4>
            <p className="text-gray-300 mt-2">Internship — Artificial Intelligence with Web Development</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-[1.03] transition-all duration-300">
            <h4 className="text-xl font-bold text-green-400">NETSEA Tech Solution — Puducherry</h4>
            <p className="text-gray-300 mt-2">Internship — MySQL</p>
          </div>
        </div>
      </section>
      <section id="projects" className="px-8 py-16">
        <h3 className="text-3xl font-bold w-fit pb-2">Projects</h3> <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-300">
            <h4 className="text-xl font-bold">AI Product Feedback Analysis</h4>
            <p className="text-gray-300 font-mono mt-2">AI-powered review analysis built with React, Firebase, Node.js.</p>
            <a href="https://github.com/Paarwinraj/AI-Product-Analysis" className="text-green-400 font-mono mt-4 inline-block hover:underline">View Project →</a>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-[1.05] transition-all duration-300">
            <h4 className="text-xl font-bold">UI Review App</h4>
            <p className="text-gray-300 mt-2 font-mono">Full-stack with authentication, real-time updates & responsive design.</p>
            <a href="https://github.com/Paarwinraj/Ecommerce-website" className="text-green-400 font-mono mt-4 inline-block hover:underline">View Project →</a>
          </div>
        </div>
      </section>
      <section id="contact" className="px-8 py-16 bg-gray-800">
        <h3 className="text-4xl font-bold w-fit pb-2 text-white">Contact</h3>
        <p className="text-gray-300 font-mono mt-4 font-bold">Let’s connect and build something amazing!</p>
        <div className="mt-6 flex flex-col gap-4">
          <p className="font-mono">‣ 📧 Email: <span className="text-green-400">paarwinraj@gmail.com</span></p>
          <p className="font-mono">‣ 🔗 LinkedIn: <span className="text-green-400">linkedin.com/in/paarwinraj</span></p>
          <p className="font-mono">‣ 💼 GitHub: <span className="text-green-400">github.com/paarwinraj</span></p>
        </div>
      </section>
    </div>
  );
}

export default App;
