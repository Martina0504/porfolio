"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadAll } from "@tsparticles/all";

export const CoverParticles = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadAll(engine);
    }).then(() => setInit(true));
  }, []);

  if (!init) return null;

  return (
    <div className="absolute inset-0 z-0"> {/* Cambiado a posición absoluta y z-index bajo */}
      <Particles
        id="nyancat2"
        options={{
          autoPlay: true,
          background: {
            color: { value: "#043564" },
            image:
              "url('https://vincentgarreau.com/particles.js/assets/img/kbLd9vb_new.gif')",
            position: "50%",
            repeat: "no-repeat",
            size: "60%",
            opacity: 1,
          },
          fullScreen: { enable: false, zIndex: 0 }, // IMPORTANTE: Desactivamos fullScreen
          detectRetina: true,
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: { enable: true, mode: "repulse" },
              onHover: { enable: false, mode: [] },
              resize: { enable: true, delay: 0.5 },
            },
            modes: {
              repulse: {
                distance: 100,
                duration: 0.4,
                factor: 100,
                speed: 1,
                maxSpeed: 50,
                easing: "ease-out-quad",
              },
              push: { quantity: 4 },
            },
          },
          particles: {
            number: { value: 80 },
            color: { value: "#ffffff" },
            shape: { type: "star", options: { star: { sides: 5 } } },
            size: { value: { min: 1, max: 4 } },
            opacity: { value: 0.5 },
            move: {
              direction: "left",
              enable: true,
              speed: 6,
              outModes: { default: "out" },
              straight: true,
            },
            links: { enable: false },
          },
          pauseOnBlur: true,
          pauseOnOutsideViewport: true,
          zLayers: 100,
          name: "Nyan Cat 2",
        }}
      />
    </div>
  );
};