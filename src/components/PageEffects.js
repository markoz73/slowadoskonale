"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Efekty uruchamiane po każdej zmianie podstrony:
// 1) animacja pojawiania się elementów (.reveal),
// 2) twarda spacja po jednoliterowych spójnikach (i, a, o, u, w, z).
export default function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const fixTextNodes = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.nodeValue = node.nodeValue.replace(/\b([iaouwzIAOUWZ])\s+/g, "$1 ");
      } else if (
        node.nodeType === Node.ELEMENT_NODE &&
        node.tagName !== "SCRIPT" &&
        node.tagName !== "STYLE"
      ) {
        node.childNodes.forEach(fixTextNodes);
      }
    };
    const root = document.querySelector(".App");
    if (root) fixTextNodes(root);
  }, [pathname]);

  return null;
}
