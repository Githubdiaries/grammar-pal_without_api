import { useRef, useState } from "react";
import { checkOverlap } from "../utils/dragHelpers";

export const useDragAndDrop = (onCorrect: (item: any) => void, onWrong: (item: any) => void) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [feedback, setFeedback] = useState<{ id: number; type: "correct" | "wrong" } | null>(null);

  const handleDragEnd = (item: any, info: any, isCorrect: boolean) => {
    if (!targetRef.current) return;
    const isOver = checkOverlap(info.point, targetRef.current);
    if (isOver) {
      if (isCorrect) {
        onCorrect(item);
        setFeedback({ id: item.id, type: "correct" });
      } else {
        onWrong(item);
        setFeedback({ id: item.id, type: "wrong" });
      }
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return { targetRef, feedback, handleDragEnd };
};
