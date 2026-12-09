import React from 'react';
import Sidebar from '../adminscreencomp/sidebar';
import styles from './Drawer.module.css';

export default function DashboardDrawer({ showmenuHandler }) {
  return <div className="drawerCon" aria-label="Mobile administration navigation">
    <button className={styles.drawerBackdrop} type="button" onClick={showmenuHandler} aria-label="Close navigation" />
    <div className={styles.drawerPanel}>
      <div className={styles.drawerTop}><span>Navigation</span><button type="button" onClick={showmenuHandler} aria-label="Close menu"><span className="material-icons">close</span></button></div>
      <Sidebar />
    </div>
  </div>;
}
