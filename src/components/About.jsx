import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create("#about h2", {
      type: "words",
    });

    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top center",
      },
    });

    scrollTimeline
      .from(titleSplit.words, {
        opacity: 0,
        duration: 1,
        yPercent: 100,
        ease: "expo.out",
        stagger: 0.02,
      })
      .from(
        ".top-grid div, .bottom-grid div",
        {
          opacity: 0,
          duration: 1,
          ease: "power1.inOut",
          stagger: 0.04,
        },
        "-=0.5"
      );
  });

  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          <div className="md:col-span-8">
            <p className="badge text-lg">Tentang Kami</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl">
              Untuk
              <span
                style={{
                  color: "#FFD51F",
                  WebkitTextStroke: "1px #ffffff",
                  textStroke: "1px #ffffff",
                }}
              >
                {" "}
                IKM UI
              </span>
              ,
              <span
                style={{
                  color: "#FFD51F",
                  WebkitTextStroke: "1px #ffffff",
                  textStroke: "1px #ffffff",
                }}
              >
                {" "}
                UI
              </span>
              , dan
              <span
                style={{
                  color: "#FFD51F",
                  WebkitTextStroke: "1px #ffffff",
                  textStroke: "1px #ffffff",
                }}
              >
                {" "}
                Indonesia
              </span>
            </h2>
          </div>

          <div className="sub-content">
            <p className="text-lg md:text-xl">
              BEM UI yang Kontekstual, Proaktif, dan Sinergis dalam mengupayakan
              keberpihakan kepada kesejahteraan mahasiswa melalui proses yang
              Inklusif, Akuntabel, serta Inventif demi{" "}
              <span
                className="text-lg font-extrabold"
                style={{
                  color: "#FFD51F",
                  WebkitTextStroke: "1px #ffffff",
                  textStroke: "1px #ffffff",
                }}
              >
                #MewarnaiAngan
              </span>{" "}
              IKM UI, UI, dan Indonesia.
            </p>
          </div>
        </div>
      </div>

      <div className="top-grid">
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/img1.JPEG" alt="grid-img-1" />
        </div>

        <div className="md:col-span-6">
          <div className="noisy" />
          <img src="/images/img2.JPG" alt="grid-img-2" />
        </div>

        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/img5.JPEG" alt="grid-img-5" />
        </div>
      </div>

      <div className="bottom-grid">
        <div className="md:col-span-8">
          <div className="noisy" />
          <img src="/images/img3.jpg" alt="grid-img-3" />
        </div>

        <div className="md:col-span-4">
          <div className="noisy" />
          <img src="/images/img4.JPEG" alt="grid-img-4" />
        </div>
      </div>
    </div>
  );
};
export default About;
