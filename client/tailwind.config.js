export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                navy: '#08122b',
                emerald: '#10b981',
                slate: '#111827',
                soft: '#17233d'
            },
            boxShadow: {
                glow: '0 20px 60px rgba(16, 185, 129, 0.14)'
            }
        }
    },
    plugins: []
}
