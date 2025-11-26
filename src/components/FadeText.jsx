import { useEffect, useState } from "react";
import "./FadeText.css";

function FadeText({ text, className = "", delay = 50 }) {
  const [visibleLetters, setVisibleLetters] = useState(0);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index <= text.length) {
        setVisibleLetters(index);
      } else {
        clearInterval(interval);
      }
    }, delay);

    return () => clearInterval(interval);
  }, [text, delay]);

  return (
    <p className={`fade-text ${className}`}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className={i < visibleLetters ? "fade-letter show" : "fade-letter"}
          style={{ transitionDelay: `${i * 20}ms` }}
        >
          {char}
        </span>
      ))}
    </p>
  );
}

export default FadeText;
