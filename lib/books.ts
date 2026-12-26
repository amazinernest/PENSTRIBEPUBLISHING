import data from "@/data/books.json";
export type Book = { slug: string; title: string; subtitle: string; author: string; genre: string; description: string; kind: string; w: number; h: number; spine: string; featured: boolean };
export const books = data as Book[];
export const featured = books.filter((b) => b.featured);
export const book = (slug: string) => books.find((b) => b.slug === slug)!;
