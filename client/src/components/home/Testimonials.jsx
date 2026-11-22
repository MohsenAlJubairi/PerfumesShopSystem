import React from 'react';
import { FaQuoteRight } from 'react-icons/fa';
import StarRating from '../common/StarRating';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: 'فيصل الغامدي',
      city: 'الرياض',
      rating: 5,
      comment:
        'تعامل راقي جداً وعطور أصلية 100%. طلبت عطر سوفاج ديور ووصلني خلال يومين بتغليف فاخر وثبات العطر فوق الممتاز. شكراً الجبيري للعطور!',
    },
    {
      id: 2,
      name: 'نورة الشمري',
      city: 'جدة',
      rating: 5,
      comment:
        'عطر كوكو مادموزيل رائع بكل معنى الكلمة، خدمة العملاء سريعين ومتعاونين جداً عبر الواتساب في توضيح المكونات ونصحوني بالعطر المناسب لذوقي.',
    },
    {
      id: 3,
      name: 'تركي العسيري',
      city: 'الدمام',
      rating: 5,
      comment:
        'كريد أفينتوس فخامة لا توصف! تجربة شراء راقية وسريعة. أنصح الجميع بالتعامل معهم لمن يبحث عن عطور أصلية بأسعار منافسة.',
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">شهادات نعتز بها</span>
          <h2 className="section-title">ماذا يقول عملاؤنا عنا</h2>
          <p className="section-subtitle">
            ثقتكم هي سر تميزنا ودافعنا الدائم لتقديم أرقى العطور وأفضل الخدمات
          </p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className="testimonial-card">
              <FaQuoteRight className="quote-icon" />
              <div className="rev-rating">
                <StarRating rating={rev.rating} size={15} showNumber={false} />
              </div>
              <p className="rev-comment">"{rev.comment}"</p>
              <div className="rev-author">
                <div className="author-avatar">{rev.name.charAt(0)}</div>
                <div className="author-details">
                  <h4 className="author-name">{rev.name}</h4>
                  <span className="author-city">{rev.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
