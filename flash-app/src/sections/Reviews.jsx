import Reveal from '../components/Reveal';
import { REVIEWS } from '../data/reviews';
import './Reviews.css';

function Stars({ rating }) {
  return (
    <div className="reviews__stars" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          width="20"
          height="20"
          aria-hidden="true"
          focusable="false"
          className={n <= rating ? 'reviews__star reviews__star--on' : 'reviews__star'}
        >
          <path d="M12 2.5l2.94 6.2 6.81.82-5.03 4.67 1.33 6.73L12 17.6l-6.05 3.32 1.33-6.73L2.25 9.52l6.81-.82L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  if (!REVIEWS.length) return null;
  const single = REVIEWS.length === 1;

  return (
    <section id="reviews" className="reviews section--alt" aria-labelledby="reviews-heading">
      <div className="container">
        <Reveal className="section-eyebrow">Reviews</Reveal>
        <Reveal as="h2" delay={80} className="section-heading" id="reviews-heading">
          What customers say.
        </Reveal>

        <div className={single ? 'reviews__grid reviews__grid--single' : 'reviews__grid'}>
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name + i} delay={160 + i * 90} className="reviews__card">
              <figure className="reviews__figure">
                <Stars rating={review.rating} />
                <blockquote className="reviews__quote">
                  <p>&ldquo;{review.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="reviews__by">
                  <span className="reviews__name">{review.name}</span>
                  <span className="reviews__meta">
                    {review.area}
                    {review.context ? ` \u00b7 ${review.context}` : ''}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
