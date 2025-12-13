let currentQuestion = 1;
const totalQuestions = 3;
const levelpage = document.querySelector("section.level1");
const levelbtn = document.querySelector(".levels button");
const logo = document.querySelector(".logo");
const chalpage = document.querySelector("section.challenge");
// Start the first question

levelbtn.addEventListener("click", () => {
  if (logo.innerHTML.includes("HTML")) {
    levelpage.classList.add("active");
    chalpage.classList.remove("active");
    startQuestion(1);
  }
});
function startQuestion(questionNum) {
  // Hide all elements first
  document.querySelectorAll(".guide, .screen, .choices").forEach((el) => {
    el.classList.remove("active");
  });

  // Show guide for current question
  const guide = document.querySelector(`.guide.question-${questionNum}`);
  guide.classList.add("active");

  // After 3 seconds, hide guide and show screen + choices
  setTimeout(() => {
    guide.classList.remove("active");
    document
      .querySelector(`.screen.question-${questionNum}`)
      .classList.add("active");
    document
      .querySelector(`.choices.question-${questionNum}`)
      .classList.add("active");
  }, 3000);

  // Update progress
  document.getElementById("current").textContent = questionNum;
}

// Handle button clicks
document.querySelectorAll(".choices button").forEach((button) => {
  button.addEventListener("click", function () {
    const isCorrect = this.dataset.answer === "correct";
    const questionNum = Array.from(this.closest(".choices").classList)
      .find((c) => c.startsWith("question-"))
      .split("-")[1];

    // Disable all buttons in this question
    this.closest(".choices")
      .querySelectorAll("button")
      .forEach((btn) => {
        btn.disabled = true;
      });

    if (isCorrect) {
      this.classList.add("correct");
      handleCorrectAnswer(questionNum);
    } else {
      this.classList.add("wrong");
      setTimeout(() => {
        this.classList.remove("wrong");
        this.disabled = false;
        // Re-enable all buttons for retry
        this.closest(".choices")
          .querySelectorAll("button")
          .forEach((btn) => {
            btn.disabled = false;
          });
      }, 500);
    }
  });
});

function handleCorrectAnswer(questionNum) {
  const successMsg = document.querySelector(".success-message");
  const nextBtn = document.querySelector(".next-btn");

  // Show specific visual feedback based on question
  if (questionNum == 1) {
    // Show box around apples
    document.querySelector(".apple-box").classList.add("show");
    successMsg.textContent = "🎉 Perfect! The <div> tag wraps the apples!";
  } else if (questionNum == 2) {
    // Show input field
    document.querySelector(".input-field").classList.add("show");
    successMsg.textContent = "✅ Great! The <input> tag creates a text field!";
  } else if (questionNum == 3) {
    // Show Monaliza image
    document.querySelector(".monaliza").classList.add("show");
    successMsg.textContent = "🖼️ Excellent! The <img> tag displays images!";
  }

  successMsg.classList.add("show");

  // Show next button or completion
  if (currentQuestion < totalQuestions) {
    nextBtn.textContent = "Next Question →";
    nextBtn.classList.add("show");
  } else {
    nextBtn.textContent = "🎊 Complete Level!";
    nextBtn.classList.add("show");
  }
}

// Next button handler
document.querySelector(".next-btn").addEventListener("click", function () {
  // Hide success message and button
  document.querySelector(".success-message").classList.remove("show");
  this.classList.remove("show");

  // Clear visual effects
  document
    .querySelectorAll(".apple-box, .input-field, .monaliza")
    .forEach((el) => {
      el.classList.remove("show");
    });

  if (currentQuestion < totalQuestions) {
    currentQuestion++;
    startQuestion(currentQuestion);
  } else {
    levelpage.classList.remove("active");
    mainpage.classList.add("active");
  }
});
