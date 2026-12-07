import React, { useState } from 'react';
import { MainLayout } from '../../layouts';
import { SITE_CONFIG } from '../../config';
import './LandingPage.scss';

const TRUST_PILLARS = [
  { id: 'crafted', label: 'Expertly Crafted Content' },
  { id: 'global', label: 'Global Reach Worldwide' },
  { id: 'quality', label: 'Trusted Quality & Insights' },
  { id: 'partner', label: 'A Partner in Your Learning Journey' },
];

const FEATURED_HIGHLIGHTS = [
  'ATS-Friendly Guidance',
  'Practical Templates',
  'AI Prompts',
  'Job Search Strategy',
  'LinkedIn Tips',
  '7-Day Action Plan',
];

const LEARNING_OUTCOMES = [
  'Understand how modern resumes are read.',
  'Choose the right resume structure.',
  'Build your resume step by step.',
  'Turn everyday duties into meaningful achievements.',
  'Make your resume more ATS-friendly.',
  'Use AI tools as your resume assistant.',
  'Improve your LinkedIn profile.',
  'Prepare for job interviews.',
  'Apply strategically to relevant opportunities.',
];

const INCLUDED_ITEMS = [
  {
    number: '01',
    title: '10 practical chapters.',
    detail:
      'Step-by-step lessons taking you from a blank page to a clear, compelling resume.',
  },
  {
    number: '02',
    title: 'Complete resume examples.',
    detail:
      'Practical models illustrating how everyday responsibilities become measurable achievements.',
  },
  {
    number: '03',
    title: 'Ready-to-use AI prompts.',
    detail:
      'Proven prompts to refine bullet points, align keywords, and speed up tailoring.',
  },
  {
    number: '04',
    title: 'Resume templates.',
    detail:
      'Clean, ATS-readable resume structures designed for instant recruiter scanning.',
  },
  {
    number: '05',
    title: 'Practical exercises and checklists.',
    detail:
      'Guided worksheets and review checklists so you can audit every section with confidence.',
  },
  {
    number: '06',
    title: 'A 7-day action plan.',
    detail:
      'A focused one-week roadmap covering your resume, LinkedIn profile, and job applications.',
  },
];

const CATALOG_BOOKS = [
  {
    id: 'resume-that-gets-noticed',
    title: SITE_CONFIG.books.resumeThatGetsNoticed.title,
    subtitle: 'Build a Resume That Shows Your Real Value.',
    author: 'Bipin Kumar',
    category: 'Career & Job Search',
    status: 'Available Now',
    coverImage: SITE_CONFIG.books.resumeThatGetsNoticed.coverImage,
    channels: ['eBook Only', 'Our Website', 'Amazon Kindle'],
    synopsis:
      'A practical, step-by-step guide designed to help job seekers build professional resumes, highlight their achievements, improve ATS readability, and prepare for their next career opportunity.',
  },
];

function PillarIcon({ id }) {
  switch (id) {
    case 'crafted':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21.5V5.5Zm20 0A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z" />
        </svg>
      );
    case 'global':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'quality':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 4h12l4 5-10 12L2 9l4-5Z" />
          <path d="M2 9h20M8.5 4 12 21l3.5-17" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-7-4.35-9.5-8.5C.6 9.3 2.5 5 6.5 5c2.2 0 4 1.2 5.5 3 1.5-1.8 3.3-3 5.5-3 4 0 5.9 4.3 4 7.5C19 16.65 12 21 12 21Z" />
        </svg>
      );
  }
}

function LandingPage() {
  const [email, setEmail] = useState('');
  const [notifySuccess, setNotifySuccess] = useState(false);
  const {
    amazonUrl,
    currencySymbol,
    regularPrice,
    offerPrice,
    offerLabel,
    formatOnlyLabel,
  } = SITE_CONFIG.books.resumeThatGetsNoticed;

  const formattedOfferPrice = `${currencySymbol}${offerPrice}`;
  const formattedRegularPrice = `${currencySymbol}${regularPrice}`;

  const handleNotifySubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }
    setNotifySuccess(true);
    setEmail('');
  };

  return (
    <MainLayout headerProps={{ ctaLabel: `Get eBook · ${formattedOfferPrice}` }}>
      <div className="landing-page">
        <section className="hero">
          <div className="hero__backdrop" aria-hidden="true">
            <img
              className="hero__backdrop-img"
              src="/hero-desk-bg.jpg"
              alt=""
            />
            <div className="hero__backdrop-scrim" />
          </div>

          <div className="container hero__grid">
            <div className="hero__content">
              <span className="eyebrow hero__eyebrow">JERVIX PUBLICATIONS</span>
              <h1 className="hero__title">
                Stories, Ideas &amp; Tools for Your{' '}
                <span className="hero__title-accent">Next Chapter.</span>
              </h1>
              <p className="hero__description">
                Discover practical books designed to help you learn, grow, and
                move forward.
              </p>

              <div className="hero__actions">
                <a href="#featured-book" className="btn btn--primary">
                  Explore Our Books &rarr;
                </a>
                <a href="#our-story" className="btn btn--outline-play">
                  <span className="btn__play-badge" aria-hidden="true">
                    &#9654;
                  </span>
                  Our Story &amp; Purpose
                </a>
              </div>
            </div>

            <div className="hero__showcase">
              <div className="hero__book-mockup">
                <img
                  className="hero__book-image"
                  src={SITE_CONFIG.books.resumeThatGetsNoticed.coverImage}
                  alt="The Resume That Gets Noticed book"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Publishing strengths">
          <div className="container trust-strip__grid">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.id} className="trust-strip__item">
                <span className="trust-strip__icon">
                  <PillarIcon id={pillar.id} />
                </span>
                <span className="trust-strip__label">{pillar.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="featured-book" className="featured-book">
          <div className="featured-book__backdrop" aria-hidden="true">
            <img
              className="featured-book__backdrop-img"
              src="/about-jervix.jpg"
              alt=""
            />
            <div className="featured-book__backdrop-scrim" />
          </div>

          <div className="container featured-book__grid">
            <div className="featured-book__media">
              <div className="featured-book__halo" aria-hidden="true" />
              <img
                className="featured-book__image"
                src={SITE_CONFIG.books.resumeThatGetsNoticed.featuredImage}
                alt="The Resume That Gets Noticed featured eBook preview"
              />
            </div>

            <div className="featured-book__content">
              <span className="featured-book__badge">
                FEATURED EBOOK &middot; {offerLabel}
              </span>
              <h2 className="featured-book__title">
                The Resume That Gets Noticed
              </h2>
              <p className="featured-book__byline">
                <strong>By Bipin Kumar</strong>{' '}
                <span aria-hidden="true">|</span> Published by Jervix
                Publications <span aria-hidden="true">|</span>{' '}
                <strong>{formatOnlyLabel}</strong>
              </p>

              <p className="featured-book__highlight">
                Build a Resume That Shows Your Real Value. Master ATS-friendly
                resumes, use AI to stand out, and get ready for your next
                interview.
              </p>

              <p className="featured-book__description">
                You have the skills. You have worked hard. But is your resume
                communicating your value clearly enough? Whether you&apos;re
                applying for your first job or looking for your next career
                move, this practical step-by-step guide gives you examples,
                exercises, and tools to improve your job search.
              </p>

              <ul className="featured-book__checklist">
                {FEATURED_HIGHLIGHTS.map((point) => (
                  <li key={point} className="featured-book__check-item">
                    <span
                      className="featured-book__check-icon"
                      aria-hidden="true"
                    >
                      &#10003;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="price-tag" aria-label="eBook launch offer pricing">
                <span className="price-tag__offer">{formattedOfferPrice}</span>
                <span className="price-tag__regular">
                  <s>{formattedRegularPrice}</s>
                </span>
                <span className="price-tag__badge">
                  Save {currencySymbol}
                  {regularPrice - offerPrice} &middot; {formatOnlyLabel}
                </span>
              </div>

              <div className="featured-book__actions">
                <a href="#buy-now" className="btn btn--primary">
                  Get eBook for {formattedOfferPrice} &rarr;
                </a>
                <a
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  Buy Kindle eBook on Amazon
                </a>
              </div>
            </div>

            <aside className="featured-book__aside" aria-hidden="true">
              <div className="featured-book__note-wrap">
                <p className="featured-book__script-note">
                  Your next career opportunity starts with a better resume.
                </p>
                <svg
                  className="featured-book__note-underline"
                  viewBox="0 0 180 18"
                  fill="none"
                >
                  <path
                    d="M4 13C46 6 112 3 176 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </aside>
          </div>
        </section>

        <section
          id="our-story"
          className="section brand-story"
          aria-labelledby="brand-story-heading"
        >
          <div className="container">
            <div className="brand-story__intro">
              <div className="brand-story__philosophy">
                <span className="eyebrow">OUR PHILOSOPHY</span>
                <h2
                  id="brand-story-heading"
                  className="section__title brand-story__headline"
                >
                  More Than Books. A Purpose to Empower.
                </h2>
                <p className="brand-story__lead">
                  We believe knowledge should do more than inform. It should
                  inspire action, build confidence and open new possibilities.
                </p>
                <p className="brand-story__text">
                  At Jervix Publications, every book begins with a purpose: to
                  make knowledge practical, meaningful and accessible.
                </p>
              </div>

              <div className="brand-story__motto-card">
                <span className="brand-story__motto-label">OUR MOTTO</span>
                <p className="brand-story__motto">
                  &ldquo;{SITE_CONFIG.motto}&rdquo;
                </p>

                <div className="brand-story__pillars">
                  <div className="brand-story__pillar">
                    <h3 className="brand-story__pillar-title">Our Mission</h3>
                    <p className="brand-story__pillar-text">
                      To publish useful knowledge that helps people learn, grow
                      and create better opportunities.
                    </p>
                  </div>
                  <div className="brand-story__pillar">
                    <h3 className="brand-story__pillar-title">Our Vision</h3>
                    <p className="brand-story__pillar-text">
                      To become a trusted global publishing brand, creating
                      meaningful books for readers at every stage of life.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="brand-story__journey">
              <div className="brand-story__origin">
                <span className="brand-story__step-tag">
                  01 &middot; WHY WE STARTED
                </span>
                <h3 className="brand-story__subheadline">
                  Every Big Journey Starts with One Meaningful Step.
                </h3>
                <p className="brand-story__text">
                  We started with a simple goal &mdash; to publish books that
                  help people solve real challenges and move forward in life.
                </p>
                <p className="brand-story__text">
                  Our first step begins with something millions of people face:
                  presenting their skills and finding the right career
                  opportunities.
                </p>
              </div>

              <div className="brand-story__connector" aria-hidden="true">
                <span className="brand-story__connector-line" />
                <span className="brand-story__connector-dot">&rarr;</span>
              </div>

              <div className="brand-story__debut">
                <div className="brand-story__debut-media">
                  <img
                    className="brand-story__debut-cover"
                    src={SITE_CONFIG.books.resumeThatGetsNoticed.coverImage}
                    alt="The Resume That Gets Noticed original book cover"
                  />
                </div>
                <div className="brand-story__debut-body">
                  <span className="brand-story__step-tag">
                    02 &middot; OUR FIRST PUBLICATION
                  </span>
                  <h3 className="brand-story__book-title">
                    The Resume That Gets Noticed
                  </h3>
                  <p className="brand-story__book-tagline">
                    Your Skills Deserve to Be Noticed.
                  </p>
                  <p className="brand-story__text">
                    A practical guide to building ATS-friendly resumes, using AI
                    effectively and preparing for the next career opportunity.
                  </p>
                  <p className="brand-story__text">
                    This is where our publishing journey begins &mdash; with
                    practical knowledge that readers can put into action.
                  </p>
                  <a href="#featured-book" className="btn btn--primary">
                    Explore Our First Book &rarr;
                  </a>
                </div>
              </div>
            </div>

            <div className="brand-story__closing">
              <h3 className="brand-story__closing-title">
                One Book at a Time. One Step Forward.
              </h3>
              <p className="brand-story__closing-text">
                Our journey has just begun. We&apos;re here to make every
                publication count.
              </p>
              <div className="brand-story__signoff">
                <img
                  className="brand-story__logo"
                  src={SITE_CONFIG.logoSrc}
                  alt="Jervix Publications"
                />
                <div className="brand-story__signoff-meta">
                  <span className="brand-story__brand-name">
                    JERVIX PUBLICATIONS
                  </span>
                  <span className="brand-story__closing-motto">
                    {SITE_CONFIG.motto}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="what-youll-learn" className="section learn">
          <div className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">INSIDE THE BOOK</span>
                <h2 className="section__title">What You&apos;ll Learn</h2>
              </div>
              <p className="section__lead">
                Step-by-step guidance designed to help you communicate your real
                value across resumes, ATS filters, LinkedIn, and interviews.
              </p>
            </div>

            <ol className="learn__grid">
              {LEARNING_OUTCOMES.map((item, index) => (
                <li key={item} className="learn__item">
                  <span className="learn__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="learn__text">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="whats-included" className="section included">
          <div className="container">
            <div className="section__header section__header--inverse">
              <div>
                <span className="eyebrow eyebrow--light">COMPLETE TOOLKIT</span>
                <h2 className="section__title">What&apos;s Included</h2>
              </div>
              <p className="section__lead">
                Practical tools, AI prompts, templates, and a 7-day execution
                plan ready for immediate application.
              </p>
            </div>

            <div className="included__grid">
              {INCLUDED_ITEMS.map((item) => (
                <article key={item.number} className="included__card">
                  <span className="included__number">{item.number}</span>
                  <h3 className="included__title">{item.title}</h3>
                  <p className="included__detail">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="catalog" className="section catalog">
          <div className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">JERVIX PUBLICATIONS CATALOG</span>
                <h2 className="section__title">Published &amp; Upcoming Books</h2>
              </div>
              <p className="section__lead">
                Our debut publication is available on Amazon Kindle and our
                website &mdash; with more practical books joining our catalog
                soon.
              </p>
            </div>

            <div className="catalog__grid">
              {CATALOG_BOOKS.map((book) => (
                <article key={book.id} className="book-card book-card--featured">
                  <div className="book-card__media">
                    <img
                      className="book-card__image"
                      src={book.coverImage}
                      alt={`${book.title} cover`}
                    />
                  </div>

                  <div className="book-card__body">
                    <div className="book-card__meta">
                      <span className="book-card__genre">{book.category}</span>
                      <span className="book-card__status">{book.status}</span>
                    </div>
                    <h3 className="book-card__title">{book.title}</h3>
                    <p className="book-card__subtitle">
                      By {book.author} &middot; {book.subtitle}
                    </p>
                    <p className="book-card__synopsis">{book.synopsis}</p>

                    <div className="book-card__formats">
                      {book.channels.map((channel) => (
                        <span key={channel} className="book-card__format-chip">
                          {channel}
                        </span>
                      ))}
                    </div>

                    <div className="price-tag price-tag--compact">
                      <span className="price-tag__offer">
                        {formattedOfferPrice}
                      </span>
                      <span className="price-tag__regular">
                        <s>{formattedRegularPrice}</s>
                      </span>
                      <span className="price-tag__badge">
                        {formatOnlyLabel}
                      </span>
                    </div>

                    <div className="book-card__actions">
                      <a href="#buy-now" className="btn btn--primary">
                        Get eBook &mdash; {formattedOfferPrice} &rarr;
                      </a>
                    </div>
                  </div>
                </article>
              ))}

              <article className="book-card book-card--upcoming">
                <span className="book-card__upcoming-badge">COMING SOON</span>
                <h3 className="book-card__title">More Books Coming Soon</h3>
                <p className="book-card__synopsis">
                  We are preparing more practical, career-shaping titles under
                  Jervix Publications. Join our reader list below to hear first
                  when new books launch.
                </p>
                <a href="#notify-list" className="book-card__upcoming-link">
                  Join Upcoming Release List &rarr;
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="buy-now" className="section cta">
          <div className="container">
            <div className="cta__panel">
              <div className="cta__copy">
                <span className="eyebrow">
                  {offerLabel.toUpperCase()} &middot; EBOOK ONLY
                </span>
                <h2 className="section__title">
                  Your next career opportunity starts with a better resume.
                </h2>
                <p className="cta__description">
                  Get your copy of <em>The Resume That Gets Noticed</em> today
                  for just <strong>{formattedOfferPrice}</strong> (regular price{' '}
                  <s>{formattedRegularPrice}</s>). Currently available{' '}
                  <strong>exclusively as an eBook</strong> on our website and
                  Amazon Kindle.
                </p>

                <div className="cta__offer-banner">
                  <div className="price-tag">
                    <span className="price-tag__offer">
                      {formattedOfferPrice}
                    </span>
                    <span className="price-tag__regular">
                      <s>{formattedRegularPrice}</s>
                    </span>
                    <span className="price-tag__badge">
                      Save {currencySymbol}
                      {regularPrice - offerPrice} &middot; {formatOnlyLabel}
                    </span>
                  </div>
                  <span className="cta__format-note">
                    Digital eBook edition only for now (no print edition yet).
                  </span>
                </div>

                <div className="cta__channels">
                  <div className="cta__channel-card">
                    <span className="cta__channel-label">
                      Direct eBook Store
                    </span>
                    <h3 className="cta__channel-title">
                      Buy eBook on Our Website
                    </h3>
                    <p className="cta__channel-note">
                      Get instant digital eBook access for{' '}
                      <strong>{formattedOfferPrice}</strong> (MRP{' '}
                      {formattedRegularPrice}) with companion exercises and
                      templates.
                    </p>
                    <a
                      href="#notify-list"
                      className="btn btn--primary cta__channel-btn"
                    >
                      Get Website eBook &mdash; {formattedOfferPrice} &rarr;
                    </a>
                  </div>

                  <div className="cta__channel-card">
                    <span className="cta__channel-label">
                      Kindle eBook Edition
                    </span>
                    <h3 className="cta__channel-title">
                      Available on Amazon Kindle
                    </h3>
                    <p className="cta__channel-note">
                      Read the Kindle eBook edition on any Kindle device or the
                      free Kindle app on mobile, tablet, and desktop.
                    </p>
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary cta__channel-btn"
                    >
                      Buy Kindle eBook on Amazon &rarr;
                    </a>
                  </div>
                </div>
              </div>

              <form
                id="notify-list"
                className="cta__form"
                onSubmit={handleNotifySubmit}
              >
                <span className="cta__form-eyebrow">READER UPDATES</span>
                <h3 className="cta__form-title">
                  Get notified on direct orders &amp; new book launches
                </h3>
                <p className="cta__form-hint">
                  Enter your email to receive updates for Jervix Publications
                  direct editions and upcoming releases.
                </p>

                <div className="cta__input-row">
                  <label htmlFor="landing-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="landing-email"
                    type="email"
                    required
                    className="cta__input"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (notifySuccess) {
                        setNotifySuccess(false);
                      }
                    }}
                  />
                  <button type="submit" className="btn btn--primary">
                    Notify Me
                  </button>
                </div>

                {notifySuccess && (
                  <p className="cta__confirmation" role="status">
                    Thank you! We&apos;ll notify you about direct website
                    ordering and upcoming Jervix Publications releases.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default LandingPage;
