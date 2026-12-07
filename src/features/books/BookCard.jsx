import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants';
import './BookCard.scss';

function BookCard({
  book,
  isOwned,
  isNotified,
  onReadBook,
  onUnlockBook,
  onNotifyBook,
}) {
  return (
    <article
      className={`dash-book-card ${
        !book.isAvailable ? 'dash-book-card--upcoming' : ''
      }`}
    >
      <div className="dash-book-card__media">
        <img
          className="dash-book-card__image"
          src={book.coverImage}
          alt={`${book.title} cover`}
        />
      </div>

      <div className="dash-book-card__body">
        <div className="dash-book-card__meta">
          <span className="dash-book-card__category">{book.category}</span>
          <span
            className={`dash-book-card__badge ${
              isOwned
                ? 'dash-book-card__badge--owned'
                : book.isAvailable
                  ? 'dash-book-card__badge--featured'
                  : 'dash-book-card__badge--upcoming'
            }`}
          >
            {isOwned
              ? 'Purchased · eBook'
              : book.isAvailable
                ? book.format
                : 'Coming Soon'}
          </span>
        </div>

        <h3 className="dash-book-card__title">{book.title}</h3>
        <p className="dash-book-card__subtitle">
          By {book.author} &middot; {book.subtitle}
        </p>
        <p className="dash-book-card__synopsis">{book.synopsis}</p>

        {book.isAvailable && !isOwned && book.offerPrice && (
          <div className="dash-book-card__pricing">
            <strong className="dash-book-card__offer-price">
              {book.currencySymbol}
              {book.offerPrice}
            </strong>
            <span className="dash-book-card__regular-price">
              <s>
                {book.currencySymbol}
                {book.regularPrice}
              </s>
            </span>
            <span className="dash-book-card__format-note">
              eBook Edition Only
            </span>
          </div>
        )}

        <div className="dash-book-card__actions">
          {isOwned ? (
            <>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onReadBook?.(book)}
              >
                Read eBook
              </button>
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="btn btn--secondary btn--sm"
              >
                Open Resume Builder
              </Link>
            </>
          ) : book.isAvailable ? (
            <>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onUnlockBook?.(book.id)}
              >
                Buy / Unlock eBook &mdash; {book.currencySymbol}
                {book.offerPrice}
              </button>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                Amazon Kindle
              </a>
            </>
          ) : (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onNotifyBook?.(book.id)}
            >
              {isNotified ? 'Added to Notify List ✓' : 'Notify Me on Release'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default BookCard;
