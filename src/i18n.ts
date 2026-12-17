export const langs = ['id', 'en'] as const;
export type Lang = (typeof langs)[number];