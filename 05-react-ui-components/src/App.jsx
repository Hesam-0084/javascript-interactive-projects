import ProfileHeader from "./Header.jsx";
import { Tasklist } from "./Header.jsx";
import { MyButton } from "./Header.jsx";
import TaskBoard from "./Exercise.jsx";
import { AddButton } from "./Header.jsx";
import { ProductCard } from "./Exercise.jsx";
import { Colorizing } from "./Exercise.jsx";

function App() {
  return (
    <div>
      <ProfileHeader />
      <Tasklist />
      <p>My first React application</p>
      <MyButton />
      <TaskBoard />

      <Colorizing />
      <AddButton />
      <ProductCard />
    </div>
  );
}
export default App;
