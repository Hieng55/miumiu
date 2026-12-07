"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";

const slides = [
  {
    src: "/image/services/Festive Office Toast with Seven Women.png",
    alt: "Guests celebrating a group occasion together at Miu Miu Nail Design",
  },
  {
    src: "/image/services/Bright Holiday Pedicure Salon.png",
    alt: "A group enjoying pedicure services together at Miu Miu Nail Design",
  },
] as const;

export default function GroupExperienceGallery() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  useEffect(() => {
    if (isPaused || isLightboxOpen) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, isLightboxOpen]);

  const showPrevious = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const openLightbox = () => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartXRef.current = event.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (pointerStartXRef.current === null) return;

    const distance = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;

    if (Math.abs(distance) < 42) return;
    didSwipeRef.current = true;
    if (distance > 0) showPrevious();
    else showNext();
  };

  const handlePointerCancel = () => {
    pointerStartXRef.current = null;
  };

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isLightboxOpen]);

  return (
    <>
      <div
        className="services-group-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Group celebrations at Miu Miu Nail Design"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <button
          className="services-group-carousel__viewport"
          type="button"
          onClick={() => {
            if (didSwipeRef.current) {
              didSwipeRef.current = false;
              return;
            }
            openLightbox();
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          aria-label="Open current group photo in full screen. Swipe horizontally to change photos."
        >
          {slides.map((slide, index) => (
            <figure
              className={`services-group-carousel__slide${index === activeSlide ? " is-active" : ""}`}
              aria-hidden={index !== activeSlide}
              key={slide.src}
            >
              <Image
                src={slide.src}
                alt={index === activeSlide ? slide.alt : ""}
                fill
                priority={index === 0}
                sizes="(max-width: 820px) 92vw, 48vw"
              />
            </figure>
          ))}
          <span className="services-group-carousel__zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4M11 8v6M8 11h6" /></svg>
          </span>
        </button>

        <span className="services-group-carousel__badge">Group Reservations</span>

        <div className="services-group-carousel__dots" aria-hidden="true">
          {slides.map((slide, index) => (
            <span className={index === activeSlide ? "is-active" : undefined} key={slide.src} />
          ))}
        </div>
      </div>

      {isLightboxOpen && typeof document !== "undefined" && createPortal(
        <div className="services-group-lightbox" role="dialog" aria-modal="true" aria-label="Group photo viewer">
          <button className="services-group-lightbox__backdrop" type="button" onClick={closeLightbox} aria-label="Close photo viewer" />
          <div className="services-group-lightbox__panel">
            <button ref={closeButtonRef} className="services-group-lightbox__close" type="button" onClick={closeLightbox} aria-label="Close photo viewer">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <figure
              className="services-group-lightbox__image"
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
            >
              <Image
                src={slides[activeSlide].src}
                alt={slides[activeSlide].alt}
                fill
                sizes="96vw"
              />
            </figure>
            <span className="services-group-lightbox__count">{activeSlide + 1} / {slides.length}</span>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
