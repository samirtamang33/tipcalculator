import React from "react";
import TipForm from "./components/TipForm";
import TipButton from "./components/TipButton";
import TipCard from "./components/TipCard";

const App = () => {
  return (
    <div>
      <TipForm />
      <TipButton percentage={15} />
      <TipButton percentage={20} />
      <TipButton percentage={25} />
      <TipButton percentage={"Custom"} />
      <TipCard />
    </div>
  );
};

export default App;
