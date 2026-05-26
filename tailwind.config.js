/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'game-green': '#58CC02',
        'game-blue': '#1CB0F6',
        'game-purple': '#CE82FF',
        'game-orange': '#FF9600',
        'game-red': '#FF4B4B',
        'game-gold': '#FFC800',
        'game-bg': '#FFF8E7',
        // 深色文字级 token：用于白底卡片上的阶段文字，保证 WCAG AA 可读性
        'game-green-text': '#3F8502',
        'game-blue-text': '#0F8BC2',
        'game-red-text': '#D93A3A',
        'game-gold-text': '#B8860B',
      },
      boxShadow: {
        'card': '0 4px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-raised': '0 8px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
        'card-glow': '0 0 40px rgba(255,200,0,0.25), 0 8px 30px rgba(0,0,0,0.10)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-strong': 'pulse 0.6s ease-in-out infinite',
        'pop-in': 'popIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        // 宠物待机：缓慢上下浮动 + 呼吸缩放
        'pet-idle': 'petFloat 3s ease-in-out infinite, petBreathe 4s ease-in-out infinite',
        // 地面阴影随浮动变化
        'pet-shadow': 'petShadow 4s ease-in-out infinite',
        // 环境光晕脉冲
        'pet-glow': 'petGlow 5s ease-in-out infinite',
        // 喂食弹性缩放
        'pet-feed': 'petPop 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        // 进度条满经验流光
        'shimmer': 'shimmer 2s linear infinite',
        // 进化按钮呼吸金光
        'evolve-glow': 'evolveGlow 1.5s ease-in-out infinite',
        // 飘字上升淡出
        'float-up': 'floatUp 1.5s ease-out forwards',
        // 全屏闪烁
        'screen-flash': 'screenFlash 0.6s ease-out',
        // 进化成功标题
        'evolve-title': 'evolveTitle 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        popIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '80%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        petFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        petBreathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.06)' },
          '50%': { transform: 'scale(1.03)' },
          '75%': { transform: 'scale(1.07)' },
        },
        petShadow: {
          '0%, 100%': { transform: 'scaleX(1)', opacity: '0.5' },
          '50%': { transform: 'scaleX(0.7)', opacity: '0.25' },
        },
        petGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.3' },
          '25%': { transform: 'scale(1.15)', opacity: '0.5' },
          '50%': { transform: 'scale(1.05)', opacity: '0.35' },
          '75%': { transform: 'scale(1.2)', opacity: '0.5' },
        },
        petPop: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.15)' },
          '60%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        evolveGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(255, 200, 0, 0.4), 0 0 60px rgba(255, 200, 0, 0.1)',
            transform: 'scale(1)',
          },
          '50%': {
            boxShadow: '0 0 40px rgba(255, 200, 0, 0.8), 0 0 100px rgba(255, 200, 0, 0.3)',
            transform: 'scale(1.05)',
          },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-80px)', opacity: '0' },
        },
        screenFlash: {
          '0%': { opacity: '1' },
          '60%': { opacity: '0.6' },
          '100%': { opacity: '0' },
        },
        evolveTitle: {
          '0%': { transform: 'scale(0) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
