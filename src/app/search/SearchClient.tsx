"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Result = {
  id: number;
  title: string;
  text: string;
  image?: string;
  author?: string;
  publish_date?: string;
  url?: string;
  source_country?: string;
};

export default function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";

  const [rawQuery, setRawQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const fetchSearch = async () => {
      try {
        setLoading(true);
        const apiKey = process.env.NEXT_PUBLIC_WORLD_NEWS_API_KEY;

        const res = await fetch(
          `https://api.worldnewsapi.com/search-news?text=${query}`,
          {
            headers: {
              "Content-Type": "application/json",
              "x-api-key": apiKey!,
            },
          }
        );

        const data = await res.json();
        setResults(data.news ?? []);
      } catch (err) {
        console.error(err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSearch();
  }, [query]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="bg-white rounded-xl shadow p-4 flex gap-2">
          <input
            type="search"
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && rawQuery.trim()) {
                router.push(`/search?q=${encodeURIComponent(rawQuery)}`);
              }
            }}
            placeholder="Search news..."
            className="flex-1 border rounded-md px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() =>
              rawQuery.trim() &&
              router.push(`/search?q=${encodeURIComponent(rawQuery)}`)
            }
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
        {query && (
          <h1 className="text-lg text-slate-600">
            Results for{" "}
            <span className="font-semibold text-slate-900">“{query}”</span>
          </h1>
        )}

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 bg-slate-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && query && results.length === 0 && (
          <div className="text-center text-slate-500 py-12">
            <p className="text-lg font-medium">No results found</p>
            <p className="text-sm">Try another keyword</p>
          </div>
        )}

        <ul className="grid grid-cols-2 gap-6 auto-rows-fr">
          {results.map((item) => (
            <li
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              {/* Image */}
              {item.image && (
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-5 space-y-3">
                <div className="text-xs text-slate-500 flex flex-wrap gap-2">
                  {item.author && <span>✍️ {item.author}</span>}
                  {item.publish_date && (
                    <span>
                      🕒 {new Date(item.publish_date).toLocaleDateString()}
                    </span>
                  )}
                  {item.source_country && (
                    <span className="uppercase">🌍 {item.source_country}</span>
                  )}
                </div>
                <h2 className="text-lg font-semibold text-slate-900 leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 line-clamp-4">
                  {item.text}
                </p>
                {item.url && (
                  <div className="pt-3">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 font-medium hover:underline"
                    >
                      Read full article →
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
