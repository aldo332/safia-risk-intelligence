import React from 'react';

export default function ApplicationLogo(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Bentuk Perisai (Shield) - Melambangkan Keamanan */}
            <path
                d="M50 10L15 25V45C15 65.5 30 83.5 50 90C70 83.5 85 65.5 85 45V25L50 10Z"
                fill="currentColor"
                fillOpacity="0.1"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Garis Analitik (Chart/Intelijen) di dalam Perisai */}
            <path
                d="M35 55L45 45L55 50L65 35"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Titik Data (Node) */}
            <circle cx="65" cy="35" r="4" fill="currentColor" />
        </svg>
    );
}
