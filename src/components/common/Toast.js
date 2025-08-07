"use client";
import { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

// Toast context
const ToastContext = createContext();

// Toast provider component
export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const show = useCallback(({ title, description, variant = 'default' }) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newToast = {
            id,
            title,
            description,
            variant,
            createdAt: Date.now()
        };

        setToasts(prev => [...prev, newToast]);

        // Auto remove after 5 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, 5000);

        return id;
    }, []);

    const remove = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ show, remove }}>
            {children}
            <ToastViewport toasts={toasts} onRemove={remove} />
        </ToastContext.Provider>
    );
}

// Hook to use toast
export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}

// Toast viewport component
function ToastViewport({ toasts, onRemove }) {
    const getVariantStyles = (variant) => {
        switch (variant) {
            case 'success':
                return {
                    bg: 'bg-emerald-50 border-emerald-200',
                    text: 'text-emerald-800',
                    icon: CheckCircle,
                    iconColor: 'text-emerald-600'
                };
            case 'warning':
                return {
                    bg: 'bg-amber-50 border-amber-200',
                    text: 'text-amber-800',
                    icon: AlertTriangle,
                    iconColor: 'text-amber-600'
                };
            case 'danger':
                return {
                    bg: 'bg-rose-50 border-rose-200',
                    text: 'text-rose-800',
                    icon: AlertCircle,
                    iconColor: 'text-rose-600'
                };
            default:
                return {
                    bg: 'bg-gray-50 border-gray-200',
                    text: 'text-gray-800',
                    icon: Info,
                    iconColor: 'text-gray-600'
                };
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 space-y-2">
            {toasts.map((toast) => {
                const styles = getVariantStyles(toast.variant);
                const Icon = styles.icon;

                return (
                    <div
                        key={toast.id}
                        className={`${styles.bg} border rounded-lg p-4 shadow-lg max-w-sm transition-all duration-300 ease-in-out`}
                        style={{
                            animation: 'slideInRight 0.3s ease-out'
                        }}
                    >
                        <div className="flex items-start gap-3">
                            <Icon className={`w-5 h-5 mt-0.5 ${styles.iconColor}`} />
                            <div className="flex-1 min-w-0">
                                <h4 className={`font-medium ${styles.text}`}>{toast.title}</h4>
                                {toast.description && (
                                    <p className={`text-sm mt-1 ${styles.text} opacity-90`}>
                                        {toast.description}
                                    </p>
                                )}
                            </div>
                            <button
                                onClick={() => onRemove(toast.id)}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label="Close toast"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style); 