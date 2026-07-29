import { useEffect, useRef } from 'react';
import ReactDom from 'react-dom';

export function Modal({ children, handleCloseModal, selectedSkill }) {
  const closeRef = useRef();
  useEffect(() => {
    if (selectedSkill) {
      closeRef.current?.focus();
    }
  }, [selectedSkill]);
  return ReactDom.createPortal(
    <div
      ref={closeRef}
      role='dialog'
      className='modal-container'
      tabIndex={-1}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          handleCloseModal();
        }
      }}>
      <button
        type='button'
        className='modal-underlay'
        onClick={() => {
          handleCloseModal();
        }}
      />
      <div className='modal-content'>{children}</div>
    </div>,
    document.getElementById('portal')
  );
}
