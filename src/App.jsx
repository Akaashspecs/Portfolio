import { Route, Routes } from "react-router";
import Home from "./Home";
import Login from "./Login";

function App() {
  // const handleAnimationComplete = () => {
  //   console.log("All letters have animated!");
  // };

  // const revealImgRef = useRef(null);

  return (
    <div className="h-screen w-screen ">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
