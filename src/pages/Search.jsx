import { useLocation, Link } from 'react-router-dom';
import { useMemo } from 'react';
import { articles } from '../data/mockData';
import ArticleCard from '../components/ArticleCard';

export default function Search() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get('q') || '';

  const results = useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    return articles.filter(a => 
      a.title.toLowerCase().includes(lowerQuery) || 
      a.excerpt.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  return (
    <div className="page-container">
      <Link to="/articles" className="back-link">&larr; Back to Articles</Link>
      
      <div className="search-header">
        <h1>Search Results</h1>
        <p>
          Showing results for: <strong data-testid="search-query-display">{query}</strong>
        </p>
        <p data-testid="results-count">Found {results.length} results</p>
      </div>

      <div className="articles-grid" data-testid="search-results-list">
        {results.length > 0 ? (
          results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        ) : (
          <p>No articles found matching your query.</p>
        )}
      </div>
    </div>
  );
}
