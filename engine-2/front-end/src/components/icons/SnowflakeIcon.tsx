import React from 'react';

/** one arm of the crystal: the line out from the middle and a small fork near its end */
const ARM = 'M12 12V2.5M12 6.2 9.4 3.8M12 6.2l2.6-2.4M12 9.4l-1.8-1.6M12 9.4l1.8-1.6';

/**
 * A six-armed snow crystal, drawn in `currentColor` - the snow over the home page banner and the
 * badge of the Christmas sale. The arms are one path turned six times, so the crystal is exact.
 */
export default function SnowflakeIcon(props?: { style?: React.CSSProperties; className?: string }): React.JSX.Element {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            aria-hidden="true"
            className={props?.className}
            style={{ width: 24, height: 24, ...props?.style }}
        >
            {[0, 60, 120, 180, 240, 300].map(angle => (
                <path
                    key={angle}
                    d={ARM}
                    transform={`rotate(${angle} 12 12)`}
                />
            ))}
        </svg>
    );
}
