import React from 'react'

function TaskMoverButton({ arrowDirection , status , task , onMoveTask}) {

    function handleMove(status, arrowDirection) {
          let newStatus = status;
        
        if(status === 'todo') {
      newStatus = 'inprogress';
        } else if(status === 'inprogress') {
            if(arrowDirection === "M9 5l7 7-7 7") {
                  newStatus = 'done';
            } else if(arrowDirection === "M15 19l-7-7 7-7") {
                  newStatus = 'todo';
            }
        } else if(status === 'done') {
              newStatus = 'inprogress';

        }

        // Create new object without mutation
        const updatedTask = { ...task, status: newStatus };
        onMoveTask(updatedTask);
    }

  return (
    <>
                <button onClick={() => handleMove(status, arrowDirection)} className="cursor-pointer w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-rose-500/30 hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={arrowDirection} />
                  </svg>
                </button>
                </>
  )
}

export default TaskMoverButton
