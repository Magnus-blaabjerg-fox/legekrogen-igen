import { fetchQuest } from "../api/fetchQuest.js";
const data = await fetchQuest();

export async function questions() {
  const questionContainer = document.querySelector(".questions");

  if (!questionContainer) return;

  

  data.forEach((q) => {
    questionContainer.insertAdjacentHTML(
      "beforeend",
      `
        <div class="question-item">
          <button class="question-button">
            <span>${q.question}</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>

          <div class="question-answer">
            ${q.answer}
          </div>
        </div>
      `,
    );
  });

  const questionButtons = document.querySelectorAll(".question-button");

  questionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      const icon = button.querySelector("i");

      answer.classList.toggle("show");
      icon.classList.toggle("rotate");
    });
  });
}
