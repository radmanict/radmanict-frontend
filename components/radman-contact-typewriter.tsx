"use client";

import { useEffect, useState } from "react";

export default function RadmanContactTypewriter({ english }: { english: boolean }) {
  const phrase = english ? "Just one message away!" : "فقط یک پیام با شما فاصله داریم!";
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    const characters = Array.from(phrase);
    let index = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;
    let active = true;

    const tick = () => {
      if (!active) return;

      if (!deleting) {
        index = Math.min(index + 1, characters.length);
        setVisibleText(characters.slice(0, index).join(""));
        if (index === characters.length) {
          deleting = true;
          timeout = setTimeout(tick, 1550);
        } else {
          timeout = setTimeout(tick, 82);
        }
        return;
      }

      index = Math.max(index - 1, 0);
      setVisibleText(characters.slice(0, index).join(""));
      if (index === 0) {
        deleting = false;
        timeout = setTimeout(tick, 420);
      } else {
        timeout = setTimeout(tick, 42);
      }
    };

    setVisibleText("");
    timeout = setTimeout(tick, 220);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [phrase]);

  return (
    <b className="radman-contact-type" aria-label={phrase}>
      <span aria-hidden="true">{visibleText}</span>
      <i aria-hidden="true" />
    </b>
  );
}
