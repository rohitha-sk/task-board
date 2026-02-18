import React, { useState } from 'react'
import Task from './tasks/Task'
import TaskForm from './handle-task-form/TaskForm';


function TaskTable() {
    const[showTaskForm,setShowTaskForm] = useState(false);
    const[tasks,setTasks] = useState([]);


     const handleMoveTask = (updatedTask) => {
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === updatedTask.id ? updatedTask : task
            )
        );
    };

    const handleAddTask = (newTask) => {
        setTasks(prevTasks => [...prevTasks, newTask]);
    }


 const todoTasks = tasks.filter(task => task.status === 'todo');
 const inProgressTasks = tasks.filter(task => task.status === 'inprogress');
 const doneTasks = tasks.filter(task => task.status === 'done');

 console.log(todoTasks.length);

  return (
   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
        Task Board
      </h1>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-3 gap-6 items-start">
          {/* ToDo Column */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-white/20 flex items-center gap-2">
              <span className="w-3 h-3 bg-red-400 rounded-full"></span>
              ToDo     <span>{todoTasks.length}</span>
            </h2>
            <div className="space-y-4">
              {/* Task Card 1 */}
          
             <Task tasks={todoTasks} onMoveTask={handleMoveTask} />

           
            </div>
            <button onClick={() => setShowTaskForm(prev => !prev)} className="mb-5 cursor-pointer w-full mt-4 py-3 bg-orange-700 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all duration-300">
              Add New Task
            </button>
             
            {showTaskForm && <TaskForm handleAddTask={handleAddTask} />}
          </div>

          {/* InProgress Column */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-white/20 flex items-center gap-2">
              <span className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></span>
              InProgress <span>{inProgressTasks.length}</span>
            </h2>
            <div className="space-y-4">
              {/* Task Card 1 */}
              <Task tasks={inProgressTasks} onMoveTask={handleMoveTask} />

        
            </div>
          </div>

          {/* Done Column */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-white/20 flex items-center gap-2">
              <span className="w-3 h-3 bg-green-400 rounded-full"></span>
              Done <span>{doneTasks.length}</span>
            </h2>
            <div className="space-y-4">
              {/* Task Card 1 */}
             <Task tasks={doneTasks} onMoveTask={handleMoveTask} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskTable