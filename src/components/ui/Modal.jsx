import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { modalOverlay, modalPanel } from '../../lib/motion';
import { X } from 'lucide-react';

export function Modal({ open, onClose, title, children, footer, showClose = true }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && panelRef.current) {
      const focusable = panelRef.current.querySelector('input, button, select, textarea');
      focusable?.focus();
    }
  }, [open]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="ui-modal-overlay"
          role="presentation"
          onClick={(e) => e.target === e.currentTarget && onClose?.()}
          {...modalOverlay}
        >
          <motion.div
            ref={panelRef}
            className="ui-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? 'modal-title' : undefined}
            onClick={(e) => e.stopPropagation()}
            {...modalPanel}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
              {title ? (
                <h2 id="modal-title" className="ui-modal__title">{title}</h2>
              ) : null}
              {showClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-icon"
                  aria-label="Close"
                  style={{ marginTop: '0.15rem' }}
                >
                  <X size={18} />
                </button>
              ) : null}
            </div>
            {children}
            {footer ? <div className="ui-modal__actions">{footer}</div> : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export default Modal;
