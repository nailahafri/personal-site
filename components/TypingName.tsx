"use client";

import { useEffect, useState } from "react";

const names = ["Nailah", "Afri", "Ramadhani"];
const TYPE_MS = 110;
const ERASE_MS = 55;
const HOLD_MS = 1800;

/** Types each part of the name in turn. The server renders the first one, so nothing is blank. */
export function TypingName() {
  const [text, setText] = useState(names[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = names[0].length;
    let erasing = true;
    let timer = setTimeout(step, HOLD_MS);

    function step() {
      length += erasing ? -1 : 1;
      setText(names[word].slice(0, length));
      let wait = erasing ? ERASE_MS : TYPE_MS;
      if (erasing && length === 0) {
        erasing = false;
        word = (word + 1) % names.length;
        wait = 300;
      } else if (!erasing && length === names[word].length) {
        erasing = true;
        wait = HOLD_MS;
      }
      timer = setTimeout(step, wait);
    }

    return () => clearTimeout(timer);
  }, []);

  return (
    <span aria-hidden="true" className="typed-name">
      {text}
      <span className="caret" />
    </span>
  );
}
