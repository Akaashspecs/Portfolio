import { Link } from "react-router";

const Menu = () => {
  return (
    <div className="absolute -top-[703px] h-[700px] w-[600px] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col ">
      <div className="bg-linear-to-t from-blue-450 to-blue-700 h-[105px] flex px-2 items-center shadow-xl ">
        <div className=" flex gap-6 hover:cursor-pointer  items-center ">
          <img
            src="/chess.webp"
            className=" h-[90px]  border-white border-[4px] rounded-md "
          />
          <div className=" text-white text-3xl ">User</div>
        </div>
      </div>
      <div className="grow border-l-2 border-r-4 border-x-blue-450 flex">
        <div className="h-full w-[50%] border-r-[1px] border-blue-600 opacity-40 ">
          {" "}
        </div>
        <div className="h-full w-[50%] bg-blue-200"> </div>
      </div>
      <div className="bg-linear-to-b from-blue-500 to-blue-660 h-[70px] flex px-3 items-center text-white gap-2 justify-end ">
        <Link
          to={"/"}
          className=" flex gap-2 hover:cursor-pointer  items-center "
        >
          <img
            src="/shutdown-logo.png"
            className="h-[40px] bg-white pt-[1px] px-[1px] rounded-sm"
          />{" "}
          <div className="opacity-90">
            T<span className="underline">u</span>rn Off Computer
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Menu;
