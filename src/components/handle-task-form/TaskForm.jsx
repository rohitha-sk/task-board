import React from 'react'
import { useForm } from 'react-hook-form';

let idCounter = 0;
const generateTaskId = () => `${Date.now()}-${++idCounter}`;

function TaskForm({ handleAddTask }) {

  const { register, handleSubmit, reset } = useForm();

  function onSubmit(data) {
    const newTask = {
      id: generateTaskId(),
      title: data.title,
      priority: data.priority,
      status: data.status,
      createdAt: new Date(data.createdAt).toLocaleDateString()
    };
    
    handleAddTask(newTask);
    console.log("New Task Created:", newTask);
    reset();
  }
   
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Create New Task</h2>
      
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {/* Title Input */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Title</label>
          <input 
            {...register("title", { required: true })}
            type="text" 
            placeholder="Enter task title"
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
          />
        </div>

        {/* Priority Dropdown */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Priority</label>
          <select {...register("priority", { required: true })} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer">
            <option value="" className="bg-slate-800 text-white">Select priority</option>
            <option value="low" className="bg-slate-800 text-white">Low</option>
            <option value="medium" className="bg-slate-800 text-white">Medium</option>
            <option value="high" className="bg-slate-800 text-white">High</option>
          </select>
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Status</label>
          <select {...register("status", { required: true })} className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer">
            <option value="" className="bg-slate-800 text-white">Select status</option>
            <option value="todo" className="bg-slate-800 text-white">ToDo</option>
            <option value="inprogress" className="bg-slate-800 text-white">InProgress</option>
            <option value="done" className="bg-slate-800 text-white">Done</option>
          </select>
        </div>

        {/* Date Field */}
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Due Date</label>
          <input 
            type="date" 
            {...register("createdAt", { required: true })}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 cursor-pointer"
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full py-3 mt-4 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-300 cursor-pointer"
        >
          Create Task
        </button>
      </form>
    </div>
  )
}

export default TaskForm