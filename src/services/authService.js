import api from './axios'

export function loginUser(id) {
  return api.get(`/users/${id}`)
}
