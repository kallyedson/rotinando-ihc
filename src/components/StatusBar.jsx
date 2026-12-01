import React from 'react';

/**
 * Top mobile status bar with optional centered "rotinando" brand mark,
 * matching Figma screens 3:3 and 6:3.
 */
export function StatusBar({ showBrand = false, time = '3:52', battery = 64 }) {
  return (
    <header className="status-bar" aria-label="Barra de status do dispositivo">
      <div className="status-bar-left">
        <span>{time}</span>
        {!showBrand && (
          <img
            src="./assets/figma/status-location.svg"
            alt=""
            width={14}
            height={14}
          />
        )}
      </div>

      {showBrand && <span className="status-brand">rotinando</span>}

      <div className="status-bar-right" aria-hidden="true">
        <img src="./assets/figma/status-signal.svg" alt="" width={19} height={14} />
        <img src="./assets/figma/status-wifi.svg" alt="" width={17} height={14} />
        <div className="battery-pill">
          <span>{battery}</span>
        </div>
      </div>
    </header>
  );
}

export function HomeIndicator() {
  return (
    <div className="home-indicator-wrap" aria-hidden="true">
      <div className="home-indicator" />
    </div>
  );
}
