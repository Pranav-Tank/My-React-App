import type { Article } from "../api/news";

type Props = {
  article: Article;
};

function NewsCard({ article }: Props) {
  return (
    <div className="card news-card h-100 border-0 shadow">
      <div className="news-image-wrapper">
        <img
          src={article.urlToImage || "/news_image.png"}
          className="card-img-top"
          alt={article.title}
          style={{ objectFit: "cover", height: "180px" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/news_image.png";
          }}
        />
        <span className="news-source badge bg-dark">
          {article.source?.name}
        </span>
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{article.title}</h6>

        {article.description && (
          <p className="card-text text-muted small flex-grow-1">
            {article.description}
          </p>
        )}
        {!article.description && <div className="flex-grow-1"></div>}
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary btn-sm mt-2 align-self-start"
        >
          Read full article →
        </a>
      </div>
    </div>
  );
}

export default NewsCard;
