import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './dashboardNav.module.css';

const titles = [
  ['/users', 'Clients'], ['/user-transactions', 'Transactions'], ['/transactions/', 'Client transactions'], ['/transaction/', 'Transaction details'],
  ['/user-accounts', 'Accounts'], ['/accounts/', 'Client accounts'], ['/new-account/', 'Create account'], ['/account-form/', 'Account setup'],
  ['/user-cards', 'Cards'], ['/cards/', 'Client cards'], ['/card/', 'Card review'], ['/user-loans', 'Loans'], ['/loans/', 'Client loans'], ['/loan/', 'Loan review'],
  ['/credit', 'Credit operations'], ['/debit', 'Debit operations'], ['/send-email', 'Email centre'], ['/admin', 'Admin settings']
];

export default function DashboardHeader({ showmenuHandler, headerTitle, title }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { admin } = useSelector((state) => state.userAuth);
  const currentTitle = headerTitle || title || titles.find(([path]) => pathname.toLowerCase().startsWith(path))?.[1] || 'Operations';
  const initials = `${admin?.firstName?.[0] || admin?.name?.[0] || 'Z'}${admin?.lastName?.[0] || ''}`.toUpperCase();
  return <header className={styles.dashboardheader}>
    <div className={styles.headerleft}>
      <button className={styles.menuButton} type="button" onClick={showmenuHandler} aria-label="Open navigation"><span className="material-icons">menu</span></button>
      <div className={styles.headingBlock}><span className={styles.eyebrow}>ZENTRIX / ADMINISTRATION</span><h1 className={styles.title}>{currentTitle}</h1></div>
    </div>
    <div className={styles.headerright}>
      <div className={styles.statusPill}><i />System workspace</div>
      <button className={styles.profileButton} type="button" onClick={() => navigate('/Admin')} aria-label="Open administrator settings"><span className={styles.avatar}>{initials}</span><span className={styles.profileCopy}><strong>{admin?.firstName || admin?.name || 'Administrator'}</strong><small>Administrator</small></span><span className="material-icons">expand_more</span></button>
    </div>
  </header>;
}
