export type Language = "en" | "ru";
export type LocalizedText = Record<Language, string>;
type Entry = { id: string; title: string; date?: string };
type Project = Entry & { tech: string; description: LocalizedText; url: string; command?: string };
export type Release = Entry & { url: string };
type Notes = { en: string[]; ru?: string[] } | { en?: string[]; ru: string[] };
type Experiment = Entry & { summary: LocalizedText; notes: Notes };
type Update = { date: string; category: "projects" | "music" | "lab" | "site"; title: LocalizedText; url?: string };

export const profiles = {
  github: "https://github.com/i7dtd",
  soundcloud: "https://soundcloud.com/i7dtd",
};

export const externalLinks = [
  { title: "SoundCloud", url: profiles.soundcloud },
  { title: "GitHub", url: profiles.github },
  { title: "Telegram", url: "https://t.me/i7dtd" },
  { title: "Discord", url: "https://discord.gg/sApXE7Dv" },
];

export const projects: Project[] = [
  {
    id: "greppy",
    title: "greppy",
    tech: "C / POSIX",
    description: {
      en: "A command-line tool that finds lines matching regular expressions in text files.",
      ru: "Консольная утилита для поиска строк по регулярным выражениям в текстовых файлах.",
    },
    url: "https://github.com/i7dtd/greppy",
    command: "greppy -in 'error' notes.txt",
  },
  {
    id: "todog",
    title: "todog",
    tech: "Go / CLI",
    description: {
      en: "A terminal task list with local JSON storage.",
      ru: "Список задач в терминале с локальным хранением в JSON.",
    },
    url: "https://github.com/i7dtd/todog",
  },
  {
    id: "snake",
    title: "snake",
    tech: "C / ncurses",
    description: {
      en: "Snake for the terminal, built with C and ncurses.",
      ru: "«Змейка» для терминала на C и ncurses.",
    },
    url: "https://github.com/i7dtd/snake",
  },
];

export const releases: Release[] = [
  { id: "winter2026", title: "Зима#2026 | cl6udly", date: "2026-12-03", url: "https://soundcloud.com/i7dtd/winter2026" },
  { id: "emergence", title: "На Эмерджентности | deś michel", date: "2026-11-14", url: "https://soundcloud.com/i7dtd/emergence" },
  { id: "mnogie_da", title: "Многие Найдут Тут СЕБЯ ## koreatyvs", date: "2026-10-18", url: "https://soundcloud.com/i7dtd/mnogie_da" },
  { id: "jsgraduated", title: "Geeked2x — js graduated ## i7dtd", date: "2026-10-01", url: "https://soundcloud.com/i7dtd/jsgraduated" },
  { id: "seprember1820", title: "Сентябррь 18-20 ## sur6ery", date: "2026-09-17", url: "https://soundcloud.com/i7dtd/seprember1820" },
  { id: "candoit", title: "Ты можешь ЭТО ## sl23g", date: "2026-07-27", url: "https://soundcloud.com/i7dtd/candoit" },
  { id: "kazantip", title: "каZaнтип ##", date: "2026-07-21", url: "https://soundcloud.com/i7dtd/kazantip" },
  { id: "ggrrrshr", title: "ГГРРРШЩР ## 8L3N29 (EN)", date: "2026-06-25", url: "https://soundcloud.com/i7dtd/ggrrrshr" },
  { id: "prognoz_pogodi", title: "ПрогнозПогоды (ПП) ## очевидно чье", date: "2026-06-09", url: "https://soundcloud.com/i7dtd/prognoz_pogodi" },
  { id: "x01", title: "x01 ## рхм0900", date: "2026-05-15", url: "https://soundcloud.com/i7dtd/x01" },
];

export const experiments: Experiment[] = [];

const manualUpdates: Update[] = [
  {
    date: "2026-12-06",
    category: "site",
    title: { en: "Directory redesign", ru: "Редизайн Directory" },
  },
];

export function recentUpdates(language: Language) {
  const sources = [
    { category: "projects", entries: projects },
    { category: "music", entries: releases },
    { category: "lab", entries: experiments },
  ] as const;

  const entries = sources.flatMap(({ category, entries }) =>
    entries.flatMap(({ id, title, date }): Update[] =>
      date ? [{ date, category, title: { en: title, ru: title }, url: `/${category}/#${id}` }] : [],
    ),
  );

  return [...entries, ...manualUpdates]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(({ title, url, ...entry }) => ({
      ...entry,
      title: title[language],
      url: url && language === "ru" ? `/ru${url}` : url,
    }));
}
