export default function ArticleCard({ item }) {
  return (
    <article className="card">
      <img src={item.img} alt={`${item.title} image`} />
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-desc">{item.desc}</p>
        <div className="card-meta">
          <span>⭐ {item.rating}</span>
          <span className="muted">Author’s name: {item.author}</span>
        </div>
      </div>
    </article>
  );
}
