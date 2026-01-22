/**
 * Loading Spinner Component
 * Used for lazy-loaded components and async operations
 */
const LoadingSpinner = ({ size = "default", text = "Loading..." }) => {
    const sizeClasses = {
        small: "w-6 h-6",
        default: "w-12 h-12",
        large: "w-16 h-16",
    };

    return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
            <div className="relative">
                <div
                    className={`${sizeClasses[size]} border-4 border-slate-200 border-t-primary rounded-full animate-spin`}
                />
                <div
                    className={`absolute inset-0 ${sizeClasses[size]} border-4 border-transparent border-t-primary/30 rounded-full animate-spin`}
                    style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
                />
            </div>
            {text && (
                <p className="text-dark-100 text-sm font-medium animate-pulse">{text}</p>
            )}
        </div>
    );
};

export default LoadingSpinner;
