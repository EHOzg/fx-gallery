// src/stores/theme.ts
import { defineStore } from 'pinia'
import colorsData from '@/assets/color/chinese-traditional-colors.json'
import type { ColorItem } from '@/types/color'

export const useThemeStore = defineStore('theme', {
    state: () => ({
        current: {
            name: '妃色',
            rgb: '237,87,54',
            cmyk: '1,81,87,0',
            hex: '#ED5736',
            colorDesc: '妃红色：古同“绯”，粉红色。杨妃色 湘妃色 粉红皆同义。',
        } as ColorItem,
        list: colorsData.colors as ColorItem[],
        dark: false,
    }),

    actions: {
        setPrimary(color: ColorItem) {
            this.current = color
            document.documentElement.style.setProperty('--primary', color.rgb)
            document.documentElement.style.setProperty('--primary-foreground', this.getForeground(color.hex))
            localStorage.setItem('theme-primary', JSON.stringify(color))
        },

        getForeground(hex: string): string {
            const r = parseInt(hex.slice(1, 3), 16)
            const g = parseInt(hex.slice(3, 5), 16)
            const b = parseInt(hex.slice(5, 7), 16)
            const luma = 0.299 * r + 0.587 * g + 0.114 * b
            return luma > 140 ? '0,0,0' : '255,255,255'
        },

        toggleDark() {
            this.dark = !this.dark
            this.dark
                ? document.documentElement.classList.add('dark')
                : document.documentElement.classList.remove('dark')
            localStorage.setItem('theme-dark', this.dark.toString())
        },

        init() {
            const saved = localStorage.getItem('theme-primary')
            if (saved) {
                const color = JSON.parse(saved) as ColorItem
                const found = this.list.find(c => c.name === color.name)
                if (found) this.setPrimary(found)
            }

            const dark = localStorage.getItem('theme-dark')
            if (dark === 'true' || (!dark && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                this.dark = true
                document.documentElement.classList.add('dark')
            }
        },
    },
})