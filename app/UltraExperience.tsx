"use client";

import {
  Disc3,
  ExternalLink,
  Camera,
  Music,
  Pause,
  Play,
  ShoppingBag,
  Ticket,
  Volume2,
  Video,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const assetPath = (path: string) => `${siteBasePath}${path}`;

const images = [
  {
    src: assetPath("/assets/six-sex-ultra.jpeg"),
    alt: "SIX SEX ULTRA album artwork with saturated red and neon green distortion",
  },
  {
    src: assetPath("/assets/six-sex-stage.webp"),
    alt: "SIX SEX photographed on a red stage in low light",
  },
  {
    src: assetPath("/assets/six-sex-editorial.webp"),
    alt: "Editorial portrait of SIX SEX on the floor",
  },
  {
    src: assetPath("/assets/six-sex-floor.webp"),
    alt: "Wide flash photograph of SIX SEX in a dark club space",
  },
  {
    src: assetPath("/assets/six-sex-red.jpeg"),
    alt: "SIX SEX in a red top under blue and magenta lighting",
  },
];

const tracks = [
  ["01", "Ultra Terrorific Fantasy", "1:38"],
  ["02", "Not ur mom", "2:44"],
  ["03", "BITCH UP", "2:30"],
  ["04", "LOVE ME HATE ME", "2:39"],
  ["05", "FUchi!", "2:01"],
  ["06", "TU AMIGO", "2:07"],
  ["07", "boyfree", "2:44"],
  ["08", "CALIENTE", "1:26"],
  ["09", "no fomo", "3:07"],
  ["10", "HUMO", "2:12"],
  ["11", "MY WET PUSSY", "1:26"],
  ["12", "i don't love u", "2:00"],
  ["13", "3", "2:06"],
  ["14", "PANTALOM", "1:49"],
  ["15", "BEAUTY privilege", "2:52"],
  ["16", "no more porn", "3:35"],
] as const;

const ultraAudioSrc = assetPath("/assets/ultra-terrorific-fantasy.mp3");

const tourDates = [
  {
    date: "JUL 31",
    city: "Chicago",
    venue: "Outset",
    country: "USA",
    href: "https://www.ticketmaster.com/official-lollapalooza-aftershow-six-sex-chicago-illinois-07-31-2026/event/040064B4E1C5F42D",
  },
  {
    date: "AUG 01",
    city: "Los Angeles",
    venue: "HARD Summer",
    country: "USA",
    href: "https://www.hardsummer.com",
  },
  {
    date: "AUG 07",
    city: "Paris",
    venue: "Virage",
    country: "France",
    href: "https://shotgun.live/fr/events/viragepresente-sixsex-linapary-rebequita-virage-paris-070826?utm_source=queer-paris",
  },
  {
    date: "AUG 09",
    city: "Berlin",
    venue: "Magma",
    country: "Germany",
    href: "https://www.ticketmaster.de/event/magma-2026-%7C-09082026-day-2-ticket-tickets/1445556733",
  },
  {
    date: "AUG 13",
    city: "Copenhagen",
    venue: "Syd for Solen",
    country: "Denmark",
    href: "https://billet.sydforsolen.dk/e5d1e29dca834ccd8bb30a7a7d08c327/indgangsbilletter",
  },
  {
    date: "AUG 14",
    city: "Vienna",
    venue: "FLUCC",
    country: "Austria",
    href: "https://www.oeticket.com/artist/six-sex",
  },
  {
    date: "AUG 21",
    city: "Asturias",
    venue: "Riverland",
    country: "Spain",
    href: "https://www.riverlandfest.es/asturias-2026",
  },
  {
    date: "AUG 27",
    city: "Zurich",
    venue: "Exil Club",
    country: "Switzerland",
    href: "https://www.seetickets.com/ch/event/six-sex/exil/3637938",
  },
  {
    date: "AUG 28",
    city: "Bern",
    venue: "Dachstock",
    country: "Switzerland",
    href: "https://www.dachstock.ch/events/28-08-2026-six-sex",
  },
  {
    date: "AUG 29",
    city: "Barcelona",
    venue: "Nitsa",
    country: "Spain",
    href: "https://link.dice.fm/Nafb387a8d66",
  },
  {
    date: "AUG 30",
    city: "London",
    venue: "Body Movements",
    country: "UK",
    href: "https://ra.co/events/2242541",
  },
  {
    date: "SEP 04",
    city: "Amsterdam",
    venue: "Melkweg",
    country: "Netherlands",
    href: "https://www.ticketmaster.nl/event/six-sex-presents-tickets/1398481655?utm_medium=affiliate&utm_source=252938-JamBase%2C%20Inc.&clickId=2hcXBpzstxyZWheWVv13uzvhUkuVZ6z2d1FdTA0&irgwc=1&afsrc=1&utm_campaign=252938&camefrom=CFC_BUYAT_252938&ircid=23888",
  },
  {
    date: "SEP 17",
    city: "Orlando",
    venue: "Celine",
    country: "USA",
    href: "https://www.eventbrite.com/e/six-sex-celine-orlando-tickets-1992926718463?aff=oddtdtcreator",
  },
  {
    date: "SEP 18",
    city: "Miami",
    venue: "Midline",
    country: "USA",
    href: "https://www.eventbrite.com/e/six-sex-midline-miami-tickets-1992927213945?aff=oddtdtcreator",
  },
  {
    date: "SEP 22",
    city: "Los Angeles",
    venue: "The Fonda Theatre",
    country: "USA",
    href: "https://www.axs.com/events/1511188/six-sex-tickets",
  },
  {
    date: "SEP 26",
    city: "San Francisco",
    venue: "Portola Music Festival",
    country: "USA",
    href: "https://www.portolamusicfestival.com",
  },
  {
    date: "SEP 28",
    city: "Brooklyn",
    venue: "Brooklyn Steel",
    country: "USA",
    href: "https://www.axs.com/events/1511139/six-sex-tickets?skin=brooklynsteel",
  },
  {
    date: "OCT 16",
    city: "Buenos Aires",
    venue: "Malvinas Argentinas",
    country: "Argentina",
    href: "https://www.enigmatickets.com/event/57e6a8b8-26b7-4871-a92f-70dc6b67827d",
  },
] as const;

const merch = [
  {
    name: "ULTRA BABY TEE",
    price: "$66",
    image: assetPath("/assets/six-sex-red.jpeg"),
    tag: "heat-reactive clubwear",
  },
  {
    name: "CRT POSTER PACK",
    price: "$24",
    image: assetPath("/assets/six-sex-ultra.jpeg"),
    tag: "folded flyer set",
  },
  {
    name: "STATIC ARM WARMERS",
    price: "$42",
    image: assetPath("/assets/six-sex-editorial.webp"),
    tag: "mesh / black / acid ink",
  },
] as const;

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/sixsex_bb",
    icon: Camera,
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/intl-es/artist/29rvPhemBdOLYdLr2xI8dr?si=QC651aRFQ72vHhHB34OjRw&nd=1&dlsi=b2e8c7b47c144ac1",
    icon: Music,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@SIXSEX_BB",
    icon: Video,
  },
] as const;

export function UltraExperience() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioStatus, setAudioStatus] = useState("LOADING SIGNAL");

  useEffect(() => {
    let cancelled = false;
    let cleanupMotion: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);

      if (cancelled) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = reduceMotion
        ? null
        : new Lenis({
            duration: 1.05,
            lerp: 0.075,
            smoothWheel: true,
            wheelMultiplier: 0.88,
          });

      const updateLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };

      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(updateLenis);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {
        gsap.from(".hero-title span", {
          yPercent: 120,
          rotate: () => gsap.utils.random(-10, 10),
          stagger: 0.045,
          duration: 1,
          ease: "power4.out",
        });

        gsap.from(".enter-button", {
          opacity: 0,
          filter: "blur(14px)",
          clipPath: "inset(0 48% 0 48%)",
          duration: 0.7,
          delay: 0.38,
          ease: "expo.out",
        });

        gsap.to(".parallax-slow", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((element, index) => {
          gsap.to(element, {
            x: index % 2 === 0 ? 18 : -16,
            y: index % 2 === 0 ? -22 : 24,
            rotate: index % 2 === 0 ? 1.6 : -1.8,
            duration: 2.4 + index * 0.34,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        gsap.utils.toArray<HTMLElement>(".motion-in").forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 48,
            filter: "blur(10px)",
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
            },
          });
        });
      });

      cleanupMotion = () => {
        context.revert();
        if (lenis) {
          gsap.ticker.remove(updateLenis);
          lenis.destroy();
        }
      };
    })();

    const move = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      mouseRef.current = { x: x * 2 - 1, y: -(y * 2 - 1) };
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", move);

    const glitchTimer = window.setInterval(() => {
      document.body.classList.add("is-glitching");
      window.setTimeout(() => document.body.classList.remove("is-glitching"), 140);
    }, 2800);

    return () => {
      cancelled = true;
      cleanupMotion?.();
      window.clearInterval(glitchTimer);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return;
    }

    let cancelled = false;
    let cleanupThree: (() => void) | undefined;

    void (async () => {
      const THREE = await import("three");

      if (cancelled) {
        return;
      }

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 4.8;

      const geometry = new THREE.PlaneGeometry(12, 8, 96, 64);
      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          uniform float uTime;
          uniform vec2 uMouse;
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec3 p = position;
            float wave = sin((p.x * 2.7) + uTime * 1.7) * 0.17;
            wave += cos((p.y * 3.6) - uTime * 1.1) * 0.12;
            float pull = distance(uv, (uMouse + 1.0) * 0.5);
            p.z += wave + (0.26 / max(pull * 8.0, 1.0));
            p.x += sin(p.y * 10.0 + uTime) * 0.015;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;

          void main() {
            float gridX = step(0.985, fract(vUv.x * 34.0 + sin(uTime) * 0.2));
            float gridY = step(0.985, fract(vUv.y * 22.0 - uTime * 0.08));
            float pulse = sin(uTime * 2.0 + vUv.x * 8.0) * 0.5 + 0.5;
            vec3 acid = vec3(0.224, 1.0, 0.078);
            vec3 magenta = vec3(1.0, 0.0, 0.55);
            vec3 red = vec3(1.0, 0.17, 0.17);
            vec3 color = mix(acid, magenta, vUv.x + pulse * 0.18);
            color = mix(color, red, gridY * 0.5);
            float alpha = (gridX + gridY) * 0.32 + smoothstep(0.9, 0.05, distance(vUv, vec2(0.5))) * 0.16;
            gl_FragColor = vec4(color, alpha);
          }
        `,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = -0.12;
      scene.add(mesh);

      const resize = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      let frame = 0;
      const animate = (time: number) => {
        material.uniforms.uTime.value = time * 0.001;
        material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
        mesh.rotation.z = Math.sin(time * 0.00016) * 0.04;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(animate);
      };

      resize();
      window.addEventListener("resize", resize);
      frame = window.requestAnimationFrame(animate);

      cleanupThree = () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      cancelled = true;
      cleanupThree?.();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = 0.78;

    const syncAudioState = () => {
      const playing = !audio.paused;
      setIsPlaying(playing);
      setAudioStatus(playing ? "LIVE AUDIO" : "PAUSED");
    };

    const startAudio = async () => {
      try {
        await audio.play();
        syncAudioState();
      } catch {
        setIsPlaying(false);
        setAudioStatus("TAP TO START");
      }
    };

    const unlockAudio = () => {
      if (audio.paused) {
        void startAudio();
      }
    };

    audio.addEventListener("play", syncAudioState);
    audio.addEventListener("pause", syncAudioState);
    audio.addEventListener("ended", syncAudioState);
    window.addEventListener("pointerdown", unlockAudio, { once: true });

    const startTimer = window.setTimeout(() => {
      void startAudio();
    }, 450);

    return () => {
      window.clearTimeout(startTimer);
      window.removeEventListener("pointerdown", unlockAudio);
      audio.removeEventListener("play", syncAudioState);
      audio.removeEventListener("pause", syncAudioState);
      audio.removeEventListener("ended", syncAudioState);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      void audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioStatus("LIVE AUDIO");
        })
        .catch(() => {
          setIsPlaying(false);
          setAudioStatus("TAP TO START");
        });
    } else {
      audio.pause();
      setIsPlaying(false);
      setAudioStatus("PAUSED");
    }
  };

  return (
    <main className="ultra-shell">
      <canvas ref={canvasRef} className="three-canvas" aria-hidden="true" />
      <audio ref={audioRef} src={ultraAudioSrc} autoPlay loop preload="auto" />
      <div className="crt-overlay" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="tear-overlay" aria-hidden="true" />

      <nav
        className="ultra-nav fixed left-0 right-0 top-0 z-50 flex flex-wrap items-start justify-between gap-3 px-3 py-3 md:px-6"
        aria-label="Primary"
      >
        <a className="nav-link" href="#enter">
          Six Sex
        </a>
        <div className="flex flex-wrap justify-end gap-x-5 gap-y-2">
          <a className="nav-link" href="#tour">
            Tour
          </a>
          <a className="nav-link" href="#album">
            Album
          </a>
          <a className="nav-link" href="#visuals">
            Visuals
          </a>
          <a className="nav-link" href="#merch">
            Merch
          </a>
        </div>
      </nav>

      <section id="enter" className="hero flex flex-col justify-end">
        <img
          src={assetPath("/assets/six-sex-stage.webp")}
          alt=""
          className="hero-photo parallax-slow"
          loading="eager"
          decoding="async"
        />
        <div className="hero-vignette" aria-hidden="true" />

        <div className="mb-auto flex flex-wrap items-start justify-between gap-3 pt-14 md:pt-20">
          <span className="stamp">SIX SEX / ULTRA / 06.06.26</span>
          <span className="stamp">Y2K RAVE INTERFACE ACTIVE</span>
        </div>

        <h1 className="hero-title glitch-word" data-text="ULTRA" aria-label="ULTRA">
          {"ULTRA".split("").map((letter) => (
            <span key={letter}>{letter}</span>
          ))}
        </h1>

        <div className="flex w-full flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <a href="#tour" className="enter-button">
            <Play aria-hidden="true" fill="currentColor" />
            ENTER ULTRA
          </a>
          <p className="terminal-type max-w-xl text-balance text-sm uppercase leading-tight md:text-right md:text-lg">
            DATADREAM_003 :: BLACKLIGHT BODY MUSIC :: FLASH PLAYER GHOST :: RGB SPLIT :: NO EXIT FROM CLUB MEMORY
          </p>
        </div>
      </section>

      <section id="tour" className="section">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="stamp motion-in">TICKET FEED / WORLD TOUR 2026</span>
            <h2 className="section-title glitch-word mt-5" data-text="TOUR">
              TOUR
            </h2>
          </div>
          <Ticket className="motion-in h-24 w-24 text-[var(--red)] md:h-36 md:w-36" strokeWidth={1.5} />
        </div>

        <div className="ticket-board motion-in">
          {tourDates.map(({ date, city, venue, country, href }) => (
            <div className="ticket-row" key={`${date}-${city}-${venue}`}>
              <span className="ticket-date">{date}</span>
              <span className="ticket-city">
                {city}
                <small>{country}</small>
              </span>
              <span className="ticket-venue">
                {venue}
                <br />
                DIRECT TICKET / 2026
              </span>
              <a className="ticket-link" href={href} target="_blank" rel="noreferrer">
                GET TIX
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="album" className="section">
        <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr] xl:items-end">
          <div>
            <span className="stamp motion-in">ALBUM DATA / 16 TRACKS / 37 MIN</span>
            <h2 className="section-title glitch-word mt-5" data-text="ALBUM">
              ALBUM
            </h2>
          </div>
          <p className="motion-in max-w-3xl text-balance font-mono text-lg uppercase leading-tight text-white md:text-2xl">
            ULTRA behaves like a corrupted terminal: deconstructed dembow, electroclash pressure, rave-pop sugar,
            trap flex, and club absurdism shoved through a blown-out CRT.
          </p>
        </div>

        <div className="mt-10 grid gap-7 xl:grid-cols-[1fr_0.92fr]">
          <div className="album-grid motion-in" aria-label="Distorted ULTRA artwork gallery">
            {images.slice(0, 4).map((image, index) => (
              <figure
                className="album-frame"
                data-float
                key={image.src}
                style={{ "--i": index } as CSSProperties}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </figure>
            ))}
          </div>

          <div className="terminal-board motion-in p-3 pt-8 md:p-5 md:pt-10" role="list" aria-label="ULTRA tracklist">
            <div className="mb-3 flex items-center justify-between gap-3 text-xs uppercase md:text-sm">
              <span>~/six-sex/ultra.tracklist</span>
              <span>STATUS: LIVE</span>
            </div>
            {tracks.map(([number, title, time]) => (
              <div className="track-row" role="listitem" key={number}>
                <span>{number}</span>
                <span className="track-title">{title}</span>
                <span className="text-right">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative min-h-[32rem]">
            <figure className="about-image absolute left-0 top-0 h-[22rem] w-[72%] motion-in md:h-[31rem]" data-float>
              <img src={assetPath("/assets/six-sex-editorial.webp")} alt={images[2].alt} loading="lazy" decoding="async" />
            </figure>
            <figure className="about-image absolute bottom-0 right-0 h-[18rem] w-[58%] motion-in md:h-[25rem]" data-float>
              <img src={assetPath("/assets/six-sex-red.jpeg")} alt={images[4].alt} loading="lazy" decoding="async" />
            </figure>
          </div>

          <div className="motion-in">
            <span className="stamp">ABOUT SIX SEX / BODY AS INTERFACE</span>
            <p className="editorial-statement mt-5">
              Argentina&apos;s club signal goes feral in the machine.
            </p>
            <div className="mt-7 grid gap-4 font-mono text-sm uppercase leading-tight md:grid-cols-2 md:text-base">
              <blockquote className="border border-white p-4 text-balance">
                &quot;Pleasure as weapon. Error as choreography. Pop as a locked door kicked open by bass.&quot;
              </blockquote>
              <blockquote className="border border-white p-4 text-balance text-[var(--acid)]">
                &quot;ULTRA is not clean. ULTRA is the club mirror after the lights come on.&quot;
              </blockquote>
            </div>
          </div>
        </div>
        <div className="moving-type mt-14" aria-hidden="true">
          <span>SEX / POWER / STATIC / SPEED / ULTRA / </span>
          <span>SEX / POWER / STATIC / SPEED / ULTRA / </span>
          <span>SEX / POWER / STATIC / SPEED / ULTRA / </span>
        </div>
      </section>

      <section id="visuals" className="section">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="section-title glitch-word motion-in" data-text="VISUAL">
            VISUAL
          </h2>
          <p className="terminal-type motion-in max-w-lg text-sm uppercase md:text-right md:text-lg">
            FULLSCREEN FASHION CAMPAIGN DAMAGED BY A PIRATED VJ TOOL.
          </p>
        </div>
        <div className="visual-masonry">
          {[...images, ...images.slice(1, 4)].map((image, index) => (
            <figure
              className="visual-tile motion-in"
              key={`${image.src}-${index}`}
              style={{ "--i": index } as CSSProperties}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      <section id="merch" className="section">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="stamp motion-in">MERCH DROP / MAGAZINE CUTS</span>
            <h2 className="section-title glitch-word mt-5" data-text="MERCH">
              MERCH
            </h2>
          </div>
          <ShoppingBag className="motion-in h-20 w-20 text-[var(--acid)] md:h-32 md:w-32" strokeWidth={1.4} />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {merch.map((item, index) => (
            <figure className="product-card motion-in" data-float key={item.name}>
              <div className="h-72 md:h-96">
                <img src={item.image} alt="" loading="lazy" decoding="async" />
              </div>
              <figcaption className="p-4">
                <div className="mb-4 flex items-start justify-between gap-3 font-mono text-xs uppercase text-[var(--acid)]">
                  <span>ITEM 0{index + 1}</span>
                  <span>{item.price}</span>
                </div>
                <h3 className="product-name">{item.name}</h3>
                <p className="mt-3 font-mono text-xs uppercase text-white">{item.tag}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="social" className="section">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="section-title glitch-word motion-in" data-text="LINKS">
            LINKS
          </h2>
          <Zap className="motion-in h-20 w-20 text-[var(--magenta)] md:h-32 md:w-32" fill="currentColor" />
        </div>
        <div className="grid gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a className="social-icon motion-in" href={href} target="_blank" rel="noreferrer" key={label}>
              <span>{label}</span>
              <span className="flex items-center gap-3">
                <Icon aria-hidden="true" />
                <ExternalLink aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <footer className="relative z-10 pb-8">
        <div className="ticker" aria-hidden="true">
          <span className="ticker-track">
            ENTER ULTRA / SIX SEX / DALE PLAY / BLACKLIGHT TRANSMISSION / CRT DAMAGE / CYBER RAVE /
          </span>
          <span className="ticker-track">
            ENTER ULTRA / SIX SEX / DALE PLAY / BLACKLIGHT TRANSMISSION / CRT DAMAGE / CYBER RAVE /
          </span>
        </div>
        <div className="footer-logo glitch-word mt-8" data-text="SIX SEX">
          SIX SEX
        </div>
        <div className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-between gap-4 px-4 font-mono text-xs uppercase text-white">
          <span>ULTRA_INTERFACE_2003</span>
          <span>RGB SPLIT ENABLED</span>
          <span>
            <Disc3 className="inline h-4 w-4" aria-hidden="true" /> 2026
          </span>
        </div>
      </footer>

      <aside className={`audio-dock ${isPlaying ? "is-playing" : ""}`} aria-label="ULTRA audio player">
        <button
          className="audio-toggle"
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? "Pause Ultra Terrorific Fantasy" : "Play Ultra Terrorific Fantasy"}
        >
          {isPlaying ? <Pause aria-hidden="true" fill="currentColor" /> : <Play aria-hidden="true" fill="currentColor" />}
        </button>
        <div className="audio-readout">
          <span className="audio-title">ULTRA TERRORIFIC FANTASY</span>
          <span className="audio-meta">
            <Volume2 aria-hidden="true" />
            SIX SEX / AUTO BOOT AUDIO / {audioStatus}
          </span>
        </div>
        <button className="audio-mini" type="button" onClick={toggleAudio}>
          {isPlaying ? "PAUSE" : "PLAY"}
        </button>
      </aside>
    </main>
  );
}
