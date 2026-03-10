export default function Modal({ title, onClose, children, footer }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-sm w-full max-w-xl shadow-xl">
        <div className="flex items-center justify-between px-7 py-5">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors text-xl leading-none">×</button>
        </div>
        <div className="border-t border-blue-100" />
        <div className="px-7 py-6">{children}</div>
        {footer && (
          <>
            <div className="border-t border-blue-100" />
            <div className="flex items-center gap-3 px-7 py-5">{footer}</div>
          </>
        )}
      </div>
    </div>
  )
}
