// Danly Dela Cruz, danlydelacruz@gmail.com
import { useEffect, useRef } from 'react'
import { FiX } from 'react-icons/fi'

export default function DetailsModal({ title, eyebrow, image, alt, onClose, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border-4 border-white bg-linear-to-br from-[#1a1a2e] to-[#16213e] text-white shadow-2xl md:flex-row"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-2 text-lg hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-teal-300"
        >
          <FiX />
        </button>
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={alt}
          className="max-h-72 w-full shrink-0 bg-[#10101a] object-contain md:max-h-none md:w-2/5"
        />
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-teal-300">{eyebrow}</p>
            <h3 id="details-modal-title" className="mt-1 text-2xl font-extrabold">
              {title}
            </h3>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
