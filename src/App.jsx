import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Fungsionaris from "./pages/Fungsionaris.jsx";
import Artikel from "./pages/Artikel.jsx";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fungsionaris" element={<Fungsionaris />} />
        <Route path="/artikel" element={<Artikel />} />
      </Routes>
    </main>
  );
};

export default App;
