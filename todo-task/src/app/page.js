"use client";
import React, { useState } from "react";

import { AddForm, FilterButtons } from "@/components";
import { TodoRow } from "@/components/todoRow";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all");

  const handleOnChangeCheckbox = (event, id) => {
    //id aar baridag bolson uchraas index bish id hereglene
    const newTodos = todos.map((todo) => {
      if (id === todo.id) todo.isDone = event.target.checked;
      return todo;
    });

    setTodos(newTodos);
  };

  const filteredTodos = todos.filter((todo) => {
    if (filterStatus === "all") return true;
    if (filterStatus === "active") return !todo.isDone;
    return todo.isDone;
  });

  const handleClearCompleted = () => {
    const newTodos = todos.filter((todo, i) => {
      return !todo.isDone;
    });
    setTodos(newTodos);
    console.log(newTodos, "clear clicked");
  };
  const handleDeleteTodo = (index) => {
    const newTodos = todos.filter((todo, i) => index !== i);
    setTodos(newTodos);
  };

  return (
    <div className="w-full h-screen bg-gray-100 pt-[60px] flex justify-center box-border">
      <div className="w-[377px] h-fit bg-white rounded-[16px] drop-shadow-[0_0_12px_rgba(0,0,0,0.16)] py-6 px-2 box-border inter">
        <h3 className="text-[20px] font-semibold flex justify-center mb-5 ">
          To-Do list
        </h3>
        <div className="flex gap-[6px] flex-col px-2">
          <AddForm setTodos={setTodos} todos={todos} />
          <FilterButtons
            setFilterStatus={setFilterStatus}
            filterStatus={filterStatus}
          />
          {filteredTodos.map((todo, index) => {
            return (
              <TodoRow
                key={todo.id}
                todo={todo}
                todos={todos}
                handleOnChangeCheckbox={handleOnChangeCheckbox}
                setTodos={setTodos}
                handleDeleteTodo={handleDeleteTodo}
              />
            );
          })}
          {todos.length == 0 ? (
            <p className="mt-[32px] text-[14px] text-[#6B7280] flex justify-center">
              No tasks yet. Add one above!
            </p>
          ) : (
            <>
              <div className="mt-5 mb-4 w-[333px] h-[1px] mx-4 border[1px] bg-[#E4E4E7]"></div>
              <div className="flex justify-between mr-4 items-center">
                <div className="text-[#6B7280] text-[14px] mx-4">
                  {todos.filter((todo) => todo.isDone === true).length} of{" "}
                  {todos.length} tasks completed
                </div>
                <button
                  onClick={handleClearCompleted}
                  className="text-[#EF4444] text-[14px] cursor-pointer"
                >
                  Clear completed
                </button>
              </div>
            </>
          )}

          <span className="flex gap-1 text-3 text-[#6B7280] mt-10 mb-[24px] justify-center">
            Powered by{" "}
            <a href="#Pinecone" className="text-[#3B73ED]">
              Pinecone academy
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}
