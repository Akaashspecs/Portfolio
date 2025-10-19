const Loading = () => {
  return (
    <div className="bg-gray-950 h-screen w-screen text-white flex flex-col p-9">
      <div className="grow flex flex-col justify-center items-center gap-4 animate-fade-move ">
        <img src="xp-logos.png" />
        <div className="w-[230px] h-[20px] border border-white rounded-sm overflow-hidden relative ">
          <div className="absolute flex gap-[2px] animate-move-oneway -left-14">
            <div className="h-[18px] w-[18px] bg-gradient-to-b from-blue-900 via-blue-400 to-blue-900 rounded-sm"></div>
            <div className="h-[18px] w-[18px] bg-gradient-to-b from-blue-900 via-blue-400 to-blue-900 rounded-sm"></div>
            <div className="h-[18px] w-[18px] bg-gradient-to-b from-blue-900 via-blue-400 to-blue-900 rounded-sm"></div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-between   gap-4">
        <div className="tahoma-font">
          Copyright @ 1985-2001 <br /> Microsoft Corporation
        </div>
        <div className="font-bold italic flex items-center text-lg">
          Microsoft*
        </div>
      </div>
    </div>
  );
};

export default Loading;
