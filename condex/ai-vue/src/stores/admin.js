import { defineStore } from 'pinia'
import { ref } from 'vue'
import service from '../utils/request'

export const useAdminStore = defineStore('admin', () => {
    const isCollapse = ref(false)

    const toggleCollapse = () => {
        isCollapse.value = !isCollapse.value
    }

    return {
        isCollapse,
        toggleCollapse
    }
})
export function categoryTree() {
    return service.get('/knowledge/category/tree', data)
}

export function articlePage(params) {
    return service.get('/http://159.75.169.224:1235/api/knowlege/article/page', { params })
}
export function changeArticleStatus(id, data) {
    return service.put(`/knowledge/article/${id}/status`, data)
}
function deleteArticle(id, data) {
    return service.delete(`/knowledge/article/${id}`, data)
}
export function getSessionDetail(sessionId) {
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

export function getEmotionalLog(params) {
    return service.get('/emotion-diary/admin/page', { params })
}

export function deleteEmotional(id) {
    return service.delete(`/emotion-diary/admin/${id}`)
}

export function getAnalyticsOverview() {
    return service.get('/data-analytics/overview')
}
