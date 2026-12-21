import React, { useState } from "react";
import List from "./List";

const Form = () => {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [Minutes, setMinutes] = useState("");
  const [Tasks, setTasks] = useState([]); 




  function handleSubmit(e) {
    e.preventDefault();


    const obj = {
      id: Tasks.length + 1,
      title: title,
      subject: subject,
      Minutes: Minutes
    };

    console.log(obj);
    setTasks([...Tasks, obj]);


    setTitle("");
    setSubject("");
    setMinutes("");
  }

  return (
    <div className="h-screen w-full flex flex-col justify-center items-center bg-[url('C:\Users\ridhi\OneDrive\Desktop\taskform\src\assets\hero.png
    
    ')]">
      <h2 classNa  me="font-bold text-5xl ">Forms</h2>

      <form

        className="flex flex-col border-black rounded-2xl bg-white shadow-xl p-10  gap-1.25"
        onSubmit={(e) => {
          handleSubmit(e);

        }}
      >
        {/* TITLE INPUT OF FORMS  */}

        <label>Title</label>
        <input
          className="border-2 border-gray-600"
          required
          value={title}
          type="text"
          onChange={(e) => {
            setTitle(e.target.value);
            console.log(e.target.value)
          }}

        />

        {/* SUBJECT INPUT OF FORMS  */}

        <label>Subject</label>
        <input
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            console.log(e.target.value)
          }}
          className="border-2 border-gray-600"
          required
          type="text"

        />

        {/* MINUTES INPUT OF FORMS  */}

        <label>Minutes</label>
        <input
          value={Minutes}
          onChange={(e) => {
            setMinutes(e.target.value);
            console.log(e.target.value)
          }}
          className="border-2 border-gray-600"
          required
          type="number"

        />

        {/* BUTTON OF FORMS  */}

        <button
          type="submit"
          className=" px-2 text-white font-bold cursor-pointer bg-blue-700 py-2 mt-2 hover:bg-blue-950 ease-in-out transform translate-1 duration-500"
        >
          submit
        </button>
      </form>

      <br />
      <List Tasks={Tasks} />
    </div>
  );
}



// CERATE FORMS WITH TAILWIND AND ALSO ADD ONCHANGE AND TARGET VALUE


export default Form;
