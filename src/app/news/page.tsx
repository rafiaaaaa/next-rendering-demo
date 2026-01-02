// app/news/page.tsx
export const revalidate = 300;

type NewsArticle = {
  title: string;
  text: string;
  url: string;
  publish_date: string;
  source_country: string;
};

async function getIndonesiaNews(): Promise<NewsArticle[]> {
  const apiKey = process.env.NEXT_PUBLIC_WORLD_NEWS_API_KEY;
  if (!apiKey) throw new Error("WORLD_NEWS_API_KEY missing");

  const res = await fetch(
    "https://api.worldnewsapi.com/top-news?source-country=id&language=id",
    {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch news");
  }
  const news = [];
  const data = await res.json();
  if (!data.top_news || data.top_news.length === 0) {
    return [];
  }
  news.push(...data.top_news?.[0]?.news);
  news.push(...data.top_news?.[1]?.news);
  news.push(...data.top_news?.[2]?.news);
  news.push(...data.top_news?.[3]?.news);
  return news ?? [];
}

export default async function NewsPage() {
  const news = await getIndonesiaNews();

  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Indonesia 10 Top News</h1>
        <p className="text-sm text-gray-500 mt-1">
          Rendering Strategy:{" "}
          <span className="font-medium text-blue-600">
            ISR (revalidate every 5 minutes)
          </span>
        </p>
      </header>
      {news.length === 0 && <p>News not found</p>}
      <ul className="space-y-6">
        {news.map((item, index) => (
          <li
            key={index}
            className="group border border-black rounded-xl shadow-xl p-5 hover:shadow-2xl transition"
          >
            <h2 className="text-lg font-semibold group-hover:underline">
              {item.title}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {new Date(item.publish_date).toLocaleString("id-ID")}
            </p>

            <p className="text-gray-700 mt-3 line-clamp-3">{item.text}</p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sm text-blue-600 hover:underline"
            >
              Read full article →
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
