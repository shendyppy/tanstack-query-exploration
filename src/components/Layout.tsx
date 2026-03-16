import { NavLink, Outlet } from 'react-router-dom';

const modules = [
  {
    section: 'Core',
    items: [
      { num: '01', path: '/01-basic-query', label: 'Basic Query' },
      { num: '02', path: '/02-query-keys', label: 'Query Keys' },
      { num: '03', path: '/03-query-functions', label: 'Query Functions' },
      { num: '04', path: '/04-mutations', label: 'Mutations' },
      { num: '05', path: '/05-query-invalidation', label: 'Query Invalidation' },
      { num: '06', path: '/06-important-defaults', label: 'Important Defaults' },
    ],
  },
  {
    section: 'Intermediate',
    items: [
      { num: '07', path: '/07-parallel-queries', label: 'Parallel Queries' },
      { num: '08', path: '/08-dependent-queries', label: 'Dependent Queries' },
      { num: '09', path: '/09-paginated-queries', label: 'Paginated Queries' },
      { num: '10', path: '/10-infinite-queries', label: 'Infinite Queries' },
      { num: '11', path: '/11-optimistic-updates', label: 'Optimistic Updates' },
      { num: '12', path: '/12-prefetching', label: 'Prefetching' },
    ],
  },
  {
    section: 'Advanced',
    items: [
      { num: '13', path: '/13-initial-placeholder', label: 'Initial & Placeholder Data' },
      { num: '14', path: '/14-retry-cancellation', label: 'Retry & Cancellation' },
      { num: '15', path: '/15-window-focus', label: 'Window Focus Refetch' },
      { num: '16', path: '/16-disabling-queries', label: 'Disabling Queries' },
      { num: '17', path: '/17-query-filters', label: 'Query Filters' },
      { num: '18', path: '/18-devtools', label: 'DevTools' },
    ],
  },
];

export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <NavLink to="/" className="sidebar-logo">
            <div className="sidebar-logo-icon">TQ</div>
            <div>
              <div className="sidebar-logo-text">TanStack Query</div>
              <div className="sidebar-logo-badge">Exploration Guide</div>
            </div>
          </NavLink>
        </div>

        {modules.map((section) => (
          <div className="sidebar-section" key={section.section}>
            <div className="sidebar-section-title">{section.section}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <span className="sidebar-nav-number">{item.num}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
