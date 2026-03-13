import React, { useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { HeroCarousel } from '@/components/HeroCarousel';
import { ModelGallery } from '@/components/ModelGallery';
import { Navbar } from '@/components/Navbar';
import { NewsSection } from '@/components/NewsSection';
import { ScrollProgress } from '@/components/ScrollProgress';
import { StatsBar } from '@/components/StatsBar';
import { Timeline } from '@/components/Timeline';
import { CarDetails } from '@/pages/CarDetails';

function useParticles(canvasId: string) {
  const animationRef = useRef<number>();
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; r: number; a: number }[]>([]);

  useEffect(() => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particlesRef.current = Array.from({ length: 56 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random() * 0.7 + 0.1,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      for (const particle of particlesRef.current) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(0, 102, 177, ${particle.a * 0.18})`;
        context.fill();
      }

      for (let i = 0; i < particlesRef.current.length; i += 1) {
        for (let j = i + 1; j < particlesRef.current.length; j += 1) {
          const left = particlesRef.current[i];
          const right = particlesRef.current[j];
          const distance = Math.sqrt((left.x - right.x) ** 2 + (left.y - right.y) ** 2);

          if (distance < 140) {
            context.beginPath();
            context.moveTo(left.x, left.y);
            context.lineTo(right.x, right.y);
            context.strokeStyle = `rgba(0, 174, 239, ${(1 - distance / 140) * 0.09})`;
            context.lineWidth = 0.6;
            context.stroke();
          }
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener('resize', init);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', init);
    };
  }, [canvasId]);
}

const MARQUEE_ITEMS = ['M3', 'X5', 'iX', '5 Series', 'M8', 'Z4', '7 Series', 'M2', 'XM', 'i4', 'M5', 'i7', 'X7'];

function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      style={{
        padding: '28px 0',
        background: 'linear-gradient(180deg, #f7f9fc 0%, #e8edf3 100%)',
        borderTop: '1px solid #dbe3ec',
        borderBottom: '1px solid #dbe3ec',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          animation: 'marquee 28s linear infinite',
        }}
      >
        {doubled.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '3.4rem',
                fontWeight: 700,
                color: 'transparent',
                WebkitTextStroke: '1px rgba(17, 17, 17, 0.2)',
                padding: '0 44px',
                letterSpacing: '0.03em',
                flexShrink: 0,
              }}
            >
              {item}
            </span>
            {index < doubled.length - 1 && (
              <span
                style={{
                  width: '36px',
                  height: '4px',
                  borderRadius: '999px',
                  alignSelf: 'center',
                  background: 'linear-gradient(90deg, #0066B1, #00AEEF, #E2231A)',
                  flexShrink: 0,
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    requestAnimationFrame(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [location.hash, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cars/:carId" element={<CarDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function HomePage() {
  useParticles('heroCanvas');

  return (
    <>
      <a className="skip-link" href="#gallery">
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <HeroCarousel />
        <StatsBar />
        <MarqueeStrip />
        <ModelGallery />
        <Timeline />
        <NewsSection />
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}

export default App;
