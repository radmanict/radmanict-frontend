"use client";

import { useEffect, useState } from "react";

export default function RadmanContactTypewriter({ english }: { english: boolean }) {
  const phrase = english ? "Just one message away!" : "فقط یک پیام با شما فاصله داریم!";
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    const characters = Array.from(phrase);
    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    setVisibleText("");
    const typeNext = () => {
      index += 1;
      setVisibleText(characters.slice(0, index).join(""));
      if (index < characters.length) {
        timeout = setTimeout(typeNext, 82);
      }
    };

    timeout = setTimeout(typeNext, 180);
    return () => clearTimeout(timeout);
  }, [phrase]);

  return (
    <b className="radman-contact-type" aria-label={phrase}>
      <span aria-hidden="true">{visibleText}</span>
      <i aria-hidden="true" />
    </b>
  );
}
