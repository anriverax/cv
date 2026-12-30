"use client";

import { useState } from "react";
import cx from "classnames";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Project, projects } from "@/data/projects";

const ink = { deep: "#1230a0", blue: "#8fb0ff", pale: "#ffffff", coral: "#ffc533", soft: "#e6efff" };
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
          fill={day === 17 ? ink.coral : [3, 8, 12, 22].includes(day) ? ink.blue : ink.soft}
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
          <rect x="98" y={90 + row * 29} width="238" height="18" rx="4" fill={ink.soft} />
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

const backdrops: Record<Project["id"], string> = {
  wedding: "#1b45d1",
  exampleBooking: "#7d6bff",
  exampleInventory: "#17b3c4"
};

/** Boceto para proyectos sin imagen (o si la imagen remota no carga). */
function Sketch({ id }: { id: Project["id"] }) {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="250" fill={backdrops[id]} />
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
      className={cx("overflow-hidden rounded-4xl", {
        "bg-sky md:col-span-2 md:grid md:grid-cols-[1.35fr_1fr] md:items-center": featured,
        "bg-lilac": project.id === "exampleBooking",
        "bg-foam": project.id === "exampleInventory"
      })}
    >
      <div className="relative m-3 aspect-[8/5] overflow-hidden rounded-3xl">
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
      <div className={cx("px-6 pb-8 pt-3", { "md:px-10 md:py-8": featured })}>
        {project.isExample && (
          <p className="mb-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-semibold">
            {t("example")}
          </p>
        )}
        <h3 className={cx("font-bold leading-tight", featured ? "text-3xl sm:text-4xl" : "text-2xl")}>
          {title}
        </h3>
        <p className="mt-3 max-w-[38rem] text-lg leading-relaxed">
          {t(`items.${project.id}.description`)}
        </p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="btn mt-6 bg-cobalt text-white hover:bg-deep"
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
    <section id="projects" className="pb-20 lg:pb-28">
      <div className="band">
        <h2 className="heading text-center">{t("title")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
