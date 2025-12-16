import React from 'react';

const Button = ({ children, variant, onClick }) => {
  const buttonVariant = variant || 'primary';
  
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button 
      className={`btn btn-${buttonVariant}`} 
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

export default Button;