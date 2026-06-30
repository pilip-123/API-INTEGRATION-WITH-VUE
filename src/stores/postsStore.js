import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as postService from '@/services/postService'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([])
  const currentPost = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')
  const currentPage = ref(1)
  const postsPerPage = 6
  const totalPosts = ref(0)

  const filteredPosts = computed(() => {
    if (!searchQuery.value) return posts.value
    const q = searchQuery.value.toLowerCase()
    return posts.value.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q),
    )
  })

  const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * postsPerPage
    return filteredPosts.value.slice(start, start + postsPerPage)
  })

  const totalPages = computed(() =>
    Math.ceil(filteredPosts.value.length / postsPerPage),
  )

  async function fetchPosts() {
    loading.value = true
    error.value = null
    try {
      const res = await postService.fetchPosts()
      posts.value = res.data
      totalPosts.value = res.data.length
    } catch (err) {
      error.value = err.message || 'Failed to fetch posts'
    } finally {
      loading.value = false
    }
  }

  async function fetchPost(id) {
    loading.value = true
    error.value = null
    try {
      const res = await postService.fetchPost(id)
      currentPost.value = res.data
      return res.data
    } catch (err) {
      error.value = err.message || 'Failed to fetch post'
      return null
    } finally {
      loading.value = false
    }
  }

  async function createPost(data) {
    const res = await postService.createPost(data)
    posts.value.unshift(res.data)
    totalPosts.value++
    return res.data
  }

  async function updatePost(id, data) {
    const res = await postService.updatePost(id, data)
    const numId = Number(id)
    const idx = posts.value.findIndex((p) => p.id === numId)
    if (idx !== -1) posts.value[idx] = res.data
    if (currentPost.value?.id === numId) currentPost.value = res.data
    return res.data
  }

  async function deletePost(id) {
    const previous = posts.value
    const numId = Number(id)
    posts.value = posts.value.filter((p) => p.id !== numId)
    totalPosts.value--
    try {
      await postService.deletePost(id)
    } catch {
      posts.value = previous
      totalPosts.value++
      throw new Error('Failed to delete post')
    }
  }

  function setSearch(query) {
    searchQuery.value = query
    currentPage.value = 1
  }

  function setPage(page) {
    currentPage.value = page
  }

  return {
    posts,
    currentPost,
    loading,
    error,
    searchQuery,
    currentPage,
    postsPerPage,
    totalPosts,
    filteredPosts,
    paginatedPosts,
    totalPages,
    fetchPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost,
    setSearch,
    setPage,
  }
})
