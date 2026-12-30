"use client";

import { useEffect, useRef, useState } from "react";
import cx from "classnames";
import Image from "next/image";
import type { SceneHandle } from "./scene";

interface Props {
  labels: [string, string, string];
}

/** Posicion inicial de cada etiqueta (en %), igual a la de la imagen fija. */
const initialLabels = [
  [80.4, 26.4],
  [78.7, 50],
  [77.1, 71]
];

/** La escena solo se descarga donde aporta: pantalla grande, raton y equipo con recursos. */
function canRun3D(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

  return (
    window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !nav.connection?.saveData &&
    (nav.deviceMemory ?? 8) >= 4 &&
    (nav.hardwareConcurrency ?? 8) >= 4
  );
}

export function Stack3D({ labels }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!canRun3D()) return undefined;

    let cancelled = false;
    let scene: SceneHandle | undefined;

    const start = async () => {
      try {
        const { createScene } = await import("./scene");
        if (cancelled || !host.current) return;
        const created = await createScene(host.current, {
          onLabel: (index, x, y) => {
            const label = labelRefs.current[index];
            if (label) {
              label.style.left = `${x}%`;
              label.style.top = `${y}%`;
            }
          },
          onReady: () => setLive(true),
          onStop: () => {
            setLive(false);
            scene?.dispose();
          }
        });
        if (cancelled) created.dispose();
        else scene = created;
      } catch (error) {
        // Sin WebGPU ni WebGL 2 se queda la imagen fija.
        console.warn("3D hero disabled", error);
      }
    };

    // Primero el contenido: se espera a que la pagina termine de cargar y quede libre.
    const schedule = () => {
      if (cancelled) return;
      if ("requestIdleCallback" in window)
        window.requestIdleCallback(() => void start(), { timeout: 2000 });
      else setTimeout(() => void start(), 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      scene?.dispose();
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px] lg:max-w-[min(680px,calc(100svh-5rem))]">
      <Image
        src="/img/hero-stack.webp"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 50vw, 440px"
        className={cx(
          "transition-opacity duration-500",
          live ? "opacity-0" : "stack-poster opacity-100"
        )}
      />
      <div
        ref={host}
        aria-hidden="true"
        className={cx(
          "absolute inset-0 transition-opacity duration-500",
          live ? "opacity-100" : "opacity-0"
        )}
      />
      {labels.map((label, index) => (
        <span
          key={label}
          ref={(element) => {
            labelRefs.current[index] = element;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-y-1/2 pl-3 text-sm font-semibold sm:text-base"
          style={{ left: `${initialLabels[index][0]}%`, top: `${initialLabels[index][1]}%` }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}
