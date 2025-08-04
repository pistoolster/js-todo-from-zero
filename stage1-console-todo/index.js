const { 
    addTodo, 
    removeTodo, 
    listTodos, 
    toggleTodo, 
    searchTodos, 
    getStats 
} = require('./todo')

console.log('🚀 欢迎使用增强版Todo应用！\n')

// 添加一些示例任务
addTodo('学习 JavaScript 基础语法', 'high')
addTodo('完成控制台版Todo项目', 'high')
addTodo('学习DOM操作', 'medium')
addTodo('准备午餐', 'low')
addTodo('阅读技术文档', 'medium')

console.log('\n📋 显示所有任务：')
listTodos()

console.log('\n📋 显示高优先级任务：')
listTodos('high')

console.log('\n🔄 切换第1个任务状态：')
toggleTodo(0)

console.log('\n📋 显示待完成任务：')
listTodos('pending')

console.log('\n🔍 搜索包含"学习"的任务：')
searchTodos('学习')

console.log('\n❌ 删除第3个任务：')
removeTodo(2)

console.log('\n📋 删除后的任务列表：')
listTodos()

console.log('\n📊 显示统计信息：')
getStats()

console.log('\n✨ 演示完成！数据已自动保存到 todos.json 文件中。')
