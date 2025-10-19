import { useRef, useState } from "react";
import AppView from "./AppView";
import { useClickOutside } from "./Components/useClickoutside";
import Menu from "./Menu";

const Home = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useClickOutside(ref, () => setOpen(false));
  return (
    <div className="h-screen w-screen flex flex-col">
      <AppView />

      <div className="w-full h-[30px] bg-blue-600 flex relative">
        {open && (
          <div ref={ref}>
            <Menu />
          </div>
        )}

        <div
          onClick={() => setOpen(true)}
          className="cursor-pointer shadow-2xl h-full w-[100px]   bg-gradient-to-b from-green-700 via-green-500 to-green-600 gap-1  rounded-r-md flex text-shadow-lg justify-center italic items-center"
        >
          <img src="/windows.png" className="h-[25px] w-[25px] " />{" "}
          <div className="text-white text-soft-shadow font-semibold">start</div>
        </div>
        <div className="grow h-full border-t-3 border-blue-500">sdsd</div>
        <div className="w-[100px] h-full  bg-gradient-to-b from-blue-400 via-blue-500 to-blue-500"></div>
      </div>
    </div>
  );
};

export default Home;
