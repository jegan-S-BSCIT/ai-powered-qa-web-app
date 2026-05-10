export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark': {
          'bg': '#0B0F19',
          'card': '#111827',
          'border': '#1F2937',
          'text': '#E5E7EB',
          'muted': '#9CA3AF',
        },
        'accent': {
          'blue': '#0EA5E9',
          'cyan': '#06B6D4',
          'purple': '#A78BFA',
          'pink': '#EC4899',
        }
      }
    },
  },
  plugins: [],
}