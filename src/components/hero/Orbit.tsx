"use client";

import { useEffect, useRef, useState } from "react";
import cx from "classnames";
import Image from "next/image";
import type { SceneHandle } from "./scene";
import { photoBox, ring } from "./layout";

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

const percent = (value: number) => `${value}%`;

export function Orbit({ alt }: { alt: string }) {
  const host = useRef<HTMLDivElement>(null);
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

  const clipTop = 2;
  const clipHeight = ring.y + ring.radius - clipTop;

  return (
    <div
      className={cx(
        "relative mx-auto aspect-square w-full max-w-[460px] lg:max-w-[min(640px,calc(100svh-9rem))]",
        {
          float: !live
        }
      )}
    >
      <div
        className="absolute rounded-full border-[6px] border-aqua bg-[linear-gradient(160deg,#7d6bff_0%,#2a5cf0_45%,#1230a0_100%)] shadow-[0_0_50px_rgb(63_227_234/0.65),inset_0_0_40px_rgb(63_227_234/0.45)]"
        style={{
          left: percent(ring.x - ring.radius),
          top: percent(ring.y - ring.radius),
          width: percent(ring.radius * 2),
          height: percent(ring.radius * 2)
        }}
      />
      {/* El recorte sigue el anillo por abajo y deja salir la cabeza por arriba. */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: percent(ring.x - ring.radius + 1),
          width: percent(ring.radius * 2 - 2),
          top: percent(clipTop),
          height: percent(clipHeight - 1),
          borderRadius: `0 0 50% 50% / 0 0 ${((ring.radius - 1) / (clipHeight - 1)) * 100}% ${
            ((ring.radius - 1) / (clipHeight - 1)) * 100
          }%`
        }}
      >
        <Image
          src="/img/anibal.webp"
          alt={alt}
          width={880}
          height={824}
          priority
          sizes="(min-width: 1024px) 560px, 320px"
          className="absolute max-w-none"
          style={{
            left: percent(((photoBox.x - (ring.x - ring.radius + 1)) / (ring.radius * 2 - 2)) * 100),
            top: percent(((photoBox.y - clipTop) / (clipHeight - 1)) * 100),
            width: percent((photoBox.width / (ring.radius * 2 - 2)) * 100),
            height: "auto"
          }}
        />
      </div>
      <Image
        src="/img/orbit.webp"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 640px, 360px"
        className={cx("transition-opacity duration-500", live ? "opacity-0" : "opacity-100")}
      />
      <div
        ref={host}
        aria-hidden="true"
        className={cx(
          "absolute inset-0 transition-opacity duration-500",
          live ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
