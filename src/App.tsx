import React, { useState } from 'react';

function TodoApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useState([
    { id: 1, text: '完成项目报告', category: '工作', completed: false },
    { id: 2, text: '购买生活用品', category: '个人', completed: true },
    { id: 3, text: '健身1小时', category: '健康', completed: false },
    { id: 4, text: '阅读技术文章', category: '学习', completed: false },
    { id: 5, text: '家庭聚餐', category: '社交', completed: true }
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [newCategory, setNewCategory] = useState('');

  const categories = ['全部', '工作', '个人', '健康', '学习', '社交'];

  const addTodo = () => {
    if (newTodo.trim() === '') return;
    const newTodoItem = {
      id: todos.length + 1,
      text: newTodo,
      category: selectedCategory === '全部' ? '个人' : selectedCategory,
      completed: false
    };
    setTodos([...todos, newTodoItem]);
    setNewTodo('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addCategory = () => {
    if (newCategory.trim() === '' || categories.includes(newCategory)) return;
    categories.push(newCategory);
    setNewCategory('');
  };

  const filteredTodos = selectedCategory === '全部' 
    ? todos 
    : todos.filter(todo => todo.category === selectedCategory);

  const bgColor = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = darkMode ? 'text-white' : 'text-gray-800';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';
  const inputBg = darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgColor} ${textColor} p-4 md:p-8`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">待办事项</h1>
            <p className="text-gray-500">管理您的任务和分类</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`mt-4 md:mt-0 px-4 py-2 rounded-lg font-medium transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} ${textColor}`}
          >
            {darkMode ? '切换到浅色模式' : '切换到深色模式'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className={`${cardBg} rounded-xl shadow-lg p-6 ${borderColor} border`}>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  placeholder="添加新的待办事项..."
                  className={`flex-grow px-4 py-3 rounded-lg border ${borderColor} focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputBg}`}
                />
                <button
                  onClick={addTodo}
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  添加
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === category 
                      ? 'bg-blue-600 text-white' 
                      : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredTodos.map(todo => (
                  <div
                    key={todo.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${borderColor} transition-colors ${darkMode ? 'hover:bg-gray-750' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${todo.completed 
                          ? 'bg-green-500 border-green-500' 
                          : `border-gray-400 ${darkMode ? 'hover:border-gray-300' : 'hover:border-gray-500'}`
                        }`}
                      >
                        {todo.completed && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                      <div>
                        <p className={`font-medium ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                          {todo.text}
                        </p>
                        <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                          {todo.category}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-red-500 hover:text-red-600 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="flex items-center justify-between text-sm">
                  <span>
                    总计: {todos.length} 项 | 已完成: {todos.filter(t => t.completed).length} 项
                  </span>
                  <span className="text-gray-500">
                    {filteredTodos.length} 项显示中
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className={`${cardBg} rounded-xl shadow-lg p-6 ${borderColor} border h-fit`}>
            <h2 className="text-xl font-bold mb-4">管理分类</h2>
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                  placeholder="添加新分类..."
                  className={`flex-grow px-4 py-2 rounded-lg border ${borderColor} focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputBg}`}
                />
                <button
                  onClick={addCategory}
                  className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  添加
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium text-gray-500">现有分类</h3>
                <div className="space-y-2">
                  {categories.filter(cat => cat !== '全部').map(category => (
                    <div key={category} className="flex items-center justify-between p-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                      <span className="font-medium">{category}</span>
                      <span className="text-sm text-gray-500">
                        {todos.filter(todo => todo.category === category).length} 项
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoApp;