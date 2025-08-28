/*
 *
 *  * Copyright (c) 2023 TechAxis.
 *  * All rights reserved.
 *  * Redistribution and use in source and binary forms, with or without modification, are not permitted.
 *
 */

import { BASE_URL } from '../config/baseURL'
import { redirect } from 'react-router-dom'
import { removeTokens, saveTokens } from '@/lib/helpers/tokenStorage.helper'
import axios, { type AxiosInstance, type AxiosError, type AxiosResponse, type CancelTokenSource, type InternalAxiosRequestConfig } from 'axios'

let cancelTokenSources: CancelTokenSource[] = []
const onRequest = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const access_token = localStorage.getItem('access_token')

    // Ensure headers object exists
    config.headers = config.headers || {}

    // Type assertion to satisfy TypeScript
    ;(config.headers as Record<string, string>)['Authorization'] = `Bearer ${access_token}`
    return config
}

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error)
}

const onResponse = (response: AxiosResponse): any => {
    return {
        data: response.data.data,
        status: response.status
    }
}
const onResponseError = async (error: any): Promise<AxiosError> => {
    if (error.response.data?.messageCode === 'TOKEN_EXPIRED') {
        localStorage.clear()
        window.location.reload()
        if (cancelTokenSources.length > 0) {
            // Cancel all ongoing requests
            cancelTokenSources.forEach((source) => {
                source.cancel('Token expired')
            })
            cancelTokenSources = []
        }

        const storedToken = localStorage.getItem('refresh_token')
        if (storedToken) {
            try {
                const res = await axios.post(
                    `${BASE_URL}/refresh-token`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${storedToken}`
                        }
                    }
                )
                const access_token = res.data.data.access_token
                const refresh_token = res.data.data.refresh_token

                saveTokens({ access_token, refresh_token })
                const userProfile = res?.data?.data?.userProfile ?? {}
                if (Object.keys(userProfile).length > 0 && !Object.is(userProfile, {})) {
                    //   store.dispatch(setUserProfile(userProfile));
                }
                location.reload()
                return error
            } catch (error) {
                removeTokens()
                // store.dispatch(logoutUser());
                redirect('/')
                return Promise.reject(error)
            }
        }
    }

    const errorVal = error?.response?.data?.error
    // Add your error handling logic here

    return Promise.reject(error?.response?.data?.message)
}

export const setupInterceptorsTo = (axiosInstance: AxiosInstance): AxiosInstance => {
    axiosInstance.interceptors.request.use(onRequest, onRequestError)
    axiosInstance.interceptors.response.use(onResponse, onResponseError)
    return axiosInstance
}

const baseAxios: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

const baseApi = setupInterceptorsTo(baseAxios)

export default baseApi
