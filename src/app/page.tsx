"use client";
import React, { useEffect, useState } from 'react';

// Types define karna achi practice hai
interface Article {
  id: number;
  attributes: {
    title: string;
    description: string;
    slug: string;
    cover: {
      data: {
        attributes: {
          url: string;
        };
      };
    };
  };
}

const Page = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const STRAPI_URL = "http://localhost:1337";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${STRAPI_URL}/api/articles?populate=*`);
        const result = await response.json();
        setArticles(result.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-12">
          My Strapi <span className="text-blue-600">Articles</span>
        </h1>

        {articles.length === 0 ? (
          <p className="text-center text-gray-500">No articles found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           
          {articles.map((article) => {
  // Safe destructuring using Optional Chaining
  // Agar attributes nahi milega to ye khali object {} le lega aur error nahi aayega
  const title = article.attributes?.title || article.title || "No Title";
  const description = article.attributes?.description || article.description || "No Description";
  
  // Image URL logic ko bhi safe banayein
  const coverData = article.attributes?.cover?.data || article.cover;
  const imageUrl = coverData?.attributes?.url || coverData?.url
    ? `${STRAPI_URL}${coverData?.attributes?.url || coverData?.url}`
    : "https://via.placeholder.com/400x250";

  return (
    <div key={article.id} className="bg-white rounded-xl shadow-md overflow-hidden...">
      {/* ... baki UI ka code ... */}
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
})}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;