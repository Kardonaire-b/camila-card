const chapters = [
    '#forest', '#forest/study', '#forest/atelier', '#forest/oak',
    '#forest/reply', '#forest/windows', '#forest/confession', '#forest/journey', '#forest/reading',
    '#forest/answer', '#forest/tower', '#forest/beam', '#forest/glow', '#forest/paws',
    '#forest/cups', '#forest/ending',
] as const;
export const pagesPerChapter = 4;

export function firstPage(hash: string) {
    return chapters.findIndex(entry => entry === hash) * pagesPerChapter;
}

export function chapterHash(step: number) {
    return chapters[Math.floor(step / pagesPerChapter)];
}
