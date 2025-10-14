import React from 'react';
import styles from './section-heading.module.css';

function SectionHeading({ smalltitle, maintitle, title, secondPart, paragraph }) {
  return (
    <div className={styles.sectionTitle}>
      {smalltitle && <span className={styles.smalltitle}>{smalltitle}</span>}
      {title && (
        <h3 className={styles.headingTitle}>
          {maintitle && maintitle} {title && <span>{title}</span>} {secondPart && secondPart}
        </h3>
      )}
      {paragraph && (
        <p
          data-aos="fade-up"
          className={styles.paragraph}
          data-aos-anchor-placement="bottom"
          dangerouslySetInnerHTML={{ __html: paragraph }}
        ></p>
      )}
    </div> 
  );
}

export default SectionHeading;
