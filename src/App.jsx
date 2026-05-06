import LikeButton from "./components/LikeButton";
import Users from "./components/Users";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Practical</h1>

      <LikeButton />

      <hr />

      <Users />
    </div>
  );
}