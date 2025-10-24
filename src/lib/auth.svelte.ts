import { goto } from "@mateothegreat/svelte5-router";
import { api } from "./api";

const state = {
    LOGGED_IN: "LOGGED_IN",
    LOGGED_OUT: "LOGGED_OUT",
    LOADING: "LOADING",
    ERROR: "ERROR",
}

type State = typeof state[keyof typeof state]

class Auth {
    constructor() {
        let token = localStorage.getItem("token");

        if (!token) {
            this.state = state.LOGGED_OUT
        }
    }

    state = $state<State>(state.LOGGED_OUT)

    async loginWithGoogle() {
        const response = await api.get("/auth/google");

        if (response.data.redirect_url) {
            window.location.href = response.data.redirect_url
        }
    }

    async loginWithGithub() {
        localStorage.setItem("token", "foobar")
    }

    hasLocalStorageToken() {
        return localStorage.getItem("token") !== null
    }

    logout() {
        this.state = state.LOGGED_OUT
    }

    isLoggedIn() {
        return this.state === state.LOGGED_IN
    }
    
    isLoggedOut() {
        return this.state === state.LOGGED_OUT
    }

    isLoading() {
        return this.state === state.LOADING
    }

}

export const auth = new Auth()