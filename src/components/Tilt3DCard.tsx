import { useRef, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disableTilt?: boolean;
}

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  disableTilt = false,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    if (!disableTilt && maxTilt > 0) {
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;
      card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }

    glare.style.opacity = '1';
    glare.style.background = `radial-gradient(360px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255, 30, 45, 0.14), transparent 58%)`;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (card && !disableTilt && maxTilt > 0) {
      card.style.transition =
        'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease, box-shadow 0.28s ease';
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      setTimeout(() => {
        if (cardRef.current) {
          cardRef.current.style.transition = 'border-color 0.28s ease, box-shadow 0.28s ease';
        }
      }, 450);
    }
    if (glare) glare.style.opacity = '0';
  };

  return (
    <div className="tilt-wrapper">
      <div
        ref={cardRef}
        className={`tilt-card ${disableTilt ? 'tilt-card-flat' : ''} ${className}`}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <div ref={glareRef} className="tilt-glare" aria-hidden="true" />
        <div className="tilt-content">{children}</div>
      </div>
    </div>
  );
}
