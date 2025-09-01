export const FilterButtons = ({ setFilterStatus, filterStatus }) => {
  const handleFilterStatus = (status) => {
    setFilterStatus(status);
  };
  return (
    <div className="mt-[19px] ">
      <div className="flex gap-[6px]">
        <button
          onClick={() => handleFilterStatus("all")}
          className={
            "py-1 px-3 ml-4 bg-[#F3F4F6]  rounded-[6px]  text-[#363636] " +
            `${
              filterStatus === "all"
                ? "!bg-[#3C82F6] !text-white !cursor-pointer"
                : ""
            }`
          }
        >
          All
        </button>
        <button
          onClick={() => handleFilterStatus("active")}
          className={
            "py-1 px-3 bg-[#F3F4F6]  rounded-[6px]  text-[#363636] " +
            `${
              filterStatus === "active"
                ? "!bg-[#3C82F6] !text-white !cursor-pointer"
                : ""
            }`
          }
        >
          Active
        </button>
        <button
          onClick={() => handleFilterStatus("completed")}
          className={
            "py-1 px-3 bg-[#F3F4F6]  rounded-[6px]  text-[#363636] " +
            `${
              filterStatus === "completed"
                ? "!bg-[#3C82F6] !text-white !cursor-pointer"
                : ""
            }`
          }
        >
          Completed
        </button>
      </div>
    </div>

    //       <div className="flex">
    //   {buttons.map((button) => (
    //     <button onClick={() => handleFilter(button)}>{button}</button>
    //   ))}
    // </div>
  );
};
