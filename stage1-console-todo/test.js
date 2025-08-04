const { 
    addTodo, 
    removeTodo, 
    listTodos, 
    toggleTodo, 
    searchTodos, 
    getStats,
    editTodo,
    clearAllTodos
} = require('./todo')

console.log('🧪 开始功能测试...\n')

// 测试1: 添加任务
console.log('📝 测试1: 添加任务')
addTodo('测试任务1', 'high')
addTodo('测试任务2', 'medium')
addTodo('测试任务3', 'low')
addTodo('学习JavaScript', 'urgent')

// 测试2: 列出所有任务
console.log('\n📋 测试2: 列出所有任务')
listTodos()

// 测试3: 按优先级过滤
console.log('\n🔍 测试3: 按优先级过滤')
listTodos('high')
listTodos('urgent')

// 测试4: 切换任务状态
console.log('\n🔄 测试4: 切换任务状态')
toggleTodo(0)
toggleTodo(1)

// 测试5: 列出待完成任务
console.log('\n📋 测试5: 列出待完成任务')
listTodos('pending')

// 测试6: 搜索任务
console.log('\n🔍 测试6: 搜索任务')
searchTodos('测试')
searchTodos('学习')

// 测试7: 编辑任务
console.log('\n✏️ 测试7: 编辑任务')
editTodo(0, '已修改的测试任务1', 'low')

// 测试8: 显示统计信息
console.log('\n📊 测试8: 显示统计信息')
getStats()

// 测试9: 删除任务
console.log('\n❌ 测试9: 删除任务')
removeTodo(2)

// 测试10: 最终状态
console.log('\n📋 测试10: 最终任务列表')
listTodos()

// 测试11: 输入验证
console.log('\n✅ 测试11: 输入验证')
addTodo('', 'high') // 应该失败
addTodo('有效任务', 'invalid') // 应该使用默认优先级
searchTodos('') // 应该失败

console.log('\n🎉 功能测试完成！')
console.log('💡 运行 npm run cli 启动交互式界面') 