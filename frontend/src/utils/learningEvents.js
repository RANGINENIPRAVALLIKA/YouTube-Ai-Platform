export const LEARNING_DATA_CHANGED_EVENT = "learning:data-changed";

export function notifyLearningDataChanged() {
  window.dispatchEvent(new Event(LEARNING_DATA_CHANGED_EVENT));
}
