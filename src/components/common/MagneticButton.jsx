import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * MagneticButton component providing smooth cursor magnetism around CTA buttons.
 */
export const MagneticButton = ({
  children,
  strength = 0.24,
  disabled = false,
  className = '',
  wrapperClassName = '',
  ...props
}) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || disabled || !buttonRef.current) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * strength, y: middleY * strength });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  if (prefersReducedMotion || disabled) {
    return (
      <Button disabled={disabled} className={className} {...props}>
        {children}
      </Button>
    );
  }

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.2 }}
      className={wrapperClassName || 'inline-block'}
    >
      <Button disabled={disabled} className={className} {...props}>
        {children}
      </Button>
    </motion.div>
  );
};

export default MagneticButton;
