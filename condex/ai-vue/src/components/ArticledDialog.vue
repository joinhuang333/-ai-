<template>
    <el-dialog :title="isEdit ? '编辑文章' : '新增文章'" v-model="dialogVisible" width="50%">
        <h1>文章详情</h1>
        <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
            <el-form-item label="文章标题" prop="title">
                <el-input
                    v-model="form.title"
                    placeholder="请输入文章标题"
                    maxlength="200"
                    show-word-limit
                    clearable
                />
            </el-form-item>
            <el-form-item label="所属分类" prop="categoryId">
                <el-select v-model="form.categoryId" placeholder="请选择分类">
                    <el-option
                        v-for="item in props.categories"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                    />
                </el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input
                    type="textarea"
                    :rows="2"
                    v-model="form.summary"
                    placeholder="请输入文章摘要（可选，一句话概括文章内容）"
                    maxlength="200"
                    show-word-limit
                />
            </el-form-item>
            <el-form-item label="文章标签" prop="tags">
                <el-select
                    v-model="form.tags"
                    placeholder="请输入文章标签（多个标签用逗号分隔）"
                    multiple
                    filterable
                    allow-create
                    style="width: 100%"
                >
                    <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
                </el-select>
            </el-form-item>
            <el-form-item label="封面图片">
                <div class="cover-upload">
                    <el-upload
                        class="avatar-uploader"
                        action="#"
                        :before-upload="beforeUpload"
                        :http-request="handleUploadRequest"
                        accept="image/*"
                    >
                        <div v-if="!imgUrl" class="cover-placeholder">
                            <p>点击上传封面</p>
                        </div>
                        <img v-else :src="imgUrl" alt="封面图片" class="cover-image" />
                    </el-upload>
                </div>
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor
                    v-model="form.content"
                    placeholder="请输入文章内容 支持富文本格式\n\n可以使用加粗、斜体、下划线、列表、标题来丰富内容."
                    :maxCharCount="5000"
                    @change="handleContentChange"
                    @created="handleEditCreated"
                    min-height="400px"
                />
            </el-form-item>
        </el-form>
        <div v-if="btnPreview">
            <h3>内容预览</h3>
            <div v-html="form.content"></div>
        </div>
        <template #footer>
            <el-button @click="btnPreview = !btnPreview">{{
                btnPreview ? '关闭预览' : '预览效果'
            }}</el-button>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="handleSubmit" :loading="loading">{{
                isEdit ? '更新文章' : '创建文章'
            }}</el-button>
        </template>
    </el-dialog>
</template>
<script setup>
import { ElFormItem } from 'element-plus'
import { computed, reactive, ref, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import RichTextEditor from '@/components/RichTextEditor.vue'
import { createArticle, updateArticle, uploadFile } from '@/api/admin'

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article: {
        type: Object,
        default: null
    }
})
const emit = defineEmits(['update:modelValue', 'success'])
//重置标签

//统一的表单重置：所有字段恢复空白 + 清封面预览 + 清富文本内容 + 清红色校验提示
const resetForm = () => {
    form.id = ''
    form.title = ''
    form.content = ''
    form.coverImage = ''
    form.categoryId = ''
    form.summary = ''
    form.tags = []
    imgUrl.value = ''
    nextTick(() => {
        formRef.value?.clearValidate()
        if (editorInstance.value) {
            editorInstance.value.setHtml('')
        }
    })
}

//表单数据
const form = reactive({
    title: '',
    content: '',
    coverImage: '',
    categoryId: '',
    summary: '',
    tags: [],
    id: ''
})

// 必须定义在顶层，模板才能访问
const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val)
})

const isEdit = computed(() => !!props.article?.id)
//表单组件引用（模板 ref="formRef" 对应的变量）
const formRef = ref()

//监听父组件传进来的 article：有值=编辑，把文章内容填进表单；没值=新增，清空表单
watch(
    () => props.article,
    (article) => {
        if (article && article.id) {
            //——编辑模式：逐字段回填——
            form.id = article.id
            form.title = article.title || ''
            form.categoryId = article.categoryId
            form.summary = article.summary || ''
            form.content = article.content || ''
            form.coverImage = article.coverImage || ''
            imgUrl.value = article.coverImage || ''
            //标签后端存的是"焦虑,抑郁"这样的逗号字符串，多选下拉框需要的是数组，要切开
            form.tags =
                typeof article.tags === 'string'
                    ? article.tags
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean)
                    : article.tags || []
            //等 DOM 更新后：清掉红色校验提示；如果富文本编辑器已创建好，把文章内容塞进去
            nextTick(() => {
                formRef.value?.clearValidate()
                if (editorInstance.value) {
                    editorInstance.value.setHtml(form.content)
                }
            })
        } else {
            //——新增模式：所有字段恢复成空白——
            form.id = ''
            form.title = ''
            form.content = ''
            form.coverImage = ''
            form.categoryId = ''
            form.summary = ''
            form.tags = []
            imgUrl.value = ''
            nextTick(() => formRef.value?.clearValidate())
        }
    }
)

//只要弹窗关闭（取消按钮、右上角×、按 ESC 都算），就把表单重置，下次打开永远是干净的
//注意：这个 watch 必须放在 dialogVisible 声明之后，否则页面会白屏
watch(dialogVisible, (val) => {
    if (!val) resetForm()
})

//表单校验规则
const rules = reactive({
    title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
    categoryId: [{ required: true, message: '文章标题最多200个字符', trigger: 'blur' }],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        { max: 5000, message: '文章内容最多5000个字符', trigger: 'blur' }
    ]
})
const commonTags = [
    '情绪管理',
    '焦虑',
    '抑郁',
    '压力',
    '睡眠',
    '冥想',
    '正念',
    '放松',
    '心理健康',
    '自我成长',
    '人际关系',
    '工作压力',
    '学习方法',
    '生活技巧'
]
const btnPreview = ref(false)
//提交
const loading = ref(false)
const handleSubmit = () => {
    formRef.value.validate((valid, fields) => {
        if (!valid) return
        //富文本空内容判断：去掉所有 HTML 标签后没有文字，视为未填写
        const text = (form.content || '')
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, '')
            .trim()
        if (!text) {
            ElMessage.error('请输入文章内容')
            return
        }
        loading.value = true
        //组装提交数据：...form 展开全部字段；tags 数组转逗号字符串
        //（注意：是 form，不是 formData——formData 是浏览器内置类，tagArray 在本项目也不存在）
        const submitData = {
            ...form,
            tags: Array.isArray(form.tags) ? form.tags.join(',') : form.tags
        }
        //新增模式调创建接口；编辑模式调更新接口（文章 id 已包含在 form 里随请求体发送）
        if (!isEdit.value) {
            createArticle(submitData)
                .then((res) => {
                    ElMessage.success('文章创建成功')
                    dialogVisible.value = false
                    emit('success')
                })
                .catch(() => {
                    ElMessage.error('创建失败，请稍后重试')
                })
                .finally(() => {
                    loading.value = false
                })
        } else {
            updateArticle(submitData)
                .then((res) => {
                    ElMessage.success('文章更新成功')
                    dialogVisible.value = false
                    emit('success')
                })
                .catch(() => {
                    ElMessage.error('更新失败，请稍后重试')
                })
                .finally(() => {
                    loading.value = false
                })
        }
    })
}

//上传
const imgUrl = ref('')
const beforeUpload = (file) => {
    //针对上传的文件进行校验
    console.log(file)
    const isImage = file.type.startsWith('image/')
    const isLt5MB = file.size / 1024 / 1024 < 5
    if (!isImage) {
        ElMessage.error('请上传图片文件')
        return false
    }
    if (!isLt5MB) {
        ElMessage.error('图片大小不能超过5MB')
        return false
    }
    return true
}
//el-upload 自定义上传：选择图片后真正调用上传接口
const handleUploadRequest = async (option) => {
    try {
        const res = await uploadFile(option.file)
        //后端返回的图片地址（兼容字符串或 {url} 对象两种形式）
        const url = typeof res === 'string' ? res : res.url || res.path || res.fileName || ''
        if (!url) {
            ElMessage.error('上传返回的图片地址为空')
            return
        }
        imgUrl.value = url
        form.coverImage = url
        ElMessage.success('封面上传成功')
    } catch (e) {
        console.error('封面上传失败', e)
        ElMessage.error('封面上传失败')
    }
}
//富文本
const handleContentChange = (data) => {
    console.log(data, '富文本内容')
    form.content = data.html
}
const editorInstance = ref(null)
const handleEditCreated = (editor) => {
    editorInstance.value = editor
    //编辑
    if (form.content && editor) {
        nextTick(() => {
            editor.setHtml(form.content)
        })
    }
}
</script>
<style lang="scss" scoped>
.cover-placeholder {
    width: 100%;
    height: 90px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #8b949e;
    background: #f6f8fa;
}
</style>
