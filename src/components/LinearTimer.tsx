import { useEffect, useRef, useState } from "react";
import LinearProgress from "@mui/material/LinearProgress";

type TimerProps = {
  seconds: number;
  paused?: boolean;
  onComplete?: () => void;
};

const LinearTimer = ({ seconds, paused, onComplete }: TimerProps) => {
  const duration = seconds * 1000;
  const startTime = useRef<number | null>(null);
  const rafId = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  const animate = (time: number) => {
    if (paused) return;

    if (!startTime.current) startTime.current = time;

    const elapsed = time - startTime.current;
    const ratio = Math.min(elapsed / duration, 1);

    setProgress(ratio * 100);

    if (ratio < 1) {
      rafId.current = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }
  };

  useEffect(() => {
    startTime.current = null;
    setProgress(0);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [seconds]);

  return (
    <div className="timer-container">
      <div className="timer-text">
        {Math.ceil((1 - progress / 100) * seconds)}
      </div>
      <LinearProgress variant="determinate" value={progress} />
    </div>
  );
};

export default LinearTimer;
