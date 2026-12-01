import React from 'react';

/**
 * Duolingo-style 3D tactile button matching the Figma Rotinando buttons.
 */
export function TactileButton({
  children,
  variant = 'red',
  onClick,
  type = 'button',
  disabled = false,
  autoFocus = false,
  icon = null,
  className = '',
  ariaLabel,
}) {
  return (
    <button
      type={type}
      className={`tactile-btn tactile-btn--${variant} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
      autoFocus={autoFocus}
      aria-label={ariaLabel}
    >
      <span className="tactile-btn-face">
        {icon}
        <span>{children}</span>
      </span>
    </button>
  );
}
