import { useState } from 'react';

interface TooltipProps {
    text: string;
    children: React.ReactNode;
    position?: 'top' | 'bottom' | 'left' | 'right';
}

const Tooltip = ({ text, children, position = 'top' }: TooltipProps) => {
    const [isVisible, setIsVisible] = useState(false);

    const positionClasses = {
        top: 'bottom-full mb-2',
        bottom: 'top-full mt-2',
        left: 'right-full mr-2',
        right: 'left-full ml-2',
    }[position];

    return (
        <div className="relative inline-block">
            <div
                onMouseEnter={() => setIsVisible(true)}
                onMouseLeave={() => setIsVisible(false)}
                className="cursor-help"
            >
                {children}
            </div>
            {isVisible && (
                <div
                    className={`absolute ${positionClasses} z-50 bg-gray-900 dark:bg-gray-700 text-white text-sm px-2 py-1 rounded whitespace-nowrap pointer-events-none`}
                >
                    {text}
                    <div className={`absolute w-2 h-2 bg-gray-900 dark:bg-gray-700 ${
                        position === 'top' ? 'top-full -mt-1' :
                        position === 'bottom' ? 'bottom-full -mb-1' :
                        position === 'left' ? 'left-full -ml-1' : 'right-full -mr-1'
                    }`} />
                </div>
            )}
        </div>
    );
};

export default Tooltip;
