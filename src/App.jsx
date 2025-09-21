import { useState } from 'react'


function App() {
  const [tasks, setTasks] = useState([])
  const [formData, setFormData] = useState({
    date: '',
    task: '',
    dueDate: ''
  })

  const handleInputChange = (field, value) => {
  setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addTask = () => {
  if (formData.task.trim()) {
    const newTask = {
      id: Date.now(),
      date: formData.date || new Date().toISOString().split('T')[0],
      task: formData.task.trim(),
      dueDate: formData.dueDate,
      completed: false,
      createdAt: new Date().toLocaleTimeString()
    }
    setTasks(prev => [newTask, ...prev])
    setFormData({ date: '', task: '', dueDate: '' })
   }
  }

  const toggleComplete = (id) => {
  setTasks(prev => prev.map(task => 
    task.id === id ? { ...task, completed: !task.completed } : task
   ))
  }
  const deleteTask = (id) => {
  setTasks(prev => prev.filter(task => task.id !== id))
  }

  const handleKeyPress = (e) => {
  if (e.key === 'Enter') {
    addTask()
   }
  }
  return (
    <>
      <div className='flex justify-center items-center min-h-screen bg-black p-4'>
        <div className='flex flex-col w-full max-w-4xl bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6 shadow-inner rounded-2xl border-4 border-gray-300'>
          <h1 className='font-bold text-5xl mb-8 bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent text-center'>ToDo Master</h1>

         <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4 mb-8'>
          <div className='flex flex-col gap-4 mb-6'>
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Date</label>   
            <input 
             type="date" 
             placeholder='Enter the date' 
             value={formData.date} 
             onChange={(e) => handleInputChange('date', e.target.value)}
             onKeyPress={handleKeyPress}
             className='flex-1 px-4 py-2 bg-inherit border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 text-white'/>
          </div>

          <div className="flex flex-col gap-4 mb-6">
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Task</label>
            <input 
             type="text" 
             placeholder='Enter the task...' 
             value={formData.task} 
             onChange={(e) => handleInputChange('task', e.target.value)}
             onKeyPress={handleKeyPress}
             className='flex-1 px-4 py-2 bg-inherit border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 text-white'/>
          </div>

          <div className="flex flex-col gap-4 mb-6">
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Due Date</label>
            <input 
             type="date" 
             placeholder='Enter the due date...' 
             value={formData.dueDate} 
             onChange={(e) => handleInputChange('dueDate', e.target.value)}
             onKeyPress={handleKeyPress}
             className='flex-1 px-4 py-2 bg-inherit border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 text-white'/>
          </div>
         </div>

         <div className="flex justify-center mb-8">
          <button 
           onClick={addTask} 
           disabled={!formData.task.trim()} 
           className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed"> Add Task</button>
         </div>

         <div className="space-y-4">
          {tasks.length === 0 ? (
           <div>
            <h3 className='text-white/80 text-2xl font-medium mb-2 text-center'>No tasks yet</h3>
            <p className="text-white/60 text-center">Add one above!</p>
           </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="flex justify-between items-center bg-white/10 text-white p-4 rounded-xl shadow-md"
              >
                <div>
                  <p
                    className={`text-lg font-semibold ${
                      task.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {task.task}
                  </p>
                  <p className="text-sm text-gray-300">
                    Start: {task.date} | Due: {task.dueDate || "N/A"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="px-3 py-1 rounded-lg bg-green-600 hover:bg-green-700"
                  >
                    {task.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
         </div>
         
         
        </div>

      </div>
    </>
  )
}

export default App
