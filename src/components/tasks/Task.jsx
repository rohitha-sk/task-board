
import TaskMoverButton from './TaskMoverButton'

function Task({ tasks, onMoveTask }) {

    const leftArrow = "M9 5l7 7-7 7";
    const rightArrow = "M15 19l-7-7 7-7";
    if(tasks.length === 0){
        return <span className="text-white">No tasks found</span>;
    }

  return (
   <div className="flex flex-col gap-4">
        {tasks.map((task)=>(
            
            <div key={task.id} className="flex items-center gap-2">
                {task.status === 'inprogress' || task.status === 'done' ? <TaskMoverButton arrowDirection={rightArrow} status={task.status} task={task} onMoveTask={onMoveTask} /> : null }
                <div className="flex-1 bg-white/20 backdrop-blur rounded-xl p-4 shadow-lg hover:bg-white/25 transition-all duration-300 border border-white/10 relative">
                  <span className="text-white/40 text-xs font-mono">#{task.id}</span>
                  <h3 className="text-white font-medium mb-1">{task.title}</h3>

                  <div className="flex gap-2 mt-3">
                    <span className="px-2 py-1 bg-red-700 text-white text-xs rounded-full">{task.priority}</span>
                  </div>
                  <span className="absolute bottom-2 right-3 text-white text-xs">{task.createdAt}</span>
                </div>
                {task.status === 'todo' || task.status === 'inprogress' ? <TaskMoverButton arrowDirection={leftArrow} status={task.status} task={task} onMoveTask={onMoveTask} /> : null }
          
            </div>
        ) )}
             
              </div>
  )
}

export default Task