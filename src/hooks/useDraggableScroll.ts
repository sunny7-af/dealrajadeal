import { useEffect, useRef, useState } from 'react';

export const useDraggableScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      setStartX(e.pageX - container.offsetLeft);
      setScrollLeft(container.scrollLeft);
      container.style.cursor = 'grabbing';
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (container) container.style.cursor = 'grab';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !container) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;
      container.scrollLeft = scrollLeft - walk;
    };

    const handleScroll = () => {
      if (!container) return;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const currentProgress = (container.scrollLeft / maxScroll) * 100;
      setProgress(currentProgress);
    };

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('scroll', handleScroll);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      container?.removeEventListener('mousedown', handleMouseDown);
      container?.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDragging, startX, scrollLeft]);

  return { containerRef, progress, isDragging };
};