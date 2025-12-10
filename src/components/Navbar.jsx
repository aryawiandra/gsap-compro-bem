import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

import { navLinks } from "../../constants/index.js";

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTween.fromTo(
      "nav",
      { backgroundColor: "transparent", backdropFilter: "blur(0px)" },
      {
        background:
          "linear-gradient(90deg, rgba(255, 213, 31, 0.94) 0%, rgba(197, 184, 117, 0.9) 50%, rgba(255, 213, 31, 0.92) 100%)",
        backdropFilter: "blur(16px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });

  return (
    <nav>
      <div>
        <Link to="/" className="flex items-center gap-2">
          <img src="/images/NavBEM.png" alt="logo" />
        </Link>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link to={link.id}>{link.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;
