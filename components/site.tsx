import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { experiments, externalLinks, profiles, projects, recentUpdates, releases, type Language } from "@/lib/content";
import { copy, labels, languages, origin, pathFor, profileSchema, publishedSections, type Page, type Section } from "@/lib/site";
import { LocalClock } from "./local-clock";
import { TrackList } from "./soundcloud";
import { VisitCounter } from "./visit-counter";

type Project = (typeof projects)[number];

function AnimatedImage({ file, alt = "", width, height }: {
  file: string;
  alt?: string;
  width: number;
  height: number;
}) {
  return (
    <picture className="animated-image">
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/static/${file}.png`} />
      <Image src={`/static/${file}.gif`} alt={alt} width={width} height={height} />
    </picture>
  );
}

function Panel({ area, title, children }: { area: string; title: string; children: ReactNode }) {
  return (
    <section className={`bevel panel ${area}`} aria-labelledby={`${area}-heading`}>
      <h2 className="window-title" id={`${area}-heading`}>{title}</h2>
      <div className="panel-content">{children}</div>
    </section>
  );
}

function Portrait({ language }: { language: Language }) {
  return (
    <figure className="portrait bevel">
      <Image src="/static/portrait.jpg" alt={copy[language].photo} width={640} height={640} />
    </figure>
  );
}

const sectionCounts: Partial<Record<Page, number>> = {
  projects: projects.length,
  music: releases.length,
  lab: experiments.length,
  links: externalLinks.length,
};

function Shell({ language, page, intro, children }: {
  language: Language;
  page: Page;
  intro?: ReactNode;
  children: ReactNode;
}) {
  const count = sectionCounts[page];

  return (
    <div className="site">
      <a className="skip" href="#content">{copy[language].skip}</a>
      <header className="masthead bevel">
        <Link prefetch={false} href={pathFor(language)} className="identity" aria-label={`i7dtd — ${labels[language].home}`}>
          <AnimatedImage file="i7small" width={76} height={62} />
        </Link>
        <div className="address-bar">
          <span className="location">~/{page === "home" ? "" : labels[language][page]}</span>
          {count !== undefined && (
            <span className="location-count">
              {language === "ru" ? `${count} в папке` : `${count} ${count === 1 ? "item" : "items"}`}
            </span>
          )}
        </div>
        <div className="translation" aria-label={language === "en" ? "Language" : "Язык"}>
          {languages.map((option) => option === language
            ? <span key={option} className="lang-active" aria-current="true">{option.toUpperCase()}</span>
            : <Link key={option} prefetch={false} href={pathFor(option, page)} hrefLang={option} lang={option}>{option.toUpperCase()}</Link>)}
        </div>
      </header>
      {intro}
      <nav className="directory bevel" aria-label={copy[language].folders}>
        <h2 className="window-title">{copy[language].folders}</h2>
        <ul className="folder-list">
          {(["home", ...publishedSections] as const).map((section) => (
            <li key={section}>
              <Link prefetch={false} href={pathFor(language, section)} aria-current={page === section ? "page" : undefined}>
                <span className="folder-icon" aria-hidden="true" />
                <span>{labels[language][section]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
      <footer className="footer bevel">
        <div className="badges" aria-hidden="true">
          <AnimatedImage file="crt" width={63} height={26} />
          <AnimatedImage file="loading" width={66} height={26} />
          <Image src="/static/silly-red.png" alt="" width={55} height={26} />
        </div>
        <VisitCounter label={copy[language].visits} demoLabel={copy[language].visitsDemo} language={language} siteOrigin={origin} />
        <span className="footer-name">i7dtd</span>
        <div className="footer-links">
          {externalLinks.map(({ title, url }) => <a key={url} href={url}>{title}</a>)}
        </div>
      </footer>
    </div>
  );
}

function ProjectEntry({ project, language }: { project: Project; language: Language }) {
  return (
    <article id={project.id} className="project-entry">
      <div className="entry-label">
        <h3><a href={project.url}>{project.title}</a></h3>
        <span className="tag">{project.tech}</span>
      </div>
      <p>{project.description[language]}</p>
      {project.command && <pre className="command"><code>{project.command}</code></pre>}
    </article>
  );
}

function Updates({ language }: { language: Language }) {
  return (
    <Panel area="updates" title={copy[language].updates}>
      <ul className="update-list">
        {recentUpdates(language).map(({ date, category, title, url }) => (
          <li key={`${date}-${category}-${title}`}>
            <time dateTime={date}>{date}</time>
            <span className="tag" lang="en">{category === "projects" ? "code" : category}</span>
            {url ? <Link prefetch={false} href={url}>{title}</Link> : <span>{title}</span>}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function Homepage({ language }: { language: Language }) {
  const words = copy[language];
  const experiment = experiments[0];
  return (
    <Shell language={language} page="home" intro={
      <section className="intro bevel" aria-labelledby="welcome">
        <div className="intro-heading">
          <h1 id="welcome">{words.heading}</h1>
          <LocalClock label={words.localTime} />
        </div>
        <p>{words.intro}</p>
      </section>
    }>
      <main className="home-content" id="content" tabIndex={-1}>
        <Panel area="project" title={words.selected}>
          <ProjectEntry project={projects[0]} language={language} />
        </Panel>
        <Panel area="music" title={words.latest}>
          <TrackList tracks={releases.slice(0, 1)} labels={words} />
          <Link className="more track-more" prefetch={false} href={pathFor(language, "music")}>{words.browseTracks} <span aria-hidden="true">»</span></Link>
        </Panel>
        {experiment && <Panel area="lab" title={labels[language].lab}>
          <h3 lang="en">{experiment.title}</h3>
          <p>{experiment.summary[language]}</p>
          <Link className="more" prefetch={false} href={`${pathFor(language, "lab")}#${experiment.id}`}>{words.experiment} <span aria-hidden="true">»</span></Link>
        </Panel>}
        <Updates language={language} />
      </main>
    </Shell>
  );
}

export function SectionPage({ language, section }: { language: Language; section: Section }) {
  const words = copy[language];
  return (
    <Shell language={language} page={section}>
      <main id="content" tabIndex={-1} className={`bevel inner-page inner-${section}`}>
        <h1 className="window-title">{labels[language][section]}</h1>
        <div className="inner-content">
          {section === "about" && <>
            <div className="about-grid">
              <div className="about-copy"><h2>i7</h2><p>{words.aboutText}</p><p>{words.aboutWork}</p></div>
              <Portrait language={language} />
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema(language)).replace(/</g, "\\u003c") }} />
          </>}
          {section === "projects" && projects.map((project) => <ProjectEntry key={project.id} project={project} language={language} />)}
          {section === "music" && <>
            <TrackList tracks={releases} labels={words} />
            <a className="more track-more" href={`${profiles.soundcloud}/tracks`}>{words.catalogue} <span aria-hidden="true">»</span></a>
          </>}
          {section === "lab" && experiments.map((experiment) => (
            <article id={experiment.id} className="lab-entry" key={experiment.id}>
              <h2 lang="en">{experiment.title}</h2>
              <p>{experiment.summary[language]}</p>
              {(experiment.notes[language] ?? experiment.notes.en ?? experiment.notes.ru ?? []).map((note) => (
                <p key={note} lang={experiment.notes[language] ? language : experiment.notes.en ? "en" : "ru"}>{note}</p>
              ))}
            </article>
          ))}
          {section === "links" && (
            <ul className="external-links">
              {externalLinks.map(({ title, url }) => (
                <li key={url}><a href={url}>{title}</a></li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </Shell>
  );
}
