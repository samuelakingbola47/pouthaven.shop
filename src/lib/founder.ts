/**
 * The founder’s own words. Leave a field empty until they write it.
 * Do not fill these with a guessed history, a name story, or a brand philosophy.
 */
export const founderStory = {
  name: "",
  inspired: "",
  started: "",
  thinking: "",
  experience: "",
};

export const founderPrompts = [
  {
    key: "inspired" as const,
    question: "What inspired Pout Haven?",
  },
  {
    key: "started" as const,
    question: "Why did you start it?",
  },
  {
    key: "thinking" as const,
    question: "What were you thinking when you made the products?",
  },
  {
    key: "experience" as const,
    question: "What do you want a customer to feel?",
  },
];
