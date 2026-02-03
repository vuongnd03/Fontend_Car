import React from "react";
import styles from "../compoment/Banner.module.css";
import bannerImage from "../../assets/banner/Bannerimage.png";

export default function Banner() {
  return (
    <section className={styles.banner}>
      {/* Background */}
      <div
        className={styles.background}
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(0, 0, 0, 0.7) 0%,
              rgba(0, 0, 0, 0.2) 60%
            ),
            url(${bannerImage})
          `,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          <span className={styles.badge}>Mới ra mắt</span>

          <h1 className={styles.title}>
            Vinfast VF9 <br />
            Đẳng cấp toàn cầu
          </h1>

          <p className={styles.description}>
            Khám phá mẫu SUV điện hạng sang mang tầm vóc quốc tế với công nghệ
            thông minh vượt trội và trải nghiệm lái tuyệt đỉnh.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryBtn}>
              Khám phá ngay
            </button>
            <button className={styles.secondaryBtn}>
              Tìm hiểu thêm
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
