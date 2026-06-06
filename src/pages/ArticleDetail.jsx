import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/mockData';

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));

  if (!article) {
    return <div className="page-container">Article not found.</div>;
  }

  return (
    <div className="page-container article-detail-container">
      <Link to="/articles" data-testid="back-to-articles" className="back-link">
        &larr; Back to Articles
      </Link>
      
      <article className="article-detail">
        <h1 data-testid="article-title">{article.title}</h1>
        <div className="article-meta">
          <span data-testid="article-author">By {article.author}</span>
          <span data-testid="article-date"> on {article.date}</span>
        </div>
        
        <div className="featured-image-container">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            data-testid="article-featured-image"
            className="featured-image"
            width="800"
            height="400"
          />
        </div>
        
        <div 
          className="article-content" 
          data-testid="article-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </div>
  );
}
