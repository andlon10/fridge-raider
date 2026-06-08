import Button from '@mui/material/Button';
import { useNavigate } from '@tanstack/react-router';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <section className="panel home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <h2 id="home-title">
            Turn the last few ingredients in your kitchen into a smarter dinner plan
          </h2>
          <p>
            Fridge Raider helps you cook from what you already have, so produce gets used while it
            is still good, forgotten staples turn into real meals, and shopping becomes more
            intentional.
          </p>
          <div className="actions-row home-actions">
            <Button
              variant="contained"
              className="primary"
              onClick={() => navigate({ to: '/builder' })}
            >
              Start with what you have
            </Button>
            <Button
              variant="contained"
              className="ghost"
              onClick={() => navigate({ to: '/history' })}
            >
              Review saved picks
            </Button>
          </div>
        </div>
        <div className="home-hero-aside" aria-label="Sustainability highlights">
          <div className="home-highlight-card home-highlight-card-image accent">
            <img
              className="home-highlight-image"
              src="/ingredients.jpg"
              alt="ingredients"
              aria-hidden="true"
            />
          </div>
          <div className="home-highlight-card">
            <strong>Use ingredients before they expire</strong>
            <span>
              Build recipes around leftovers, soft herbs, half-used jars, and produce that needs
              attention. Because every ingredient deserves a chance to shine, especially those that
              are often overlooked.{' '}
            </span>
          </div>
        </div>
      </section>

      <section className="home-principles" aria-label="Core sustainability principles">
        <article className="panel principle-card">
          <p className="principle-kicker">Use what you have</p>
          <h3>Ingredient-first planning</h3>
          <p>Start from the fridge and pantry instead of starting from a shopping list.</p>
        </article>
        <article className="panel principle-card">
          <p className="principle-kicker">Reduce unnecessary waste</p>
          <h3>Smarter ingredient rotation</h3>
          <p>
            Give fragile produce, leftovers, and open containers a clear path into your next meal.
          </p>
        </article>
        <article className="panel principle-card">
          <p className="principle-kicker">Build repeatable habits</p>
          <h3>Learn from saved history</h3>
          <p>
            Track what worked so the same staples lead to better, faster, lower-waste decisions over
            time.
          </p>
        </article>
      </section>
    </>
  );
}
