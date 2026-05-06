import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <div>
      <h2>1. Like Button</h2>

      <span
        style={{ fontSize: "40px", cursor: "pointer" }}
        onClick={() => setLiked(!liked)}
      >
        {liked ? "❤️" : "🤍"}
      </span>
    </div>
  );
}