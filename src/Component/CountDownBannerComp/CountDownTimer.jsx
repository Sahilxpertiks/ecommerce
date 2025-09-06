import React, { useEffect, useState } from "react";
import countdownSectionData from "./CountDownData";

const CountdownTimer = () => {
  // Set the countdown duration from now (2 days, 10 hours, 20 minutes)
  const duration =
    2 * 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000 + 20 * 60 * 1000; // in milliseconds
  const [endTime] = useState(Date.now() + duration);

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = endTime - now;

    if (difference <= 0) {
      return { days: "00", hours: "00", minutes: "00", seconds: "00" };
    }

    const days = String(
      Math.floor(difference / (1000 * 60 * 60 * 24))
    ).padStart(2, "0");
    const hours = String(
      Math.floor((difference / (1000 * 60 * 60)) % 24)
    ).padStart(2, "0");
    const minutes = String(Math.floor((difference / 1000 / 60) % 60)).padStart(
      2,
      "0"
    );
    const seconds = String(Math.floor((difference / 1000) % 60)).padStart(
      2,
      "0"
    );

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const timerItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  const { leftImage, rightImage, headline, subtext, button } =
    countdownSectionData;

  return (
    <section className="pb-12 bg-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Image */}
        <div className="w-full lg:w-1/4 flex justify-center">
          <img
            src={leftImage.src}
            alt={leftImage.alt}
            className="max-w-full h-auto"
          />
        </div>

        {/* Countdown & Text */}
        <div className="w-full lg:w-2/4 text-center">
          <div className="flex justify-center space-x-4 mb-6">
            {timerItems.map((item, index) => (
              <div
                key={index}
                className="bg-red-600 text-white rounded-full w-20 h-20 flex flex-col items-center justify-center"
              >
                <span className="text-xl font-bold">{item.value}</span>
                <span className="text-xs uppercase">{item.label}</span>
              </div>
            ))}
          </div>{" "}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            {headline}
          </h2>
          <p className="text-gray-600 text-lg mb-4">{subtext}</p>
          <a
            href={button.link}
            className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            {button.text}
          </a>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/4 flex justify-center">
          <img
            src={rightImage.src}
            alt={rightImage.alt}
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
