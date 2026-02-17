export type Article = {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: {
    name: string;
  };
};

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export async function getTopHeadlines(
  category: string,
  page: number
): Promise<Article[]> {
  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${page}&pageSize=5&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }

  const data = await response.json();
  return data.articles;
}
