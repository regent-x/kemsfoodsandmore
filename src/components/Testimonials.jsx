import React from "react";
import { testimonials } from "../data/testimonials";
import "./testimonials.css";

export default function Testimonials() {
  // defensive: ensure testimonials is an array
  const items = Array.isArray(testimonials) ? testimonials : [];

  if (items.length === 0) {
    return (
      <section className="testimonials container" aria-label="Customer testimonials">
        <h2>What Our Customers Say</h2>
        <p className="muted">No reviews yet — be the first to leave a review!</p>
      </section>
    );
  }

  return (
    <section className="testimonials container" aria-label="Customer testimonials">
      <h2>What Our Customers Say</h2>

      <div className="test-row" role="list">
        {items.map((t, i) => {
          const key = t.id ?? `testimonial-${i}`;
          const alt = t.name ? `Photo of ${t.name}` : "Customer photo";
          const stars = Number(t.rating) || 0;

          return (
            <article className="test-card card" key={key} role="listitem">
              <div className="test-card-top">
                <img
                  src={t.avatar}
                  alt={alt}
                  className="test-avatar"
                  loading="lazy"
                />
                <div className="test-meta">
                  <strong className="test-name">{t.name}</strong>
                  <div className="test-rating" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className={idx < stars ? "star on" : "star"}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="test-text">{t.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
