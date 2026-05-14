import React from "react";
import { motion } from "framer-motion";

export default function Countdown() {
  const [time, setTime] = React.useState({ hours: 23, minutes: 59, seconds: 59 });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds -= 1;

        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
          if (minutes < 0) {
            minutes = 59;
            hours -= 1;
            if (hours < 0) {
              hours = 23;
              minutes = 59;
              seconds = 59;
            }
          }
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (num) => String(num).padStart(2, "0");

  return (
    <div className="flex gap-2 sm:gap-4 justify-center items-center font-montserrat">
      {/* Hours */}
      <motion.div
        key={`h-${time.hours}`}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="glass px-3 sm:px-4 py-2 rounded-lg border border-gold-700/50"
      >
        <div className="text-lg sm:text-2xl font-bold bg-gold-gradient bg-clip-text text-transparent">
          {formatTime(time.hours)}
        </div>
        <div className="text-xs text-gray-400 mt-1">Heures</div>
      </motion.div>

      <div className="text-gold-500 text-xl sm:text-2xl font-bold">:</div>

      {/* Minutes */}
      <motion.div
        key={`m-${time.minutes}`}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="glass px-3 sm:px-4 py-2 rounded-lg border border-gold-700/50"
      >
        <div className="text-lg sm:text-2xl font-bold bg-gold-gradient bg-clip-text text-transparent">
          {formatTime(time.minutes)}
        </div>
        <div className="text-xs text-gray-400 mt-1">Minutes</div>
      </motion.div>

      <div className="text-gold-500 text-xl sm:text-2xl font-bold">:</div>

      {/* Seconds */}
      <motion.div
        key={`s-${time.seconds}`}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="glass px-3 sm:px-4 py-2 rounded-lg border border-gold-700/50"
      >
        <div className="text-lg sm:text-2xl font-bold bg-gold-gradient bg-clip-text text-transparent">
          {formatTime(time.seconds)}
        </div>
        <div className="text-xs text-gray-400 mt-1">Secondes</div>
      </motion.div>
    </div>
  );
}
