const LoadingSpinner = ({ message = "Loading..." }: { message?: string }) => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
            <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-spin" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
                <div className="absolute inset-1 rounded-full bg-white dark:bg-slate-900"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 font-medium">{message}</p>
        </div>
    );
};

export default LoadingSpinner;
