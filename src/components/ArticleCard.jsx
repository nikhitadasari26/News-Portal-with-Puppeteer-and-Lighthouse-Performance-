import { Link } from 'react-router-dom';

export default function ArticleCard({ article }) {
  return (
    <article className="article-card" data-testid={`article-card-${article.id}`}>
      <img 
        src={article.imageUrl} 
        alt={article.title} 
        loading="lazy" 
        className="article-card-image"
        width="800"
        height="400"
      />
      <div className="article-card-content">
        <h2 data-testid={`article-title-${article.id}`}>{article.title}</h2>
        <p data-testid={`article-excerpt-${article.id}`}>{article.excerpt}</p>
        <Link to={`/article/${article.id}`} data-testid={`article-link-${article.id}`} className="read-more-btn">
          Read more
        </Link>
      </div>
    </article>
  );
}
