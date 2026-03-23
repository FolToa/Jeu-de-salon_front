import { useEffect, useState } from "react";
import { socket } from "../socket"
import "../styles/CircularTimer.css";

type TimerProps = {
  seconds: number;
  paused?: boolean;
  onComplete?: () => void;
};

const CircularTimer = ({ seconds, paused, onComplete }: TimerProps) => {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [hasCompleted] = useState<{ current: boolean }>({ current: false });
  
  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    setTimeLeft(seconds);
    hasCompleted.current = false;
  }, [seconds]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        onComplete?.(); // 🔥 notification au parent
        setTimeLeft(seconds);
        hasCompleted.current = false;
      }
      return;
    }

    const timeout = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timeLeft, onComplete]);

  useEffect(() => {
    
    return () => {

    };
  }, []);

  const progress = (timeLeft - 1) / seconds;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="timer-container">
      <svg className="timer-svg" width="200" height="200">
        {/* Cercle de fond */}
        <circle
          className="timer-bg"
          cx="100"
          cy="100"
          r={radius}
        />

        {/* Cercle de progression */}
        <circle
          className="timer-progress"
          cx="100"
          cy="100"
          r={radius}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset,
          }}
        />
      </svg>

      <div className="timer-text">
        {timeLeft}
      </div>
    </div>
  );
};

export default CircularTimer;
