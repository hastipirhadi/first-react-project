import { useState } from "react";

const App = () => {
  const [count, setcount] = useState(0);
  return (
    <div className=" text-center ">
      <h1 className="text-[32px] font-bold mb-5">React Counter</h1>
      <div className="rounded-xl bg-bg-200 flex flex-col items-center gap-5 py-7 w-[650px] h-[270px] border-[1px] border-border">
        <h2 className="font-semibold text-3xl w-162.5 mb-6">{count}</h2>
        <div className="flex gap-4 flex-wrap ">
          <button
            onClick={()=>{
              setcount(count-5);
            }}
            className="w-32.5 h-12.5 text-base rounded-lg border border-border hover:bg-bg-100"
          >
            -5
          </button>
          <button
            onClick={() => {
              setcount(count-1);
            }}
            className="w-32.5 h-12.5 rounded-lg border border-border hover:bg-bg-100"
          >
            ➖ Decrement
          </button>
          <button
            onClick={() => {
             setcount(count+1);
            }}
            className="w-32.5 h-12.5 text-base rounded-lg border border-border hover:bg-bg-100"
          >
            ➕ Increment
          </button>
          <button
            onClick={() => {
              setcount(count+5);
            }}
            className="w-32.5 h-12.5 text-base rounded-lg border border-border hover:bg-bg-100"
          >
            +5
          </button>
        </div>
        <button
          onClick={() => setcount(0)}
          className="w-32.5 h-12.5 text-base rounded-lg border border-border hover:bg-bg-100"
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
};

export default App;
