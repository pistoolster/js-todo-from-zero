const readline = require('readline')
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

// 创建readline接口
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// 显示帮助信息
function showHelp() {
    console.log('\n📖 可用命令:')
    console.log('  add <任务内容> [优先级]  - 添加任务 (优先级: low/medium/high/urgent)')
    console.log('  list [过滤器]            - 列出任务 (过滤器: all/done/pending/high/medium/low)')
    console.log('  toggle <索引>            - 切换任务状态')
    console.log('  edit <索引> <新内容>     - 编辑任务内容')
    console.log('  delete <索引>            - 删除任务')
    console.log('  search <关键词>          - 搜索任务')
    console.log('  stats                    - 显示统计信息')
    console.log('  clear                    - 清空所有任务')
    console.log('  help                     - 显示帮助信息')
    console.log('  exit                     - 退出程序')
    console.log('\n💡 示例:')
    console.log('  add 学习JavaScript high')
    console.log('  list pending')
    console.log('  toggle 1')
    console.log('  search 学习')
}

// 解析命令
function parseCommand(input) {
    const parts = input.trim().split(' ')
    const command = parts[0].toLowerCase()
    const args = parts.slice(1)
    return { command, args }
}

// 处理添加任务命令
function handleAdd(args) {
    if (args.length === 0) {
        console.log('❌ 请提供任务内容')
        return
    }
    
    const text = args[0]
    const priority = args[1] || 'medium'
    
    addTodo(text, priority)
}

// 处理列出任务命令
function handleList(args) {
    const filter = args[0] || 'all'
    listTodos(filter)
}

// 处理切换任务状态命令
function handleToggle(args) {
    if (args.length === 0) {
        console.log('❌ 请提供任务索引')
        return
    }
    
    const index = parseInt(args[0]) - 1 // 用户输入从1开始，转换为从0开始
    toggleTodo(index)
}

// 处理编辑任务命令
function handleEdit(args) {
    if (args.length < 2) {
        console.log('❌ 请提供任务索引和新内容')
        return
    }
    
    const index = parseInt(args[0]) - 1
    const newText = args.slice(1).join(' ')
    editTodo(index, newText)
}

// 处理删除任务命令
function handleDelete(args) {
    if (args.length === 0) {
        console.log('❌ 请提供任务索引')
        return
    }
    
    const index = parseInt(args[0]) - 1
    removeTodo(index)
}

// 处理搜索命令
function handleSearch(args) {
    if (args.length === 0) {
        console.log('❌ 请提供搜索关键词')
        return
    }
    
    const keyword = args.join(' ')
    searchTodos(keyword)
}

// 处理统计命令
function handleStats() {
    getStats()
}

// 处理清空命令
function handleClear() {
    rl.question('⚠️ 确定要清空所有任务吗？(y/N): ', (answer) => {
        if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
            clearAllTodos()
        } else {
            console.log('❌ 操作已取消')
        }
        promptUser()
    })
}

// 主命令处理器
function handleCommand(input) {
    const { command, args } = parseCommand(input)
    
    switch (command) {
        case 'add':
            handleAdd(args)
            break
        case 'list':
            handleList(args)
            break
        case 'toggle':
            handleToggle(args)
            break
        case 'edit':
            handleEdit(args)
            break
        case 'delete':
            handleDelete(args)
            break
        case 'search':
            handleSearch(args)
            break
        case 'stats':
            handleStats()
            break
        case 'clear':
            handleClear()
            return // 不调用promptUser，因为clear会自己处理
        case 'help':
            showHelp()
            break
        case 'exit':
        case 'quit':
            console.log('👋 再见！')
            rl.close()
            return
        case '':
            // 空输入，不做任何处理
            break
        default:
            console.log(`❌ 未知命令: ${command}`)
            console.log('💡 输入 help 查看可用命令')
    }
    
    promptUser()
}

// 提示用户输入
function promptUser() {
    rl.question('\n📝 请输入命令 (输入 help 查看帮助): ', handleCommand)
}

// 启动CLI
function startCLI() {
    console.log('🚀 欢迎使用交互式Todo应用！')
    console.log('💡 输入 help 查看可用命令')
    showHelp()
    promptUser()
}

// 如果直接运行此文件，启动CLI
if (require.main === module) {
    startCLI()
}

module.exports = { startCLI } 