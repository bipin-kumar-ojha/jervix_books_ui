import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../layouts';
import { useAuth, useResume } from '../../context';
import { ATS_RESUME_THEMES, DASHBOARD_BOOKS, ROUTES } from '../../constants';
import { BookCard, EbookReaderModal } from '../../features/books';
import './DashboardPage.scss';

function DashboardPage({ view = 'overview' }) {
  const { user, unlockBook } = useAuth();
  const { resumes, setActiveResumeId } = useResume();
  const [readingBook, setReadingBook] = useState(null);
  const [notifiedBookIds, setNotifiedBookIds] = useState([]);

  const ownedIds = user?.purchasedBookIds || [];
  const purchasedBooks = DASHBOARD_BOOKS.filter((book) =>
    ownedIds.includes(book.id)
  );
  const featuredAndRelatedBooks = DASHBOARD_BOOKS.filter(
    (book) => !ownedIds.includes(book.id) || view === 'books'
  );

  const handleNotifyBook = (bookId) => {
    setNotifiedBookIds((prev) =>
      prev.includes(bookId) ? prev : [...prev, bookId]
    );
  };

  const pageMeta = {
    overview: {
      title: `Welcome back, ${user?.fullName || 'Reader'}`,
      subtitle: 'Your purchased Jervix eBooks, ATS Resume Builder, and featured books.',
    },
    library: {
      title: 'My Purchased Books',
      subtitle: 'Read your unlocked eBooks and open companion templates.',
    },
    books: {
      title: 'Featured & Related Books',
      subtitle: 'Explore current Jervix Publications eBooks and upcoming releases.',
    },
  }[view];

  return (
    <DashboardLayout title={pageMeta.title} subtitle={pageMeta.subtitle}>
      <div className="dashboard">
        {view === 'overview' && (
          <section className="dashboard__summary-grid" aria-label="Quick summary">
            <div className="dashboard__stat-card">
              <span className="dashboard__stat-label">Purchased eBooks</span>
              <strong className="dashboard__stat-value">
                {purchasedBooks.length}
              </strong>
              <Link
                to={ROUTES.DASHBOARD_LIBRARY}
                className="dashboard__stat-link"
              >
                View Library &rarr;
              </Link>
            </div>

            <div className="dashboard__stat-card">
              <span className="dashboard__stat-label">Saved ATS Resumes</span>
              <strong className="dashboard__stat-value">
                {resumes.length}
              </strong>
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="dashboard__stat-link"
              >
                Open Resume Builder &rarr;
              </Link>
            </div>

            <div className="dashboard__stat-card dashboard__stat-card--accent">
              <span className="dashboard__stat-label">ATS Resume Themes</span>
              <strong className="dashboard__stat-value">
                {ATS_RESUME_THEMES.length} Ready
              </strong>
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="dashboard__stat-link"
              >
                Select Theme &amp; Build &rarr;
              </Link>
            </div>
          </section>
        )}

        {(view === 'overview' || view === 'library') && (
          <section className="dashboard__section">
            <div className="dashboard__section-header">
              <div>
                <span className="eyebrow">MY LIBRARY</span>
                <h2 className="dashboard__section-title">
                  My Purchased Books
                </h2>
              </div>
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="btn btn--secondary btn--sm"
              >
                Go to Resume Builder
              </Link>
            </div>

            {purchasedBooks.length > 0 ? (
              <div className="dashboard__books-grid">
                {purchasedBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    isOwned
                    onReadBook={setReadingBook}
                  />
                ))}
              </div>
            ) : (
              <div className="dashboard__empty-card">
                <h3 className="dashboard__empty-title">
                  No eBooks unlocked in your library yet
                </h3>
                <p className="dashboard__empty-text">
                  Unlock our featured eBook{' '}
                  <strong>The Resume That Gets Noticed</strong> for ₹49
                  (regular ₹149) or explore our ATS Resume Builder right away.
                </p>
                <div className="dashboard__empty-actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => unlockBook('resume-that-gets-noticed')}
                  >
                    Unlock Featured eBook &mdash; ₹49
                  </button>
                  <Link
                    to={ROUTES.DASHBOARD_RESUME_BUILDER}
                    className="btn btn--secondary btn--sm"
                  >
                    Build ATS Resume
                  </Link>
                </div>
              </div>
            )}
          </section>
        )}

        {view === 'overview' && (
          <section className="dashboard__section">
            <div className="dashboard__section-header">
              <div>
                <span className="eyebrow">CAREER TOOLKIT</span>
                <h2 className="dashboard__section-title">
                  Your ATS Resume Drafts
                </h2>
              </div>
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="btn btn--primary btn--sm"
              >
                + Build / Edit Resume
              </Link>
            </div>

            <div className="dashboard__resumes-grid">
              {resumes.map((resume) => {
                const theme = ATS_RESUME_THEMES.find(
                  (t) => t.id === resume.themeId
                );
                return (
                  <article key={resume.id} className="dashboard__resume-card">
                    <div className="dashboard__resume-meta">
                      <span className="dashboard__theme-pill">
                        {theme?.name || 'Jervix Classic ATS'}
                      </span>
                    </div>
                    <h3 className="dashboard__resume-title">{resume.title}</h3>
                    <p className="dashboard__resume-person">
                      {resume.personal.fullName} &middot;{' '}
                      {resume.personal.jobTitle}
                    </p>
                    <Link
                      to={ROUTES.DASHBOARD_RESUME_BUILDER}
                      className="btn btn--secondary btn--sm"
                      onClick={() => setActiveResumeId(resume.id)}
                    >
                      Edit &amp; Export PDF &rarr;
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {(view === 'overview' || view === 'books') && (
          <section className="dashboard__section">
            <div className="dashboard__section-header">
              <div>
                <span className="eyebrow">DISCOVER MORE</span>
                <h2 className="dashboard__section-title">
                  Featured &amp; Related Books
                </h2>
              </div>
            </div>

            <div className="dashboard__books-grid">
              {featuredAndRelatedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isOwned={ownedIds.includes(book.id)}
                  isNotified={notifiedBookIds.includes(book.id)}
                  onReadBook={setReadingBook}
                  onUnlockBook={unlockBook}
                  onNotifyBook={handleNotifyBook}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <EbookReaderModal
        book={readingBook}
        onClose={() => setReadingBook(null)}
      />
    </DashboardLayout>
  );
}

export default DashboardPage;
