"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [current, setCurrent] = useState<number>(0);

  const [red, setRed] = useState<boolean>(false);
  const [yellow, setYellow] = useState<boolean>(false);
  const [green, setGreen] = useState<boolean>(false);

  const setRedActive = () => {
    setRed(true);
    setYellow(false);
    setGreen(false);
  };

  const setYellowActive = () => {
    setRed(false);
    setYellow(true);
    setGreen(false);
  };

  const setGreenActive = () => {
    setRed(false);
    setYellow(false);
    setGreen(true);
  };

  const changeColor = () => {
    if (current == 0) setGreenActive();
    else if (current == 1) setYellowActive();
    else setRedActive();
    setCurrent((prevCurrent) => (prevCurrent += 1 % 3));
  };

  useEffect(() => {
    setInterval(() => {
      changeColor();
    }, 1000);
  }, []);

  return (
    <div className="bg-sky-50 min-h-screen flex items-center justify-center p-3">
      <div className="bg-white flex items-center justify-center gap-3 p-3 rounded-md">
        <button
          className={
            red
              ? "bg-red-300" + "p-12 rounded-full aspect-square"
              : "bg-red-100" + "p-12 rounded-full aspect-square"
          }
        ></button>
        <button className="bg-yellow-100 p-12 rounded-full aspect-square"></button>
        <button className="bg-green-100 p-12 rounded-full aspect-square"></button>
      </div>
    </div>
  );
}
