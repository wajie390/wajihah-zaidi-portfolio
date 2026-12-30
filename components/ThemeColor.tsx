"use client";

import { useEffect } from "react";

const STONE = "#e8e7e2";
const BLACK = "#111111";

function setThemeColor(color: string) {
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

export function ThemeColor() {
  useEffect(() => {
    const update = () => {
      const probeY = window.innerHeight - 12;
      const darkSurfaces = [
        document.getElementById("contact"),
        document.querySelector("footer"),
        ...document.querySelectorAll("section.bg-black, article.bg-black"),
      ].filter((node): node is HTMLElement => node instanceof HTMLElement);

      const overDark = darkSurfaces.some((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });

      setThemeColor(overDark ? BLACK : STONE);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return null;
}
