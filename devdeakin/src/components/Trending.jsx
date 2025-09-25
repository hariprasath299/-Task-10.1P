import ArticleCard from "./ArticleCard.jsx";
import TutorialCard from "./TutorialCard.jsx";

export default function Trending({ type, items, cta }) {
  const Card = type === "article" ? ArticleCard : TutorialCard;

  return (
    <section className="grid-wrap">
      <div className="grid">
        {items.map((it) => (
          <Card key={it.id} item={it} />
        ))}
      </div>

      <div className="center">
        <button className="btn pill">{cta}</button>
      </div>
    </section>
  );
}
