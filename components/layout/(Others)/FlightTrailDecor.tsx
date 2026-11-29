export function FlightTrailDecor({ className = "" }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 420 220"
            fill="none"
            className={`pointer-events-none select-none text-primary/25 rtl:-scale-x-100 ${className}`}
        >
            {/* Dashed Loop Flight Trail */}
            <path
                d="M12 195C95 190 158 152 152 108C147 72 104 68 96 98C88 128 138 148 212 122C264 104 312 72 348 44"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeDasharray="6 7"
            />

            {/* Minimalist Top-Down Airplane Silhouette */}
            <g transform="translate(362, 34) rotate(-36) scale(1.15)">
                <path
                    d="M22 0C23.8 0 25.2 1.4 25.2 3.2V11.5L39 20.2V23.8L25.2 19.2V29.5L29.5 32.8V35.5L22 33.4L14.5 35.5V32.8L18.8 29.5V19.2L5 23.8V20.2L18.8 11.5V3.2C18.8 1.4 20.2 0 22 0Z"
                    fill="currentColor"
                    fillOpacity="0.65"
                />
            </g>
        </svg>
    );
}