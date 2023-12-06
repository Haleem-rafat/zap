import { useEffect, useState } from 'react';

const Timer = ({ duration, onTimeout }) => {
  const storedTimer = parseInt(localStorage.getItem('timer')) || duration;
  const [timer, setTimer] = useState(storedTimer);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    const formattedTime =
      minutes.toString().padStart(2, '0') + ':' + seconds.toString().padStart(2, '0');
    return formattedTime;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer === 0) {
          clearInterval(interval);
          onTimeout(); // Call the provided callback when the timer reaches 0
        } else {
          localStorage.setItem('timer', prevTimer.toString());
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [duration, onTimeout]);

  return <div className="px-1 text-primary-Variant">{formatTime(timer)}</div>;
};

export default Timer;
