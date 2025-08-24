import { defineStore } from "pinia";
export const useAuthStore = defineStore("auth", {
    state: () => ({
        isAuthenticated: false,
        user: {},
        authToken: "",
        isLoading: false,
    }),
    actions: {
        async login() {
            try {
                this.isAuthenticated = true;
            }
            catch (error) {
                console.error("Login failed:", error);
                this.isPopupUnauthorized = true;
            }
        },
        setUser(params) {
            this.user = { ...params };
        },
        logout() {
            this.authToken = undefined;
            localStorage.removeItem('auth_token');
            this.isAuthenticated = false;
        },
        updateToken(token) {
            this.authToken = token;
            this.isAuthenticated = true;
            localStorage.setItem('auth_token', token);
        },
        setLoading(value) {
            this.isLoading = value;
        }
    },
});
