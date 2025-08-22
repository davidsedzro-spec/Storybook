import React from 'react';
import PropTypes from 'prop-types';
import './cards.css';

/** Reusable Card UI component */
export const Cards = ({
  title,
  content,
  backgroundColor = null,
  size = 'medium',
  ...props
}) => {
  return (
    <div
      className={[`storybook-card`, `storybook-card--${size}`].join(' ')}
      style={backgroundColor ? { backgroundColor } : {}}
      {...props}
    >
      {title && <h3 className="storybook-card-title">{title}</h3>}
      <div className="storybook-card-content">{content}</div>
    </div>
  );
};

Cards.propTypes = {
  /** Card title */
  title: PropTypes.string,
  /** Card content */
  content: PropTypes.node,
  /** Background color */
  backgroundColor: PropTypes.string,
  /** Card size */
  size: PropTypes.oneOf(['small', 'medium', 'large', 'larger']),
};

export default Cards;
