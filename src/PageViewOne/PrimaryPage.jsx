import DarkVeil from "../Components/DarkVeil";
import TechStackInfo from "./TechStackInfo";

function PrimaryPage() {
  return (
    <div className=" h-screen w-full relative overflow-hidden">
      {/* <div className=" h-[500px] w-[500px] opacity-85 bg-[radial-gradient(circle_at_center,_theme(colors.yellow.900),_theme(colors.black))] rounded-full"></div> */}
      <div
        style={{ width: "100%", height: "200px", position: "relative" }}
        className="overflow-hidden"
      >
        <DarkVeil />
      </div>
      <TechStackInfo />
      <div className="top-120 grid place-items-center left-100  absolute h-[700px] w-[700px] opacity-45 bg-[radial-gradient(circle,_green_0%,_transparent_50%)] rounded-full"></div>
      <div className="top-30 grid place-items-center left-100  absolute h-[500px] w-[500px] opacity-45 bg-[radial-gradient(circle,_#ffffff_0%,_transparent_70%)] rounded-full"></div>
      {/* <div className="top-30 grid place-items-center left-100  absolute h-[700px] w-[700px] opacity-85 bg-[radial-gradient(circle_at_center,_theme(colors.yellow.900),_theme(colors.black))] rounded-full"></div> */}
    </div>
  );
}

export default PrimaryPage;

// animate-spin
