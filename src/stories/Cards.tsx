import React from 'react';
import PropTypes from 'prop-types';
import './cards.css';


/** Reusable Card UI component */
export const Cards = ({
  title,
  content,
  backgroundColor = null,
  size = 'medium',
  button = null,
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
      {button && <div className="storybook-card-button">{button}</div>}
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
  /** Optional button (React node) rendered inside the card */
  button: PropTypes.node,

};

export default Cards;
