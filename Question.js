// Get DOM elements
const submitBtn = document.getElementById('submitBtn');
const questionInput = document.getElementById('questionInput');
const answerOutput = document.getElementById('answerOutput');

// Function to simulate an AI-generated answer
function generateAnswer(question) {
  if (!question.trim()) {
    return "Please type a question first.";
  }

  // Simple mock responses
  const responses = [
    "That's an interesting question! I think it can be explained this way...",
    "Hmm, great question! Here's a simplified answer for you...",
    "Let’s break it down: it seems like you’re asking about...",
    "Good question! The key idea to remember is that..."
  ];

  // Pick a random response
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  return `${randomResponse} (This is a demo response.)`;
}

// Handle submit button click with typing animation
submitBtn.addEventListener('click', () => {
  const question = questionInput.value.trim();
  const answer = generateAnswer(question);
  answerOutput.textContent = ""; // Clear previous answer

  if (!question) {
    answerOutput.textContent = "Please type a question first.";
    return;
  }

  let i = 0;
  const typingSpeed = 40; // typing speed in milliseconds

  function typeWriter() {
    if (i < answer.length) {
      answerOutput.textContent += answer.charAt(i);
      i++;
      setTimeout(typeWriter, typingSpeed);
    }
  }

  typeWriter(); // start typing effect
  questionInput.value = ""; // Clear input after submission
});
