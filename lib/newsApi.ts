// News API utility functions
// Using NewsAPI.org - Get your free API key at https://newsapi.org/
// Free tier: 100 requests per day

export type NewsArticle = {
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  url: string;
  urlToImage?: string;
};

export type NewsApiResponse = {
  articles: Array<{
    title: string;
    description: string | null;
    source: { name: string };
    publishedAt: string;
    url: string;
    urlToImage: string | null;
  }>;
  status: string;
  totalResults: number;
};

// Format date to readable string
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Just now";
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    if (days === 1) {
      return "Yesterday";
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
      });
    }
  }
}

// Fetch tech news from NewsAPI
export async function fetchTechNews(
  limit: number = 10
): Promise<NewsArticle[]> {
  const apiKey = process.env.NEXT_PUBLIC_NEWS_API_KEY;

  if (!apiKey) {
    console.warn(
      "NEXT_PUBLIC_NEWS_API_KEY not found. Using fallback news data."
    );
    throw new Error(
      "News API key not configured. Please add NEXT_PUBLIC_NEWS_API_KEY to your .env.local file."
    );
  }

  try {
    // Query tech-related keywords
    const query = "programming OR software development OR artificial intelligence OR web development OR cybersecurity OR python OR javascript OR cloud computing";
    
    // NewsAPI free tier works with 'everything' endpoint
    // Note: Free tier only works on localhost, for production you'll need a paid plan
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
      query
    )}&language=en&sortBy=publishedAt&pageSize=${limit}&apiKey=${apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `News API error: ${response.status}`
      );
    }

    const data: NewsApiResponse = await response.json();

    // Transform API response to our format
    const articles: NewsArticle[] = data.articles
      .filter((article) => article.title && article.url) // Filter out incomplete articles
      .map((article) => ({
        title: article.title,
        description: article.description || "",
        source: article.source.name,
        publishedAt: article.publishedAt,
        url: article.url,
        urlToImage: article.urlToImage || undefined,
      }))
      .slice(0, limit);

    return articles;
  } catch (error: any) {
    console.error("Error fetching tech news:", error);
    throw error;
  }
}

const ALL_MOCK_ARTICLES: NewsArticle[] = [
  {
    title: "OpenAI announces new breakthrough in language models",
    description: "The latest iteration shows remarkable reasoning capabilities in complex coding tasks and algorithms.",
    source: "TechCrunch",
    publishedAt: new Date(new Date().getTime() - 2 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news1",
  },
  {
    title: "React team unveils new concurrent rendering features",
    description: "Major performance improvements coming to the popular frontend library.",
    source: "React Blog",
    publishedAt: new Date(new Date().getTime() - 5 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news2",
  },
  {
    title: "Security flaws discovered in popular NPM packages",
    description: "Developers urged to update dependencies as several critical vulnerabilities are found in node_modules.",
    source: "Wired",
    publishedAt: new Date(new Date().getTime() - 8 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news3",
  },
  {
    title: "Python continues to dominate as top programming language",
    description: "Data science, AI boom, and ease of syntax keeps Python at the top of the TIOBE charts.",
    source: "Stack Overflow",
    publishedAt: new Date(new Date().getTime() - 12 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news4",
  },
  {
    title: "New CSS features bring native masonry layouts",
    description: "Web designers celebrate upcoming support for complex grid structures natively without JS libraries.",
    source: "CSS Tricks",
    publishedAt: new Date(new Date().getTime() - 30 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news7",
  },
  {
    title: "Rise of AI coding assistants changes developer workflows",
    description: "Studies show significant productivity gains from adopting AI pairing tools like GitHub Copilot and Cursor.",
    source: "MIT Technology Review",
    publishedAt: new Date(new Date().getTime() - 36 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news8",
  },
  {
    title: "JavaScript Engine V8 receives massive optimization update",
    description: "Google Chrome's JS engine parses abstract syntax trees 30% faster in the latest V8 build.",
    source: "Chromium Blog",
    publishedAt: new Date(new Date().getTime() - 15 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news9",
  },
  {
    title: "The End of Passwords? Passkeys gain major tech adoption",
    description: "Authentication systems across the web are rapidly moving from standard text passwords to secure passkeys.",
    source: "Security Weekly",
    publishedAt: new Date(new Date().getTime() - 40 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news10",
  },
  {
    title: "WebAssembly is reshaping the future of backend services",
    description: "Developers are no longer limiting Wasm to the browser, deploying compiled C++ and Rust to edge workers.",
    source: "Cloud Native Computing",
    publishedAt: new Date(new Date().getTime() - 48 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news11",
  },
  {
    title: "Understanding Server Actions in Next.js 14",
    description: "A deep dive into how server-side mutations are changing the way we write data fetching logic in React.",
    source: "Next.js Conf",
    publishedAt: new Date(new Date().getTime() - 72 * 60 * 60 * 1000).toISOString(),
    url: "https://example.com/news12",
  }
];

// Fallback mock news data (used when API is unavailable)
export function getMockTechNews(): NewsArticle[] {
  // Shuffle the array drastically each time
  const shuffled = [...ALL_MOCK_ARTICLES].sort(() => Math.random() - 0.5);
  // Return the shuffled items
  return shuffled;
}
