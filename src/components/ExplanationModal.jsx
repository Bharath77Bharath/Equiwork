import { useState } from 'react'

export default function ExplanationModal({ isOpen, onClose, title, children }) {
    if (!isOpen) return null

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '12px' }}>💡</div>
                <div className="modal-title">{title || 'Why am I seeing this?'}</div>
                <div className="modal-body">{children}</div>
                <button className="btn btn-primary modal-close" onClick={onClose}>
                    Got it
                </button>
            </div>
        </div>
    )
}
