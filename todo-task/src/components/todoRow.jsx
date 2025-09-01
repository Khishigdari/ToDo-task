"use client";
export const TodoRow = ({ handleOnChangeCheckbox, todo, todos, setTodos }) => {
  const handleDeleteTodo = (index) => {
    const newTodos = todos.filter((el, i) => index !== i);
    setTodos(newTodos);
    // const newTodos = todos.filter((el, i) => index !== i);
    // setTodos(newTodos);
  };
  console.log(handleDeleteTodo, "clicked");

  return (
    <div
      key={todo.id}
      className="bg-[#F9FAFB] rounded-md p-4 w-[333px] h-[62px] mt-5 mx-4 box-border flex items-center relative hover:bg-[#F3F4F6] hover:duration-[0.3s]"
    >
      <div className="flex gap-[10px] items-center text-[14px]">
        <input
          onChange={(event) => handleOnChangeCheckbox(event, todo.id)}
          type="checkbox"
          className="w-5 h-5 accent-[#0275FF]"
          //  border-[1px] border-white shadow-[0_0_0_2px_rgba(1, 95, 204, 1)]
          defaultChecked={todo.isDone}
        />
        <p className={todo.isDone ? "line-through" : ""}>{todo.title} </p>
        {todo.isDone ? (
          <button
            onClick={() => handleDeleteTodo(todo.id)}
            className="bg-[#FEF2F2] py-[6px] px-3 rounded-[6px] text-[#EF4444] text-[14px] mr-4 absolute right-1 cursor-pointer"
          >
            Delete
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};
