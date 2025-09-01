import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export const AddForm = ({ setTodos, todos }) => {
  const [inputValue, setInputValue] = useState("");

  const handleOnChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleAddTodo = () => {
    setTodos([...todos, { title: inputValue, isDone: false, id: uuidv4() }]); // object array bolgoh heregtei uchraas {} dotor bichsen
    setInputValue("");
  };

  const handleClickEnter = (event) => {
    if (event.key === "Enter") {
      handleAddTodo();
    }
  };

  const isButtonDisabled = inputValue === ""; // <========== disable button
  return (
    <div className="flex gap-[6px] ">
      <input
        value={inputValue}
        onChange={handleOnChange}
        onKeyDown={handleClickEnter}
        type="text"
        className="w-70 h-10 border-[1px] rounded-[6px] py-2 px-4 border-[#E4E4E7] ml-4 focus:outline-none focus:ring-2 focus:ring-[#2463EB]" //focus:outline-none focus:ring-2 focus:ring-[#2463EB]
        placeholder="Add a new task..."
      ></input>
      {isButtonDisabled ? (
        <button className="bg-[#F3F4F6] py-2 px-4 rounded-[6px] text-[#363636] mr-4 cursor-pointer">
          Add
        </button>
      ) : (
        <button
          onClick={handleAddTodo}
          className="bg-[#3C82F6] py-2 px-4 rounded-[6px] text-white mr-4 cursor-pointer"
        >
          Add
        </button>
      )}
    </div>
  );
};
