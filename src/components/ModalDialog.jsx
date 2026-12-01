import React, { useEffect, useRef } from 'react';

/**
 * Accessible native <dialog> wrapper following Modern Web Guidance:
 * - Uses showModal() for top-layer focus trapping & inert page background
 * - Includes closedby="any" + pointer fallback for older browsers
 * - Cleans dialog.returnValue on close
 */
export function ModalDialog({ open, onClose, titleId, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose?.();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback light dismiss if closedby is unsupported
    let cleanupFallback = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="rotinando-dialog"
      aria-labelledby={titleId}
      closedby="any"
    >
      <div className="dialog-head">
        <h1 id={titleId}>{title}</h1>
        <form method="dialog">
          <button
            type="submit"
            value="close"
            className="icon-close-btn"
            aria-label="Fechar janela"
          >
            <img src="./assets/figma/close.svg" alt="" width={18} height={18} />
          </button>
        </form>
      </div>
      {children}
    </dialog>
  );
}
