import { ENV } from '@/config/env'
// import { $CookieKey, getCookie } from '@/modules/core/hooks/useCookies'
import axios from 'axios'
//import { $CookieKey } from "./modules/core/enum";
//import { getCookie } from "./modules/core/hooks/useCookies";

const baseURL = `${ENV.SERVER_URL.href}`
function getAuthToken(): string | null {
  return localStorage.getItem('session_token') || sessionStorage.getItem('session_token')
}
const api = axios.create({
  baseURL,
})

const baseApi = axios.create({
  baseURL: ENV.SERVER_URL.origin,
})





baseApi.interceptors.request.use((config) => {
  
  return config
})

api.interceptors.request.use((config) => {
  
  config.headers['X-Parse-Session-Token'] = getAuthToken()
  return config
})



export { api, baseApi}
