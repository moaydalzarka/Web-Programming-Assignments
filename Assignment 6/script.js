document.addEventListener("DOMContentLoaded", () => {
  const usernameInput = document.getElementById("username");
  const feedbackDiv = document.getElementById("feedback");
  const submitBtn = document.getElementById("submit-btn");
  const form = document.getElementById("signup-form");

  const validPattern = /^[a-zA-Z0-9]+$/;

  function setFeedback(message, type) {
    feedbackDiv.textContent = message;
    feedbackDiv.classList.remove("text-red-500", "text-green-500");

    if (type === "error") {
      feedbackDiv.classList.add("text-red-500");
      submitBtn.disabled = true;
    } else if (type === "success") {
      feedbackDiv.classList.add("text-green-500");
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  }

  function validateUsername() {
    const value = usernameInput.value;

    if (value.length === 0) {
      setFeedback("", null);
      return false;
    }

    if (value.length < 5) {
      setFeedback("Username must be at least 5 characters.", "error");
      return false;
    }

    if (!validPattern.test(value)) {
      setFeedback("Username can only contain letters and numbers.", "error");
      return false;
    }

    setFeedback("Username is valid!", "success");
    return true;
  }

  usernameInput.addEventListener("keyup", validateUsername);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = validateUsername();

    if (isValid) {
      const currentUsername = usernameInput.value;
      setFeedback(`Username "${currentUsername}" submitted successfully!`, "success");
      submitBtn.disabled = false;
    }
  });
});