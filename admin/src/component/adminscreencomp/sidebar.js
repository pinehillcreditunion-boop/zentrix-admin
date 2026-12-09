import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './sidebar.module.css';

const groups = [
  { label: 'WORKSPACE', items: [
    { title: 'Clients', icon: 'groups', link: '/users', match: ['/users'] },
    { title: 'Transactions', icon: 'receipt_long', link: '/user-transactions', match: ['/user-transactions', '/transactions/', '/transaction/'] },
  ]},
  { label: 'BANKING OPERATIONS', items: [
    { title: 'Accounts', icon: 'account_balance', link: '/user-accounts', match: ['/user-accounts', '/accounts/', '/new-account/', '/account-form/'] },
    { title: 'Cards', icon: 'credit_card', link: '/user-cards', match: ['/user-cards', '/cards/', '/card/'] },
    { title: 'Loans', icon: 'request_quote', link: '/user-loans', match: ['/user-loans', '/loans/', '/loan/'] },
    { title: 'Credit clients', icon: 'north_east', link: '/credit', match: ['/credit'] },
    { title: 'Debit clients', icon: 'south_west', link: '/debit', match: ['/debit'] },
  ]},
  { label: 'ADMINISTRATION', items: [
    { title: 'Email centre', icon: 'mark_email_unread', link: '/send-email', match: ['/send-email'] },
    { title: 'Admin settings', icon: 'admin_panel_settings', link: '/Admin', match: ['/admin'] },
  ]},
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const active = (item) => item.match.some((part) => part.endsWith('/') ? location.pathname.toLowerCase().startsWith(part) : (part === '/users' ? location.pathname.toLowerCase().startsWith(part) : location.pathname.toLowerCase() === part || location.pathname.toLowerCase().startsWith(`${part}/`)));
  const signOut = () => navigate('/adminlogin');

  return (
    <aside className={styles.sidebar} aria-label="Zentrix administration navigation">
      <div className={styles.brand}>
        <div className={styles.brandMark}>Z</div>
        <div className={styles.brandCopy}><strong>ZENTRIX</strong><span>ADMIN CONSOLE</span></div>
      </div>
      <div className={styles.environment}><span className={styles.environmentDot} /> Secure operations workspace</div>
      <nav className={styles.navigation}>
        {groups.map((group) => <section className={styles.navGroup} key={group.label}>
          <p className={styles.groupLabel}>{group.label}</p>
          {group.items.map((item) => <button type="button" key={item.link} onClick={() => navigate(item.link)} className={`${styles.navItem} ${active(item) ? styles.active : ''}`} aria-current={active(item) ? 'page' : undefined}>
            <span className={`material-icons ${styles.navIcon}`}>{item.icon}</span><span>{item.title}</span>{active(item) && <i className={styles.activeMarker} />}
          </button>)}
        </section>)}
      </nav>
      <div className={styles.sidebarFooter}>
        <div className={styles.securityNote}><span className="material-icons">verified_user</span><div><strong>Protected environment</strong><small>Authorized access only</small></div></div>
        <button type="button" className={styles.logoutButton} onClick={signOut}><span className="material-icons">logout</span>Sign out</button>
        <small className={styles.version}>ZENTRIX ADMIN · OPERATIONS</small>
      </div>
    </aside>
  );
}
