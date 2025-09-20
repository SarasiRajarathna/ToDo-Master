import { useState } from 'react'


function App() {

  return (
    <>
      <div className='flex justify-center items-center min-h-screen bg-black p-4'>
        <div className='flex flex-col w-full max-w-4xl bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6 shadow-inner rounded-2xl border-4 border-gray-300'>
          <h1 className='font-bold text-5xl mb-8 bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent text-center'>ToDo Master</h1>

         <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4 mb-8'>
          <div className='flex flex-col gap-4 mb-6'>
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Date</label>   
            <input type="text" placeholder='Enter the date' className='flex-1 px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400' />
            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl hover:bg-blue-800 transition">Add Date</button>
          </div>

          <div className="flex flex-col gap-4 mb-6">
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Task</label>
            <input type="text" placeholder='Enter the task...' className='flex-1 px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400'/>
            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl hover:bg-blue-800 transition">Add Task</button>
          </div>

          <div className="flex flex-col gap-4 mb-6">
            <label className='text-white/80 text-sm font-medium flex items-center gap-2'>Due Date</label>
            <input type="text" placeholder='Enter the due date...' className='flex-1 px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400'/>
            <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl hover:bg-blue-800 transition">Add Due Date</button>
          </div>
         </div>
         
        </div>

      </div>
    </>
  )
}

export default App
