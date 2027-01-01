import { createRoot } from 'react-dom/client';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { releases, statuses } from './releases';
import type { Decision, Release, Status } from './releases';
import { currentStatus, recordReview, resetReviews, useReviews } from './reviews';
import searchIcon from './assets/search.svg';
import chevronIcon from './assets/chevron.svg';
import './styles.css';

const dueDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDueDate(date: string) {
  const parts = dueDateFormatter.formatToParts(new Date(date));
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  return `${day} ${month}, ${year}`;
}

function DueDateLabel({ date }: { date: string }) {
  return <time dateTime={date}>{formatDueDate(date)}</time>;
}

const statusOrder: Record<Status, number> = {
  'Review pending': 0,
  'Changes requested': 1,
  Draft: 2,
  Approved: 3,
};

function StatusBadge({ status }: { status: Status }) {
  return <span className="badge" data-status={status}>{status}</span>;
}

function useRoute() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const update = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  return route;
}

function App() {
  const route = useRoute();
  const reviews = useReviews();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [resetNotice, setResetNotice] = useState('');
  const main = useRef<HTMLElement>(null);
  const isInitialRender = useRef(true);

  const release = releases.find(({ id }) => route === `#/releases/${id}`);
  const isOverview = route === '' || route === '#/';
  const query = search.trim().toLowerCase();
  const visibleReleases = releases
    .filter((item) => {
      const matchesStatus = filter === '' || currentStatus(item, reviews) === filter;
      const text = [item.title, item.id, item.id.replace('-', ' '), item.owner, item.area, item.description]
        .join(' ')
        .toLowerCase();
      return matchesStatus && text.includes(query);
    })
    .sort((a, b) => statusOrder[currentStatus(a, reviews)] - statusOrder[currentStatus(b, reviews)]);

  useEffect(() => {
    document.title = release ? `${release.title} | Release Desk` : 'Release Desk';
    window.scrollTo(0, 0);
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    main.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [route, release]);

  function resetDemo() {
    if (!window.confirm('Reset all demo review decisions and added comments?')) return;
    resetReviews();
    setSearch('');
    setFilter('');
    setResetNotice('Demo data reset.');
    if (!isOverview) window.location.hash = '#/';
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#/">Release Desk</a>
          <button type="button" className="reset" onClick={resetDemo}>Reset demo data</button>
        </div>
      </header>
      <div className="layout">
        <main ref={main} className="main">
          <p className="reset-notice" role="status">{resetNotice}</p>
          {isOverview && (
            <>
              <div className="page-heading overview-heading">
                <h1 tabIndex={-1}>Release overview</h1>
                <p>Track upcoming product changes and review decisions.</p>
              </div>
              <section className="summary" role="group" aria-label="Filter releases by status">
                <button
                  type="button"
                  className="panel stat"
                  data-status="All"
                  aria-pressed={filter === ''}
                  onClick={() => setFilter('')}
                >
                  <span>Total releases</span>
                  <strong>{releases.length}</strong>
                </button>
                {statuses.map((status) => {
                  const active = filter === status;
                  return (
                    <button
                      type="button"
                      className="panel stat"
                      key={status}
                      data-status={status}
                      aria-pressed={active}
                      onClick={() => setFilter(active ? '' : status)}
                    >
                      <span>{status}</span>
                      <strong>{releases.filter((item) => currentStatus(item, reviews) === status).length}</strong>
                    </button>
                  );
                })}
              </section>
              <section className="panel list-panel" aria-label="Releases">
                <div className="filters">
                  <div className="search-bar">
                    <img src={searchIcon} alt="" width={24} height={14} className="search-icon" />
                    <input
                      type="search"
                      aria-label="Search releases"
                      placeholder="Search releases by title, owner, area or ID"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                    />
                    {search && (
                      <button
                        type="button"
                        className="search-clear"
                        aria-label="Clear search"
                        onClick={() => setSearch('')}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path
                            d="M3 3L11 11M11 3L3 11"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
                {visibleReleases.length ? (
                  <ul className="release-list">
                    {visibleReleases.map((item) => {
                      const status = currentStatus(item, reviews);
                      return (
                        <li className="release-row" key={item.id}>
                          <a className="release-card" href={`#/releases/${item.id}`}>
                            <div className="release-card-body">
                              <div className="release-card-content">
                                <span className="release-link">{item.title} ({item.id.replace('-', ' ')})</span>
                                <p className="description">{item.description}</p>
                              </div>
                              {filter === '' && (
                                <span className="release-status" data-status={status}>
                                  {status}
                                </span>
                              )}
                            </div>
                            <div className="release-card-footer">
                              <div className="release-card-meta">
                                <span>{item.owner}</span>
                                <span>{item.area}</span>
                                <span>Due <DueDateLabel date={item.reviewDate} /></span>
                              </div>
                              <span className="release-priority" data-priority={item.priority}>
                                {item.priority} priority
                              </span>
                            </div>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="empty">No releases match your search and status filters.</p>
                )}
              </section>
            </>
          )}
          {release && <ReleaseDetail key={release.id} release={release} />}
          {!isOverview && !release && (
            <div className="panel page-heading">
              <h1 tabIndex={-1}>Release unavailable</h1>
              <p><a href="#/">Back to releases</a></p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

function ReleaseDetail({ release }: { release: Release }) {
  const reviews = useReviews();
  const reviewHistory = reviews[release.id] ?? [];
  const allComments = [...release.comments, ...reviewHistory];
  const latestFirst = [...allComments].reverse();
  const recentComments = latestFirst.slice(0, 2);
  const hasMoreComments = allComments.length > 2;
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [commentsOpen, setCommentsOpen] = useState(false);
  const commentInput = useRef<HTMLTextAreaElement>(null);
  const commentsTrigger = useRef<HTMLButtonElement>(null);
  const closeDrawerButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!commentsOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeDrawerButton.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setCommentsOpen(false);
        commentsTrigger.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [commentsOpen]);

  function closeComments() {
    setCommentsOpen(false);
    commentsTrigger.current?.focus();
  }

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter;
    if (!(button instanceof HTMLButtonElement)) return;

    const decision = button.value as Decision;
    const text = comment.trim();
    if (decision === 'Changes requested' && !text) {
      setError('Enter a comment explaining what needs to change.');
      setNotice('');
      commentInput.current?.focus();
      return;
    }

    recordReview(release.id, decision, text);
    setComment('');
    setError('');
    setNotice(decision === 'Approved' ? 'Release approved.' : 'Changes requested.');
  }

  return (
    <div className="detail-view">
      <a className="back-link" href="#/" aria-label="Back to releases">
        <img src={chevronIcon} alt="" width={24} height={24} />
      </a>
      <header className="page-heading detail-heading">
        <div className="detail-heading-main">
          <div className="row-badges">
            <StatusBadge status={currentStatus(release, reviews)} />
            <span className="badge priority" data-priority={release.priority}>{release.priority} priority</span>
          </div>
          <h1 tabIndex={-1}>{release.title} ({release.id.replace('-', ' ')})</h1>
          <p>{release.description}</p>
        </div>
      </header>
      <div className="detail-stack">
        <section className="panel detail-panel">
          <h2>Release context</h2>
          <div className="detail-panel-body">
            <p className="detail-context">{release.context}</p>
            <dl className="details">
              <div><dt>Owner</dt><dd>{release.owner}</dd></div>
              <div><dt>Product area</dt><dd>{release.area}</dd></div>
              <div><dt>Due date</dt><dd><DueDateLabel date={release.reviewDate} /></dd></div>
            </dl>
          </div>
        </section>
        {release.preview && release.preview.rows.length > 0 && (
          <section className="panel detail-panel">
            <h2>Proposed change preview</h2>
            <div className="detail-panel-body">
              <figure className="preview">
                <figcaption>{release.preview.title}</figcaption>
                <dl className="preview-rows">
                  {release.preview.rows.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <span className="preview-action">{release.preview.action}</span>
              </figure>
            </div>
          </section>
        )}
        <section className="panel detail-panel">
          <h2>Review release</h2>
          <div className="detail-panel-body">
            <form className="review-form" onSubmit={submitReview}>
              <label htmlFor="review-comment">Review comment</label>
              <textarea
                id="review-comment"
                ref={commentInput}
                rows={4}
                maxLength={1000}
                value={comment}
                onChange={(event) => {
                  setComment(event.target.value);
                  if (event.target.value.trim()) setError('');
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'comment-hint comment-error' : 'comment-hint'}
              />
              <p id="comment-hint">A comment is required when requesting changes.</p>
              {error && <p id="comment-error" role="alert">{error}</p>}
              <div className="review-buttons">
                <button className="approve" type="submit" value="Approved">Approve</button>
                <button className="changes" type="submit" value="Changes requested">Request changes</button>
              </div>
              <p className="notice" role="status">{notice}</p>
            </form>
          </div>
        </section>
        <section className="panel detail-panel">
          <div className="detail-panel-header">
            <h2>Review comments</h2>
            {hasMoreComments && (
              <button
                ref={commentsTrigger}
                type="button"
                className="comments-trigger"
                aria-haspopup="dialog"
                aria-expanded={commentsOpen}
                aria-controls="comments-drawer"
                onClick={() => setCommentsOpen(true)}
              >
                View all ({allComments.length})
              </button>
            )}
          </div>
          <div className="detail-panel-body">
            {recentComments.length ? (
              <ol className="comments">
                {recentComments.map((entry, index) => (
                  <li key={index}>
                    <div className="comment-meta">
                      <strong>{entry.author}</strong>
                      <DueDateLabel date={entry.date} />
                    </div>
                    {entry.decision && <StatusBadge status={entry.decision} />}
                    {entry.text && <p>{entry.text}</p>}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="detail-context">No review comments yet.</p>
            )}
          </div>
        </section>
      </div>
      {commentsOpen && (
        <div className="drawer-backdrop" onClick={closeComments}>
          <aside
            id="comments-drawer"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="comments-drawer-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <h2 id="comments-drawer-title">Review comments ({allComments.length})</h2>
              <button
                ref={closeDrawerButton}
                type="button"
                className="drawer-close"
                aria-label="Close comments"
                onClick={closeComments}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="drawer-body">
              {latestFirst.length ? (
                <ol className="comments">
                  {latestFirst.map((entry, index) => (
                    <li key={index}>
                      <div className="comment-meta">
                        <strong>{entry.author}</strong>
                        <DueDateLabel date={entry.date} />
                      </div>
                      {entry.decision && <StatusBadge status={entry.decision} />}
                      {entry.text && <p>{entry.text}</p>}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="detail-context">No review comments yet.</p>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
