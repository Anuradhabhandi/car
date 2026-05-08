const featuredDishes = [
  { name: 'Truffle Pasta', price: '$18', description: 'Handmade pasta with wild mushroom cream.' },
  { name: 'Dragon Roll', price: '$14', description: 'Fresh sushi roll with avocado and eel.' },
  { name: 'Citrus Salmon Bowl', price: '$16', description: 'Grilled salmon, quinoa, and citrus greens.' },
];

const testimonials = [
  { name: 'Sofia', text: 'The best flavors in town. Every bite feels crafted with love!' },
  { name: 'Liam', text: 'Fast delivery and gorgeous presentation. Highly recommend.' },
];

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <h1>Foodie Haven</h1>
          <button className="btn">Order Now</button>
        </nav>
        <div className="hero-content">
          <p className="tag">Fresh, Fast, Flavorful</p>
          <h2>Delicious meals delivered to your door</h2>
          <p>Explore chef-crafted dishes made with locally sourced ingredients.</p>
        </div>
      </header>

      <main>
        <section className="section">
          <h3>Featured Dishes</h3>
          <div className="card-grid">
            {featuredDishes.map((dish) => (
              <article key={dish.name} className="card">
                <h4>{dish.name}</h4>
                <p>{dish.description}</p>
                <span>{dish.price}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h3>What Customers Say</h3>
          <div className="card-grid">
            {testimonials.map((review) => (
              <article key={review.name} className="card testimonial">
                <p>“{review.text}”</p>
                <span>- {review.name}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
