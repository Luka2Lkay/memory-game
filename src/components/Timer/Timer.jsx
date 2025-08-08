import { useRef, useEffect } from "react";

function Timer({ isActive, time, setTime }) {
  const timeRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      timeRef.current = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    } else {
      clearInterval(timeRef.current);
    }

    return () => clearInterval(timeRef.current);
  }, [isActive]);

  return (
    <div className="mb-2 text-lg font-semibold text-gray-700">
      Time: {time >= 60 ? `${Math.floor(time/60)}min : ${time%60}s` : `${time}s`}
    </div>
  );
}

export default Timer;
