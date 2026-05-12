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
    <div className="loading-screen fixed inset-0 z-[100] bg-white flex items-center justify-center">
      <div className="w-24 h-24 md:w-32 md:h-32">
        <img
          src="/img/loading.gif"
          alt="Loading"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
