import { format } from "date-fns";
import { memo, useEffect, useRef, useState } from "react";

interface IProps {
  endTime?: Date | string;
}

const parseTime = (t: Date | string): number => {
  const d = t instanceof Date ? t : new Date(t);
  return d.getTime();
};

export const Timer = memo(({endTime = new Date()}: IProps) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    const target = parseTime(endTime);

    const getDiff = () => {
      const diff = target - Date.now();
      setTimeLeft(target - Date.now());
      if (diff <= 0 && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    getDiff();

    intervalRef.current = setInterval(getDiff, 1000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [])

  return (
    <span>{format(timeLeft, 'mm:ss')}</span>
  )
});

Timer.displayName = 'Timer'