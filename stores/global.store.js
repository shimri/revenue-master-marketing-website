import { defineStore } from 'pinia'


export const useGlobalStore = defineStore('global', {
    // This is the store state
    state: () => ({
        isMobileMenuOpen: false,
        currentMenuItem: null,
    }),
    actions: {
        toggleMobileMenu() {
            this.isMobileMenuOpen = !this.isMobileMenuOpen
        },
    },
})