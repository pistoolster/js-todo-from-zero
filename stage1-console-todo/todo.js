const { todos } = require('./data')
const fs = require('fs')
const path = require('path')
const { format, addDays } = require('date-fns')

// 数据文件路径
const DATA_FILE = path.join(__dirname, 'todos.json')

// 验证优先级
function isValidPriority(priority) {
    return ['low', 'medium', 'high', 'urgent'].includes(priority)
}

// 验证任务文本
function isValidText(text) {
    return typeof text === 'string' && text.trim().length > 0
}

// 生成唯一ID
function generateUniqueId() {
    let id = Date.now()
    while (todos.some(todo => todo.id === id)) {
        id++
    }
    return id
}

// 加载数据
function loadTodos() {
    try {
        if (fs.existsSync(DATA_FILE)) { 
            const data = fs.readFileSync(DATA_FILE, 'utf8')
            const loadedTodos = JSON.parse(data)
            todos.length = 0 // 清空数组
            todos.push(...loadedTodos) // 加载数据
            console.log('📂 数据加载成功')
        }
    } catch (error) {
        console.log('❌ 加载数据失败:', error.message)
    }
}

// 保存数据
function saveTodos() {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2))
    } catch (error) {
        console.log('❌ 保存数据失败:', error.message)
    }
}

// 添加任务
function addTodo(text, priority = 'medium') {
    // 输入验证
    if (!isValidText(text)) {
        console.log('❌ 任务内容不能为空')
        return false
    }
    
    if (!isValidPriority(priority)) {
        console.log('❌ 无效的优先级，使用默认值 medium')
        priority = 'medium'
    }
    
    const todo = {
        id: generateUniqueId(), // 确保ID唯一
        text: text.trim(),
        done: false,
        priority,
        createdAt: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        dueDate: format(addDays(new Date(), 3), 'yyyy-MM-dd HH:mm:ss') // 修复日期计算
    }
    todos.push(todo)
    saveTodos()
    console.log(`✅ 任务已添加: ${text} ${getPriorityEmoji(priority)}`)
    return true
}

// 编辑任务
function editTodo(index, newText, newPriority) {
    if (!(index >= 0 && index < todos.length)) {
        console.log(`❌ 无效的索引：${index}`)
        return false
    }
    
    const todo = todos[index]
    
    if (newText && !isValidText(newText)) {
        console.log('❌ 任务内容不能为空')
        return false
    }
    
    if (newPriority && !isValidPriority(newPriority)) {
        console.log('❌ 无效的优先级')
        return false
    }
    
    if (newText) todo.text = newText.trim()
    if (newPriority) todo.priority = newPriority
    
    saveTodos()
    console.log(`✏️ 任务已更新: ${todo.text}`)
    return true
}

// 删除任务
function removeTodo(index) {
    if (index >= 0 && index < todos.length) {
        const removedTodo = todos.splice(index, 1)[0]
        saveTodos()
        console.log(`❌ 已删除任务: ${removedTodo.text}`)
        return true
    } else {
        console.log(`❌ 无效的索引：${index}`)
        return false
    }
}

// 切换任务完成状态
function toggleTodo(index) {
    if (index >= 0 && index < todos.length) {
        todos[index].done = !todos[index].done
        saveTodos()
        const status = todos[index].done ? '完成' : '未完成'
        console.log(`🔄 任务状态已切换: ${todos[index].text} (${status})`)
        return true
    } else {
        console.log(`❌ 无效的索引：${index}`)
        return false
    }
}

// 列出所有任务
function listTodos(filter = 'all') {
    let filteredTodos = todos
    let filterName = '全部'
    
    // 根据过滤条件筛选任务
    switch (filter) {
        case 'done':
            filteredTodos = todos.filter(todo => todo.done)
            filterName = '已完成'
            break
        case 'pending':
            filteredTodos = todos.filter(todo => !todo.done)
            filterName = '待完成'
            break
        case 'urgent':
            filteredTodos = todos.filter(todo => todo.priority === 'urgent')
            filterName = '紧急'
            break
        case 'high':
            filteredTodos = todos.filter(todo => todo.priority === 'high')
            filterName = '高优先级'
            break
        case 'medium':
            filteredTodos = todos.filter(todo => todo.priority === 'medium')
            filterName = '中优先级'
            break
        case 'low':
            filteredTodos = todos.filter(todo => todo.priority === 'low')
            filterName = '低优先级'
            break
    }
    
    if (filteredTodos.length === 0) {
        console.log(`📝 暂无${filterName}任务`)
        return
    }
    
    console.log(`\n📋 ${filterName}任务列表 (${filteredTodos.length} 个):`)
    filteredTodos.forEach((todo, i) => {
        const status = todo.done ? '[✔]' : '[ ]'
        const priority = getPriorityEmoji(todo.priority)
        const date = todo.createdAt
        const dueDate = todo.dueDate
        console.log(`${i + 1}. ${status} ${priority} ${todo.text}`)
        console.log(`   创建时间: ${date} | 截止时间: ${dueDate}`)
    })
}

// 搜索任务
function searchTodos(keyword) {
    if (!keyword || keyword.trim().length === 0) {
        console.log('❌ 搜索关键词不能为空')
        return
    }
    
    const results = todos.filter(todo => 
        todo.text.toLowerCase().includes(keyword.toLowerCase())
    )
    
    if (results.length === 0) {
        console.log(`🔍 未找到包含 "${keyword}" 的任务`)
        return
    }
    
    console.log(`\n🔍 搜索结果 (${results.length} 个):`)
    results.forEach((todo, i) => {
        const status = todo.done ? '[✔]' : '[ ]'
        const priority = getPriorityEmoji(todo.priority)
        console.log(`${i + 1}. ${status} ${priority} ${todo.text}`)
    })
}

// 获取优先级表情符号
function getPriorityEmoji(priority) {
    switch (priority) {
        case 'urgent': return '🔥'
        case 'high': return '🔴'
        case 'medium': return '🟡'
        case 'low': return '🟢'
        default: return '🟡'
    }
}

// 统计信息
function getStats() {
    const total = todos.length
    const done = todos.filter(todo => todo.done).length
    const pending = total - done
    
    const priorityStats = {
        urgent: todos.filter(todo => todo.priority === 'urgent').length,
        high: todos.filter(todo => todo.priority === 'high').length,
        medium: todos.filter(todo => todo.priority === 'medium').length,
        low: todos.filter(todo => todo.priority === 'low').length
    }
    
    console.log('\n📊 任务统计:')
    console.log(`总任务数: ${total}`)
    console.log(`已完成: ${done}`)
    console.log(`待完成: ${pending}`)
    console.log(`完成率: ${total > 0 ? Math.round((done / total) * 100) : 0}%`)
    
    console.log('\n📈 优先级分布:')
    console.log(`🔥 紧急: ${priorityStats.urgent}`)
    console.log(`🔴 高优先级: ${priorityStats.high}`)
    console.log(`🟡 中优先级: ${priorityStats.medium}`)
    console.log(`🟢 低优先级: ${priorityStats.low}`)
}

// 清空所有任务
function clearAllTodos() {
    if (todos.length === 0) {
        console.log('📝 任务列表已经是空的')
        return
    }
    
    todos.length = 0
    saveTodos()
    console.log('🗑️ 所有任务已清空')
}

// 初始化时加载数据
loadTodos()

module.exports = { 
    addTodo,
    editTodo,
    removeTodo, 
    listTodos, 
    toggleTodo, 
    searchTodos, 
    getStats,
    clearAllTodos,
    loadTodos,
    saveTodos
}
