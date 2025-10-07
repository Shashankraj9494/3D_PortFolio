import 'boxicons/css/boxicons.min.css';
import 'aos/dist/aos.css';
import AOS from 'aos';
import { useEffect } from 'react';
import Spline from '@splinetool/react-spline';

const Portfolio = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: 'ease-in-out', once: true });
    AOS.refresh();
  }, []);

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'ReactJS', 'NodeJS', 'ExpressJS', 
    'MongoDB', 'MySQL', 'Python', 'DSA', 'Tailwind CSS', 'Git', 'REST APIs'
  ];

  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black text-white">

      {/* Hero Section */}
      <main className="relative flex flex-col lg:flex-row items-center justify-between min-h-[90vh] lg:mt-16 px-6 lg:px-20 overflow-hidden">
        
        {/* Left Side: Hero Content */}
        <div className="relative z-30 max-w-lg mt-[8%] md:mt-[5%] lg:mt-0" data-aos="fade-right">
          <div className="w-56 sm:w-64 h-10 bg-gradient-to-r from-[#656565] to-[#699b63] shadow-[0_0_15px_rgba(255,255,255,0.3)] rounded-full flex items-center justify-center gap-2 text-white text-base font-medium mb-5" data-aos="zoom-in">
            <i className="bx bx-user"></i> About Me
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide my-6">
            Chandracharrya Shashank Raju
          </h1>

          <p className="text-sm sm:text-base tracking-wide text-gray-300 max-w-[28rem] leading-relaxed mb-6">
            A Full Stack Developer passionate about building modern, interactive web applications with seamless user experiences. Skilled in ReactJS, NodeJS, MongoDB, ExpressJS, and Python.
          </p>

          <div className="flex gap-3 mt-6">
            <a 
              href="#projects" 
              className="border border-[#2a2a2a] py-2 sm:py-2.5 px-4 sm:px-5 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 hover:bg-white text-white hover:text-black shadow-md" 
              data-aos="zoom-in"       // 🔥 pop-up effect
              data-aos-duration="800"  // smooth duration
              data-aos-once="true"     // run once immediately
            >
              View Projects <i className="bx bx-right-arrow-alt"></i>
            </a>
          
            <a 
              href="#contact" 
              className="border border-[#2a2a2a] py-2 sm:py-2.5 px-4 sm:px-5 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 bg-white hover:bg-black text-black hover:text-white shadow-md" 
              data-aos="zoom-in"       
              data-aos-duration="800"
              data-aos-delay="200"     
              data-aos-once="true"
            >
              Contact Me <i className="bx bx-mail-send"></i>
            </a>
          </div>

        </div>

        {/* Right Side: 3D Spline Robot */}
        <div className="flex-1 mt-10 lg:mt-0 lg:h-[80vh] relative z-10" data-aos="fade-left">
          <Spline
            className="w-full h-full"
            scene="https://prod.spline.design/JKyjKUXDoxsiIq5d/scene.splinecode"
          />
        </div>
      </main>

      {/* About Section */}
      <section id="about" className="py-32 px-6 lg:px-20" data-aos="fade-up">
        <h2 className="text-4xl sm:text-5xl font-bold mb-8">About Me</h2>
        <p className="max-w-3xl text-gray-300 leading-relaxed mb-4">
          I am a dedicated Full Stack Developer with a strong foundation in computer science and software engineering. I build dynamic, responsive, and scalable applications using modern technologies.
        </p>
        <p className="max-w-3xl text-gray-300 leading-relaxed mb-4">
          My expertise spans front-end development with ReactJS, responsive design with Tailwind CSS, back-end development with NodeJS and ExpressJS, and database management with MongoDB and MySQL. I also practice Data Structures and Algorithms regularly to improve problem-solving skills.
        </p>
        <p className="max-w-3xl text-gray-300 leading-relaxed">
          When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and sharing knowledge with the developer community. My goal is to build products that not only work efficiently but also provide a great user experience.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 lg:px-20" data-aos="fade-up">
        <h2 className="text-4xl sm:text-5xl font-bold mb-8">Skills</h2>
        <div className="flex flex-wrap gap-4">
          {skills.map((skill, i) => (
            <span 
              key={skill} 
              className="bg-gray-800 px-5 py-3 rounded-full text-sm sm:text-base shadow-md hover:scale-105 transition-transform duration-300" 
              data-aos="zoom-in" 
              data-aos-delay={i*100}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 lg:px-20">
        <h2 className="text-4xl sm:text-5xl font-bold mb-8" data-aos="fade-up">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((i) => (
            <div 
              key={i} 
              className="bg-gray-800 p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300" 
              data-aos="fade-up" 
              data-aos-delay={i*100}
            >
              <h3 className="text-2xl font-semibold mb-4">Project {i}</h3>
              <p className="text-gray-300 mb-4">
                Brief description of project {i}. Includes key features, technologies used, and challenges solved.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">React</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">NodeJS</span>
                <span className="bg-gray-700 px-3 py-1 rounded-full text-sm">MongoDB</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 lg:px-20" data-aos="fade-up">
        <h2 className="text-4xl sm:text-5xl font-bold mb-8">Contact Me</h2>
        <p className="text-gray-300 mb-8">
          I’m always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Let’s connect!
        </p>
        
        <form className="max-w-2xl space-y-6">
          <input 
            type="text" 
            placeholder="Enter your name" 
            className="w-full bg-gray-800 px-5 py-3 rounded-lg outline-none text-white shadow-md" 
            data-aos="fade-up" data-aos-delay="100"
          />
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-gray-800 px-5 py-3 rounded-lg outline-none text-white shadow-md" 
            data-aos="fade-up" data-aos-delay="200"
          />
          <textarea 
            rows="5" 
            placeholder="Enter your message" 
            className="w-full bg-gray-800 px-5 py-3 rounded-lg outline-none text-white shadow-md resize-none" 
            data-aos="fade-up" data-aos-delay="300"
          />
          <div className="flex gap-4">
            <button 
              type="submit" 
              className="bg-gradient-to-r from-[#699b63] to-[#656565] px-8 py-4 rounded-full text-white font-semibold hover:from-green-600 hover:to-green-500 shadow-lg transition-all duration-300" 
              data-aos="zoom-in" data-aos-delay="400"
            >
              Send Message
            </button>
            {/* Email Redirect Button */}
            <a 
              href="mailto:shashankraj@gmail.com" 
              className="bg-white text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-gray-200 transition-all duration-300 flex items-center gap-2" 
              data-aos="zoom-in" data-aos-delay="500"
            >
              <i className="bx bx-envelope"></i> Email App
            </a>
          </div>
        </form>
      </section>

    </div>
  );
};

export default Portfolio;
