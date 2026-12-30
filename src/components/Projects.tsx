"use client";

import { useState } from "react";
import cx from "classnames";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Project, projects } from "@/data/projects";

const ink = { back: "#1b2f69", deep: "#2c4a9c", blue: "#5b82ea", pale: "#dbe5ff", coral: "#ff7d4d" };
const range = (length: number) => Array.from({ length }, (_, index) => index);

const sketches: Record<Project["id"], React.ReactElement> = {
  // Invitacion: titular centrado y boton de confirmar.
  wedding: (
    <>
      <circle cx="184" cy="98" r="24" fill="none" stroke={ink.deep} strokeWidth="6" />
      <circle cx="216" cy="98" r="24" fill="none" stroke={ink.coral} strokeWidth="6" />
      <rect x="120" y="142" width="160" height="14" rx="4" fill={ink.deep} />
      <rect x="145" y="168" width="110" height="8" rx="4" fill={ink.blue} />
      <rect x="155" y="192" width="90" height="26" rx="13" fill={ink.coral} />
    </>
  ),
  // Agenda: calendario con un dia elegido.
  exampleBooking: (
    <>
      <rect x="64" y="58" width="110" height="12" rx="4" fill={ink.deep} />
      {range(28).map((day) => (
        <rect
          key={day}
          x={64 + (day % 7) * 40}
          y={86 + Math.floor(day / 7) * 36}
          width="32"
          height="28"
          rx="5"
          fill={day === 17 ? ink.coral : [3, 8, 12, 22].includes(day) ? ink.blue : "#fff"}
        />
      ))}
    </>
  ),
  // Existencias: barras por producto, una por agotarse.
  exampleInventory: (
    <>
      <rect x="64" y="58" width="110" height="12" rx="4" fill={ink.deep} />
      {[230, 180, 34, 140, 205].map((width, row) => (
        <g key={width}>
          <rect x="64" y={90 + row * 29} width="22" height="18" rx="4" fill={ink.deep} />
          <rect x="98" y={90 + row * 29} width="238" height="18" rx="4" fill="#fff" />
          <rect
            x="98"
            y={90 + row * 29}
            width={width}
            height="18"
            rx="4"
            fill={row === 2 ? ink.coral : ink.blue}
          />
        </g>
      ))}
    </>
  )
};

/** Boceto para proyectos sin imagen (o si la imagen remota no carga). */
function Sketch({ id }: { id: Project["id"] }) {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="250" fill={ink.back} />
      <rect x="40" y="32" width="320" height="230" rx="10" fill={ink.pale} />
      {sketches[id]}
    </svg>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const t = useTranslations("Projects");
  const [failed, setFailed] = useState(false);
  const title = t(`items.${project.id}.title`);

  return (
    <article
      className={cx({
        "md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-10": featured
      })}
    >
      <div className="relative aspect-[8/5] overflow-hidden rounded-lg bg-dusk">
        {project.image && !failed ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
            className="object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <Sketch id={project.id} />
        )}
      </div>
      <div className="pt-5">
        {project.isExample && (
          <p className="mb-2 inline-block rounded-full border border-mist px-3 py-0.5 text-sm text-mist">
            {t("example")}
          </p>
        )}
        <h3 className="text-2xl font-semibold leading-snug">{title}</h3>
        <p className="mt-2 max-w-[38rem] leading-relaxed text-mist">
          {t(`items.${project.id}.description`)}
        </p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="link mt-3 inline-flex min-h-[44px] items-center font-semibold"
          >
            {t("visit")}
            <span className="sr-only">: {title}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <section id="projects" className="bg-night py-20 text-white lg:py-28">
      <div className="band">
        <h2 className="heading">{t("title")}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
