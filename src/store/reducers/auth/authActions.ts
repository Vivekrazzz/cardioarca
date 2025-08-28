// src/store/authActions.ts

import type { AppDispatch } from '@/store/store'
import { loginStart, loginSuccess, loginFailure, logout } from './authSlice'
import baseApi from '@/plugins/axios'
import { removeTokens, saveTokens } from '@/lib/helpers/tokenStorage.helper'

interface LoginData {
    email: string
    password: string
}

export const loginUser = (data: LoginData) => async (dispatch: AppDispatch) => {
    try {
        dispatch(loginStart())
        const res = await baseApi.post('/login', data)
        dispatch(
            loginSuccess({
                user: res.data.user,
                accessToken: res.data.accessToken,
                refreshToken: res.data.refreshToken
            })
        )
        saveTokens({
            access_token: res.data.accessToken,
            refresh_token: res.data.refreshToken
        })
    } catch (err: any) {
        dispatch(loginFailure(err.response?.data?.message || 'Login failed'))
    }
}

export const logoutUser = () => (dispatch: AppDispatch) => {
    dispatch(logout())
    removeTokens()
}
