"use client";

import { allCocktails } from "../../constants/index.js";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const bidangUnits = {
  KKI: [
    "Biro Desain Komunikasi Visual (DKV)",
    "Biro Hubungan Masyarakat (Humas)",
    "Biro Multimedia",
  ],
  Internal: [
    "Biro Kesekretariatan",
    "Biro Penelitian dan Pengembangan",
    "Biro Pengembangan Sumber Daya Manusia",
  ],
  "Bidang Internal": [
    "Biro Kesekretariatan",
    "Biro Penelitian dan Pengembangan",
    "Biro Pengembangan Sumber Daya Manusia",
  ],
  Keuangan: ["Biro Keuangan"],
  "Minat & Bakat": [
    "Departemen Seni Budaya",
    "Departemen Olahraga",
    "Departemen Pendidikan dan Keilmuan",
  ],
  "Sosial Politik": [
    "Departemen Kajian Strategis",
    "Departemen Aksi dan Propaganda",
  ],
};

const Menu = () => {
  const contentRef = useRef();
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(() => {
    gsap.fromTo("#title", { opacity: 0 }, { opacity: 1, duration: 1 });
    gsap.fromTo(
      ".cocktail img",
      { opacity: 0, xPercent: -100 },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      ".details h2",
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 100,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      ".details p",
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 100,
        ease: "power1.inOut",
      }
    );
  }, [currentIndex]);

  const totalCocktails = allCocktails.length;

  const goToSlide = (index) => {
    const newIndex = (index + totalCocktails) % totalCocktails;

    setCurrentIndex(newIndex);
  };

  const getCocktailAt = (indexOffset) => {
    return allCocktails[
      (currentIndex + indexOffset + totalCocktails) % totalCocktails
    ];
  };

  const currentCocktail = getCocktailAt(0);
  const prevCocktail = getCocktailAt(-1);
  const nextCocktail = getCocktailAt(1);
  const currentUnits = bidangUnits[currentCocktail.name] || [];

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img
        src="/images/slider-left-leaf.png"
        alt="left-leaf"
        id="m-left-leaf"
      />
      <img
        src="/images/slider-right-leaf.png"
        alt="right-leaf"
        id="m-right-leaf"
      />

      <h2 id="menu-heading" className="sr-only">
        Cocktail Menu
      </h2>

      <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
        {allCocktails.map((cocktail, index) => {
          const isActive = index === currentIndex;

          return (
            <button
              key={cocktail.id}
              className={`
					${isActive ? "text-white border-white" : "text-white/50 border-white/50"}
				 `}
              onClick={() => goToSlide(index)}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      <div className="content">
        <div className="arrows">
          <button
            className="text-left flex items-center gap-2"
            onClick={() => goToSlide(currentIndex - 1)}
          >
            <img
              src="/images/right-arrow.png"
              alt="right-arrow"
              aria-hidden="true"
              className="pointer-events-none"
            />
            <span>{prevCocktail.name}</span>
          </button>

          <button
            className="text-left flex items-center gap-2"
            onClick={() => goToSlide(currentIndex + 1)}
          >
            <span>{nextCocktail.name}</span>
            <img
              src="/images/left-arrow.png"
              alt="left-arrow"
              aria-hidden="true"
              className="pointer-events-none"
            />
          </button>
        </div>

        <div className="cocktail">
          <img src={currentCocktail.image} className="object-contain" />
        </div>

        <div className="recipe">
          <div ref={contentRef} className="info">
            <p>Bidang:</p>
            <div id="title" className="space-y-1">
              {currentUnits.length > 0 ? (
                currentUnits.map((unit) => (
                  <span key={unit} className="block">
                    {unit}
                  </span>
                ))
              ) : (
                <span className="block">{currentCocktail.name}</span>
              )}
            </div>
          </div>

          <div className="details">
            <h2>{currentCocktail.title}</h2>
            <p>{currentCocktail.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Menu;
