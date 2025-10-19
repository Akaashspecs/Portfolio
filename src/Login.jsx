import { useEffect, useState } from "react";
import { Link } from "react-router";
import Loading from "./Loading";

const Login = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 6000);

    // cleanup when component unmounts
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <Loading />;
  }

  return (
    <div className=" flex flex-col h-screen w-screen  relative  ">
      <div className=" bg-linear-to-r from-blue-500 to-blue-600 h-[130px] relative z-10"></div>
      <div className="grow h-auto bg-blue-400 flex flex-col">
        <div className="-top-30 grid place-items-center -left-50  absolute h-[700px] w-[700px] opacity-45 bg-[radial-gradient(circle,_white_0%,_transparent_40%)] rounded-full"></div>
        <div className=" h-[2px] bg-[radial-gradient(circle_at_center,_theme(colors.white),_transparent_70%)] rounded-full"></div>
        <div className="grow h-auto flex w-screen ">
          {/* Windows Logo */}
          <div className=" w-[50%] flex flex-col justify-center items-end p-10 gap-10">
            <img src="/windows-xp-logo.png" className=" h-[200px]" />
            <div className="text-white text-3xl">
              To begin, please click on user.
            </div>
          </div>
          <div className=" h-full w-[2px] bg-[radial-gradient(circle_at_center,_#D6D2CE,_transparent_80%)] rounded-full"></div>
          <div className="grow p-10 flex flex-col justify-center items-start gap-6  ">
            <Link to={"/home"} className=" flex gap-6 hover:cursor-pointer  ">
              <img
                src="/chess.webp"
                className=" h-[100px]  border-white border-[4px] rounded-md shadow-lg shadow-black/30 "
              />
              <div className=" text-white text-3xl mt-3">User</div>
            </Link>
          </div>
        </div>

        <div className=" h-[2px] bg-[radial-gradient(circle_at_center,_theme(colors.white),_transparent_70%)] rounded-full"></div>
      </div>
      <div className=" bg-linear-to-r from-blue-500 to-blue-600 h-[130px]"></div>
    </div>
  );
};

export default Login;
