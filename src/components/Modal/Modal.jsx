import './Modal.css'
import { useEffect } from 'react'
import closeIcon from '../../assets/Icons/Button Close.svg'

function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-position"
      >
        <section
          className="modal-content"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-handle" aria-hidden="true">
            <div className="modal-handle-line" />
          </div>
          <div className="modal-main">
            <header className="modal-header">
              <h2 id="modal-title">{title}</h2>

              <button
                type="button"
                className="modal-close-button"
                onClick={onClose}
                aria-label="بستن پنجره"
              >
                <img src={closeIcon} alt="" />
              </button>
            </header>

            <div className="modal-body">{children}</div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Modal
