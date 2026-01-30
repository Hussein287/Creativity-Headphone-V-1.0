"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const slides = [
  {
    id: 1,
    image: "/images/headphone1.png",
    title: "Crystal-Clear Sound",
    description:
      "Experience rich, balanced audio with high-definition drivers that deliver every note, beat, and detail exactly as the artist intended.",
    color: "#00C2FF",
  },
  {
    id: 2,
    image: "/images/headphone2.png",
    title: "All-Day Comfort",
    description:
      "Designed with soft ear cushions and an ergonomic fit, so you can enjoy hours of listening without pressure or fatigue.",
    color: "#9B6BFF",
  },
  {
    id: 3,
    image: "/images/headphone3.png",
    title: "Deep Powerful Bass",
    description:
      "Feel the energy of every track with enhanced low frequencies that add depth and impact without distorting the sound.",
    color: "#FF0055",
  },
  {
    id: 4,
    image: "/images/headphone4.png",
    title: "Seamless Wireless Freedom",
    description:
      "Enjoy stable, fast Bluetooth connectivity with low latency, giving you total freedom to move without interruptions.",
    color: "#FFD600",
  },
];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideDuration = 6;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content", {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.5,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, slideDuration * 1000);

    return () => clearInterval(timer);
    //i dont know why? make a search
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const nextSlide = () => {
    const next = (currentIndex + 1) % slides.length;
    animateSlideChange(next);
    setCurrentIndex(next);
  };

  const animateSlideChange = (index: number) => {
    const tl = gsap.timeline();

    tl.to(`.slide-image-${currentIndex}`, {
      opacity: 0,
      scale: 1.1,
      duration: 1,
      ease: "power2.inOut",
    }).to(
      `.slide-text-${currentIndex}`,
      {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.in",
      },
      "<",
    );

    tl.fromTo(
      `.slide-image-${index}`,
      { opacity: 0, scale: 0.9, rotate: -5 },
      { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: "power3.out" },
      "-=0.5",
    ).fromTo(
      `.slide-text-${index}`,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "<+0.2",
    );
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">

      {/* Background Gradient*/}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-primary/20 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full relative z-10">

        {/* Hero Text */}
        <div className="order-2 md:order-1 relative h-75">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide-text-${index} absolute top-0 left-0 w-full ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-gray-500">
                  {slide.title.split(" ")[0]}
                </span>
                <br />
                <span style={{ color: slide.color }}>
                  {slide.title.split(" ").slice(1).join(" ")}
                </span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg">
                {slide.description}
              </p>

              <div className="mt-8 flex space-x-4">
                <button className="px-8 py-3 bg-orange-500 text-black font-bold rounded-full cursor-pointer hover:bg-orange-600 transition-all">
                  Buy Now
                </button>

                <button className="px-8 py-3 border bg-gray-900 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="order-1 md:order-2 relative h-125 flex items-center justify-center">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide-image-${index} absolute inset-0 flex items-center justify-center transition-opacity duration-0 ${index === 0 ? "opacity-100" : "opacity-0"}`}
              style={{ opacity: index === currentIndex ? 1 : 0 }}
            >
              <div className="relative w-100 h-100 md:w-150 md:h-150">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (index === currentIndex) return;
              animateSlideChange(index);
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-primary w-10" : "bg-white/30 hover:bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
