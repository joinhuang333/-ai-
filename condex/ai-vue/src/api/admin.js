import service from '@/utils/request'

//对外进行暴露
export function login(data) {
    return service.post('/user/login', data)
}

//文章分类树
export function categoryTree() {
    return service.get('/knowledge/category/tree')
}

//文章分页列表（参数：current 页码、size 每页条数）
export function articlePage(params) {
    return service.get('/knowledge/article/page', { params })
}
export function createArticle(data) {
    return service.post('/knowledge/article', data)
}

//更新文章（编辑已有文章时调用，请求体里必须带文章 id）
export function updateArticle(data) {
    return service.put('/knowledge/article', data)
}

//文件/图片上传（参数：File 对象，后端会以 multipart/form-data 接收）
export function uploadFile(file) {
    const formData = new FormData()
    formData.append('file', file)
    return service.post('/file/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
}

export function getArticleDetail(id) {
    return service.get(`/knowledge/article/${id}`)
}

export function deleteArticle(id) {
    return service.delete(`/knowledge/article/${id}`)
}

//修改文章状态（发布=1，下线=2，草稿=0）
export function changeArticleStatus(id, data) {
    return service.put(`/knowledge/article/${id}/status`, data)
}

export function getConsultationPage(params) {
    return service.get('/psychological-chat/sessions', { params })
}

//咨询会话详情（返回这个会话里的消息列表，点"详情"时调用）
export function getSessionDetail(sessionId) {
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

//情绪日志分页列表
export function getEmotionalPage(params) {
    return service.get('/emotion-diary/admin/page', { params })
}

//删除情绪日志
export function deleteEmotional(id) {
    return service.delete(`/emotion-diary/admin/${id}`)
}

//数据统计概览（后台首页仪表盘使用）
export function getAnalyticsOverview() {
    return service.get(`/data-analytics/overview`)
}

//退出登录
export function logout() {
    return service.post('/user/logout')
}
