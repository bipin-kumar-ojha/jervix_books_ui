import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants';
import './EbookReaderModal.scss';

function EbookReaderModal({ book, onClose }) {
  if (!book) {
    return null;
  }

  return (
    <div
      className="ebook-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ebook-modal-title"
    >
      <div className="ebook-modal__backdrop" onClick={onClose} />
      <div className="ebook-modal__panel">
        <div className="ebook-modal__header">
          <div>
            <span className="eyebrow">JERVIX EBOOK READER</span>
            <h2 id="ebook-modal-title" className="ebook-modal__title">
              {book.title}
            </h2>
            <p className="ebook-modal__meta">
              By {book.author} &middot; {book.format}
            </p>
          </div>
          <button
            type="button"
            className="ebook-modal__close"
            aria-label="Close reader"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <div className="ebook-modal__body">
          <p className="ebook-modal__intro">
            Welcome to your digital edition. Select a chapter below or jump
            directly into the ATS Resume Builder to apply the templates and
            prompts from the book.
          </p>

          {book.chaptersPreview && (
            <ol className="ebook-modal__chapters">
              {book.chaptersPreview.map((chapter) => (
                <li key={chapter} className="ebook-modal__chapter">
                  {chapter}
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="ebook-modal__footer">
          <Link
            to={ROUTES.DASHBOARD_RESUME_BUILDER}
            className="btn btn--primary"
            onClick={onClose}
          >
            Launch ATS Resume Builder &rarr;
          </Link>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onClose}
          >
            Close Reader
          </button>
        </div>
      </div>
    </div>
  );
}

export default EbookReaderModal;
