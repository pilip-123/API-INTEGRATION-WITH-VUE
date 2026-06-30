import api from './axios'

export function fetchPosts(params) {
  return api.get('/posts', { params })
}

export function fetchPost(id, config) {
  return api.get(`/posts/${id}`, config)
}

export function createPost(data) {
  return api.post('/posts', data)
}

export function updatePost(id, data, config) {
  return api.patch(`/posts/${id}`, data, config)
}

export function deletePost(id, config) {
  return api.delete(`/posts/${id}`, config)
}
