import 'boxicons/css/boxicons.min.css';
import 'aos/dist/aos.css';
import AOS from 'aos';
import { useEffect } from 'react';

const Header = () => {
  useEffect(() => {
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
  }, []);

  const ToggleMobileMenu = () => {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
  };

  // Close mobile menu after clicking any link
  const handleMobileLinkClick = () => {
    const mobileMenu = document.getElementById('mobileMenu');
    if (!mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
    }
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:flex justify-between items-center py-4 px-4 lg:px-20">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-light m-0" data-aos="fade-down" data-aos-delay="100">
          {"</>"}
        </h1>
        <nav className="flex items-center gap-12">
          {navItems.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
              data-aos="fade-down"
              data-aos-delay={200 + index * 150}
            >
              {item.name}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:block bg-[white] text-black py-3 px-8 rounded-full font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50"
          data-aos="fade-down"
          data-aos-delay={200 + navItems.length * 150}
        >
          Get in Touch
        </a>
      </header>

      {/* Mobile Header */}
      <header className="flex md:hidden justify-between items-center py-4 px-6">
        <h1 className="text-3xl font-light m-0" data-aos="fade-down">
          Shashank
        </h1>
        <button onClick={ToggleMobileMenu} className="text-3xl p-2 z-50">
          <i className="bx bx-menu"></i>
        </button>

        {/* Mobile Menu */}
        <div
          id="mobileMenu"
          className="hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md"
        >
          <nav className="flex flex-col gap-6 items-center">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="text-base tracking-wider transition-colors hover:text-gray-300 z-50"
                data-aos="fade-down"
                data-aos-delay={100 + index * 150}
                onClick={handleMobileLinkClick} // Close menu after click
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
