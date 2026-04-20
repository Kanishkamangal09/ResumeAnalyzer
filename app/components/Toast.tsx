import { useEffect, useState } from 'react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error' | 'info' | 'warning';
    duration?: number;
    onClose?: () => void;
}

const Toast = ({ message, type = 'info', duration = 4000, onClose }: ToastProps) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            onClose?.();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    if (!isVisible) return null;

    const bgColor = {
        success: 'bg-green-100 dark:bg-green-900',
        error: 'bg-red-100 dark:bg-red-900',
        info: 'bg-blue-100 dark:bg-blue-900',
        warning: 'bg-yellow-100 dark:bg-yellow-900',
    }[type];

    const textColor = {
        success: 'text-green-800 dark:text-green-200',
        error: 'text-red-800 dark:text-red-200',
        info: 'text-blue-800 dark:text-blue-200',
        warning: 'text-yellow-800 dark:text-yellow-200',
    }[type];

    const icon = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠',
    }[type];

    return (
        <div className={`fixed bottom-4 right-4 ${bgColor} ${textColor} px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 max-w-sm animate-slide-in`}>
            <span className="text-lg font-bold">{icon}</span>
            <p className="flex-1">{message}</p>
            <button 
                onClick={() => {
                    setIsVisible(false);
                    onClose?.();
                }}
                className="ml-2 hover:opacity-70 transition-opacity"
            >
                ✕
            </button>
        </div>
    );
};

export default Toast;
