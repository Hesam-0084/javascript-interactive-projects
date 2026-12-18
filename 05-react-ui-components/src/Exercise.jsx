import { useEffect, useState } from "react";

// const Tasks = [];
const Tasks = [
  {
    id: 1001,
    title: "Build the login and sign-up pages",
    priority: "high",
    completed: true,
  },
  {
    id: 1002,
    title: "Build the dashboard with the project list",
    priority: "high",
    completed: false,
  },
  {
    id: 1003,
    title: "Manage authentication state across the client",
    priority: "normal",
    completed: true,
  },
  {
    id: 1004,
    title: "Display tasks as a list or Kanban board",
    priority: "normal",
    completed: false,
  },
];

export default function TaskBoard() {
  if (Tasks.length === 0) {
    return (
      <div>
        <h1>{`Daily Tasks(${Tasks.length} task)`}</h1>
        <h2>No tasks have been recorded.</h2>
      </div>
    );
  } else {
    const taskItems = Tasks.map((task) => {
      const isCompleted = task.completed ? "Completed" : "Waiting";
      const urgent = task.priority === "high" ? "[Urgent]" : "";
      return (
        <li
          key={task.id}
          style={{ textDecoration: task.completed ? "line-through" : "none" }}
        >
          {task.title} <span style={{ fontWeight: "bold" }}>{urgent}</span> —
          <span>{isCompleted}</span>
        </li>
      );
    });

    return (
      <div>
        <h1>{`Daily Tasks(${Tasks.length})`}</h1>
        <ul>{taskItems}</ul>
      </div>
    );
  }
}

const product = {
  name: "Redragon gaming Mechanical RGB keyboard",
  price: 120,
};

export function ProductCard() {
  const [quantity, setQuqntity] = useState(0);
  const [isLike, setIsLike] = useState(false);

  function handleIncrease() {
    setQuqntity(quantity + 1);
  }
  function handleDecrease() {
    quantity > 0 && setQuqntity(quantity - 1);
  }
  function handleReset() {
    setQuqntity(0);
  }
  function handleToggleLike() {
    setIsLike(!isLike);
  }

  return (
    <div>
      <h2 style={{ fontWeight: 600 }}>{product.name}</h2>
      <h3 style={{ fontWeight: 450 }}>Price: {product.price}</h3>

      <h3 style={{ fontWeight: 500 }}>
        Quentity: {quantity} | Total: {quantity * product.price}
      </h3>
      <button onClick={handleIncrease}> + </button>
      <button onClick={handleDecrease}> - </button>
      {quantity > 0 && <button onClick={handleReset}> Reset</button>}
      <button onClick={handleToggleLike}>{isLike ? "❤️" : "🤍"}</button>
    </div>
  );
}

// export function Colorizing() {
//   const [color, setColor] = useState("rgb(255,255,255)");
//   function makeColor() {
//     const green = Math.trunc(Math.random() * 256);
//     const red = Math.trunc(Math.random() * 256);
//     const blue = Math.trunc(Math.random() * 256);

//     return `rgb(${green},${red},${blue})`;
//   }

//   return (
//     <div style={{ backgroundColor: color, minHeight: "100vh" }}>
//       <button onClick={() => setColor(makeColor())}>Generate Color</button>
//     </div>
//   );
// }
export function Colorizing() {
  const [color, setColor] = useState("rgb(255,255,255)");

  function makeColor() {
    const red = Math.trunc(Math.random() * 256);
    const green = Math.trunc(Math.random() * 256);
    const blue = Math.trunc(Math.random() * 256);

    return `rgb(${red},${green},${blue})`;
  }
  return (
    <div style={{ backgroundColor: color, minHeight: "100vh" }}>
      <button onClick={() => setColor(makeColor())}>Generate color</button>
      <h2>{color}</h2>
    </div>
  );
}

export function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  function handleStart() {
    setIsRunning(true);
  }
  function handleStop() {
    setIsRunning(false);
  }
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((pervTime) => pervTime * 1000);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);
  return (
    <div>
      <h1>StopWatch</h1>
      <h2>00 : 00 : 00</h2>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Pause</button>
      <button>Reset</button>
    </div>
  );
}
