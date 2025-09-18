import React, { useState } from 'react';
import './style.css';
import Close from '@/assets/close.svg?react';

interface ModalProps {
  post: any;
  closeModal: () => void;
}

const Modal: React.FC<ModalProps> = ({ post, closeModal }) => {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      closeModal();
    }, 300);
  };

  return (
    <div
      className={`modal-overlay ${closing ? 'closing' : ''}`}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className={`modal ${closing ? 'closing' : ''}`}>
        <button className="modal__close" onClick={handleClose} aria-label="Close modal">
          <Close />
        </button>
        <div className="modal__content">
          <h2 className="modal__title">{post.title}</h2>
          <div className="modal__meta">
            <span className="modal__category">{post.tags}</span>
            <span className="modal__author">{post.autor}</span>
            <span className="modal__date">{post.date}</span>
          </div>
          <p className="modal__text">{post.text}</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;
