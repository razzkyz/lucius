import { useEffect, useState } from 'react';
import gsap from 'gsap';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Auto hide after 3 seconds or when images load
    const timer = setTimeout(() => {
      animateOut();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const animateOut = () => {
    const timeline = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        onComplete?.();
      },
    });

    timeline.to('.loading-screen', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  if (!isLoading) return null;

  return (
    <div className="loading-screen fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-8">
      {/* Loading GIF */}
      <div className="relative w-24 h-24 md:w-32 md:h-32">
        <img
          src="/img/loading.gif"
          alt="Loading"
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>

      {/* Loading Text */}
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold tracking-widest cinematic-text luxury-gradient mb-4">
          LUCIUS STUDIOS
        </h1>
        <p className="text-sm md:text-base text-muted tracking-wider animate-pulse">
          Loading your experience...
        </p>
      </div>
    </div>
  );
}
