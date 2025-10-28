"use client";

import { useCountdown } from "@/lib/hooks";
import { useEffect, useRef } from "react";

interface CountdownTimerProps {
  targetDate: number | null;
  onExpire?: () => void;
}

export default function CountdownTimer({
  targetDate,
  onExpire,
}: CountdownTimerProps) {
  const timeLeft = useCountdown(targetDate);
  const prevTimeLeftRef = useRef<number | null>(null);

  useEffect(() => {
    // Only call onExpire when timeLeft transitions from > 0 to 0
    if (
      prevTimeLeftRef.current !== null &&
      prevTimeLeftRef.current > 0 &&
      timeLeft === 0 &&
      onExpire
    ) {
      onExpire();
    }
    prevTimeLeftRef.current = timeLeft;
  }, [timeLeft, onExpire]);

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return <div className="text-lg font-semibold">{formatTime(timeLeft)}</div>;
}
