import api from './axios'

export function fetchUsers() {
  return api.get('/users')
}

export function fetchUser(id, config) {
  return api.get(`/users/${id}`, config)
}
