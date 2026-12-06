import type { Metadata } from "next";
import { experiments, profiles, type Language } from "./content";

export const origin = "https://i7dtd.github.io";
export const languages = ["en", "ru"] as const;
export type Page = "home" | "about" | "projects" | "lab" | "music" | "links";
export type Section = Exclude<Page, "home">;

const sections: Section[] = ["about", "projects", "lab", "music", "links"];
export const publishedSections = sections.filter((section) => section !== "lab" || experiments.length > 0);

export const labels = {
  en: { home: "home", about: "about", projects: "projects", lab: "lab", music: "music", links: "links" },
  ru: { home: "главная", about: "об авторе", projects: "проекты", lab: "лаб", music: "музыка", links: "ссылки" },
};

export const copy = {
  en: {
    descriptions: {
      home: "Personal homepage of i7 (i7dtd): software, music, electronics, AI and digital experiments.",
      about: "About i7 and the interests behind this website.",
      projects: "Software by i7: command-line tools and terminal experiments.",
      lab: "Notes on how things were made or tested.",
      music: "Listen to music released by i7 on SoundCloud.",
      links: "Find i7 on SoundCloud and GitHub.",
    },
    heading: "Hi, I’m i7.",
    localTime: "Local time",
    visits: "Visits",
    visitsDemo: "Visits · demo",
    intro: "I write software, make music and experiment with electronics and digital art. I’m interested in AI and computer security.",
    aboutText: "I’m i7. I use i7dtd on GitHub and SoundCloud.",
    aboutWork: "I write software, explore computer security and AI, and tinker with electronics. I also make music and experiment with digital art.",
    folders: "Directory",
    selected: "Selected project",
    experiment: "Read the notes",
    updates: "Recent updates",
    latest: "Latest track",
    catalogue: "All tracks on SoundCloud",
    browseTracks: "Track list",
    skip: "Skip to content",
    photo: "Photo of i7",
    load: "Load player",
    hide: "Hide player",
    open: "SoundCloud",
  },
  ru: {
    descriptions: {
      home: "Личный сайт i7 (i7dtd): программы, музыка, электроника, ИИ и цифровые эксперименты.",
      about: "Об i7 и о том, чем я занимаюсь.",
      projects: "Программы i7: консольные утилиты и эксперименты для терминала.",
      lab: "Заметки о том, как что-то сделано или проверено.",
      music: "Музыка i7 на SoundCloud.",
      links: "Профили i7 на SoundCloud и GitHub.",
    },
    heading: "Привет, я i7.",
    localTime: "Местное время",
    visits: "Визиты",
    visitsDemo: "Визиты · демо",
    intro: "Пишу программы, делаю музыку и экспериментирую с электроникой и цифровым искусством. Интересуюсь ИИ и компьютерной безопасностью.",
    aboutText: "Я i7. В GitHub и SoundCloud меня можно найти под именем i7dtd.",
    aboutWork: "Пишу программы, изучаю компьютерную безопасность и ИИ, экспериментирую с электроникой. Ещё записываю музыку и занимаюсь цифровым искусством.",
    folders: "Папки",
    selected: "Выбранный проект",
    experiment: "Читать заметку",
    updates: "Последние обновления",
    latest: "Последний трек",
    catalogue: "Все треки на SoundCloud",
    browseTracks: "Список треков",
    skip: "К содержанию",
    photo: "Фотография i7",
    load: "Загрузить плеер",
    hide: "Скрыть плеер",
    open: "SoundCloud",
  },
};

export function pathFor(language: Language, page: Page = "home") {
  return `${language === "ru" ? "/ru" : ""}/${page === "home" ? "" : `${page}/`}`;
}

export function alternateUrls(page: Page) {
  return {
    en: origin + pathFor("en", page),
    ru: origin + pathFor("ru", page),
    "x-default": origin + pathFor("en", page),
  };
}

export function pageMetadata(language: Language, page: Page): Metadata {
  const title = page === "home" ? "i7dtd — i7" : `${labels[language][page]} / i7dtd`;
  const description = copy[language].descriptions[page];
  const canonical = origin + pathFor(language, page);
  return {
    title,
    description,
    icons: { icon: "/static/i7small.png" },
    alternates: { canonical, languages: alternateUrls(page) },
    openGraph: {
      title, description, url: canonical, siteName: "i7dtd",
      type: page === "about" ? "profile" : "website",
      locale: language === "en" ? "en_US" : "ru_RU",
      alternateLocale: [language === "en" ? "ru_RU" : "en_US"],
      images: [{ url: origin + "/static/share.png", width: 1200, height: 630, alt: "i7" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [origin + "/static/share.png"] },
  };
}

export function profileSchema(language: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: origin + pathFor(language, "about"),
    inLanguage: language,
    mainEntity: {
      "@type": "Person",
      "@id": origin + "/about/#i7",
      name: "i7",
      alternateName: "i7dtd",
      identifier: "i7dtd",
      description: copy[language].intro,
      url: origin + "/",
      image: origin + "/static/portrait.jpg",
      sameAs: [profiles.github, profiles.soundcloud],
    },
  };
}
