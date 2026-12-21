import React from 'react'

const List = ({Tasks}) => {
  return (
    <>
    {Tasks.map((task)=>(
        <div className='border-2 border-black rounded-2xl p-2 m-2  w-fit' key={task.id}>
            <h2> Title: {task.title}</h2>
            <p> Subject: {task.subject}</p>
            <p> Minutes: {task.Minutes}</p>
        </div>
    ))}
    </>
  )
}

export default List