import { useContext } from "react";
import { LearningContext } from "../context/LearningContext.jsx";

export function useLearningContext() {
  const context = useContext(LearningContext);

  if (!context) {
    throw new Error("useLearningContext must be used within LearningProvider");
  }

  return context;
}
