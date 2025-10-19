const TechStackInfo = () => {
  return (
    <div className="  relative bg-[radial-gradient(circle_at_center,_theme(colors.purple.950),_transparent_50%)] rounded-full">
      <div className=" h-[1000px] rounded-full border-[0.5px]  border-amber-900 relative w-[1000px] grid place-items-center   ">
        <div
          className="text-center flex justify-between  h-[1000px] absolute z-[100] rounded-full border-[1px]   border-amber-900  w-[1000px]  text-red-400    animate-spin "
          style={{ animationDuration: "27s" }}
        >
          <img
            src="/git.png"
            className=" h-[90px]  absolute top-[100px] left-[100px] "
          />
          <img
            src="/graphql.png"
            className="h-[90px] absolute top-[100px] right-[100px] "
          />
          <img
            src="/html.png"
            className="h-[90px] absolute -top-[40px] right-[47%]"
          />
          <img
            src="/javascript.png"
            className="rotate-90 h-[90px] absolute bottom-[47%] -right-[40px] "
          />

          <img
            src="/react.png"
            className="h-[80px] absolute bottom-[47%] -left-[45px] "
          />
          <img
            src="/redux.png"
            className=" h-[90px] absolute bottom-[100px] right-[100px] "
          />

          <img
            src="/tailwind.png"
            className="h-[110px] absolute -bottom-[55px] right-[44%] "
          />
          <img
            src="/api.png"
            className="rotate-230 h-[90px] absolute bottom-[100px] left-[100px] "
          />
        </div>
        <div className=" h-[800px] relative rounded-full border-[0.5px]  border-amber-900   w-[800px]  ">
          <div
            className="text-center flex justify-between  h-[800px] absolute z-[100] rounded-full border-[1px]   border-amber-900  w-[800px]  text-red-400   animate-spin "
            style={{
              animationDuration: "35s",
              animationDirection: "reverse",
            }}
          >
            <img
              src="/git.png"
              className=" h-[90px]  absolute top-[210px] -left-[0px] "
            />

            <img
              src="/html.png"
              className="h-[90px] absolute -top-[40px] right-[47%]"
            />
            <img
              src="/javascript.png"
              className="rotate-90 h-[90px] absolute top-[270px] -right-[40px] "
            />

            <img
              src="/redux.png"
              className=" h-[90px] absolute bottom-[40px] right-[120px] "
            />

            <img
              src="/api.png"
              className="rotate-230 h-[90px] absolute bottom-[100px] left-[60px] "
            />
          </div>
          <div className="absolute z-[90] flex justify-center items-center w-full h-full overflow-hidden">
            <img
              className=" h-[900px] mt-[180px] "
              src="/myself.png"
              alt="Example"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackInfo;
