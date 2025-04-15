import React, { useEffect, useState, useRef } from 'react';

function CounterUp({ start, end, duration }) {
  const [count, setCount] = useState(start);
  const [isInView, setIsInView] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const currentCount = Math.min(start + (end - start) * (progress / duration), end);
      setCount(Math.floor(currentCount));

      if (currentCount < end) {
        requestAnimationFrame(animateCounter);
      }
    };

    requestAnimationFrame(animateCounter);
  }, [isInView, start, end, duration]);

  return (
    <h1 ref={counterRef} className="display-1 mb-n2">
      {count}
    </h1>
  );
}

export default CounterUp;
