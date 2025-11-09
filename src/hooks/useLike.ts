import { useState } from "react";

function useLike(): [number, () => void] {
  const [like, setLike] = useState<number>(0);

  function addLike(): void {
    setLike((prev) => prev + 1);
  }

  return [like, addLike];
}

export default useLike;
