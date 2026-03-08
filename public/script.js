const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let conversationHistory = [];
let isLoading = false;

// Welcome message when page loads
window.addEventListener('DOMContentLoaded', () => {
  appendMessage('bot', 'Halo! Selamat datang di Jejak Kuliner Chatbot. Ada yang bisa saya bantu?');
});

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage || isLoading) return;

  appendMessage('user', userMessage);
  input.value = '';

  // Add user message to conversation history
  conversationHistory.push({ role: 'user', text: userMessage });

  // Show loading indicator
  const loadingMsg = showLoadingIndicator();
  isLoading = true;
  input.disabled = true;
  form.querySelector('button').disabled = true;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation: conversationHistory }),
    });

    if (!response.ok) {
      throw new Error('Failed to get response');
    }

    const data = await response.json();
    const botMessage = data.results;

    // Remove loading indicator and show bot response
    removeLoadingIndicator(loadingMsg);
    appendMessage('bot', botMessage);
    conversationHistory.push({ role: 'model', text: botMessage });
  } catch (err) {
    console.error(err);
    removeLoadingIndicator(loadingMsg);
    appendMessage('bot', 'Sorry, something went wrong.');
  } finally {
    isLoading = false;
    input.disabled = false;
    form.querySelector('button').disabled = false;
    input.focus();
  }
});

function showLoadingIndicator() {
  const loadingMsg = document.createElement('div');
  loadingMsg.classList.add('message', 'bot', 'loading');
  loadingMsg.innerHTML = `
    <div class="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  chatBox.appendChild(loadingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return loadingMsg;
}

function removeLoadingIndicator(loadingMsg) {
  if (loadingMsg && loadingMsg.parentNode) {
    loadingMsg.parentNode.removeChild(loadingMsg);
  }
}

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  
  // Convert markdown-like formatting to HTML
  let formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')  // Bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>')              // Italic
    .replace(/`(.*?)`/g, '<code>$1</code>')            // Inline code
    .replace(/\n/g, '<br>');                           // Newlines
  
  msg.innerHTML = formattedText;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
