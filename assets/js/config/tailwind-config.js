// Konfigurasi Tailwind CDN (dimuat tepat setelah skrip Tailwind)
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['"IBM Plex Sans"', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'monospace'],
            },
            colors: {
                cad: {
                    bg: '#0b1120',
                    surface: '#111827',
                    panel: '#1e293b',
                    border: '#334155',
                    accent: '#06b6d4',
                }
            }
        }
    }
}
