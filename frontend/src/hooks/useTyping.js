import { useEffect, useState } from "react";

export function useTyping(text, speed = 22) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!text) {
      setTyped("");
      return;
    }

    let index = 0;
    setTyped("");

    const timer = setInterval(() => {
      index += 1;
      setTyped(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return typed;
}
