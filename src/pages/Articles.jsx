import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { articles } from '../data/mockData';
import ArticleCard from '../components/ArticleCard';

export default function Articles() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="page-container">
      <div className="search-container">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            data-testid="search-input"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" data-testid="search-button" className="search-btn">
            Search
          </button>
        </form>
      </div>
      
      <div className="articles-grid" data-testid="articles-list">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
