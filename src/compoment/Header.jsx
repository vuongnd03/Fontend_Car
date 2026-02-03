import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          {/* Brand */}
          <div className={styles.brand}>
            <svg
              className={styles.logo}
              fill="currentColor"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" />
            </svg>
            <span className={styles.brandText}>Vinfast</span>
          </div>

          {/* Navigation */}
          <nav className={styles.nav}>
            <a href="#" className={styles.navLink}>Giới thiệu</a>
            <a href="#" className={styles.navLink}>Ô tô</a>
            <a href="#" className={styles.navLink}>Phụ kiện xe</a>
            <a href="#" className={styles.navLink}>Dịch vụ</a>
          </nav>

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.iconBtn} aria-label="User">
              {/* Icon để trống – bạn tự add sau */}
            </button>

            <button className={styles.primaryBtn}>
              Đăng ký lái thử
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className={styles.main}>
        {/* Banner + sections bạn sẽ gắn tiếp ở đây */}
      </main>
    </div>
  );
}
