const tabChat = document.getElementById('tab-chat');
const tabFeedback = document.getElementById('tab-feedback');
const sectionChat = document.getElementById('section-chat');
const sectionFeedback = document.getElementById('section-feedback');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const btnSend = document.getElementById('btn-send');

// Chuyển Tab
tabChat.addEventListener('click', () => {
    sectionChat.classList.remove('hidden');
    sectionFeedback.classList.add('hidden');
    tabChat.className = "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium transition";
    tabFeedback.className = "px-4 py-2 rounded-lg bg-white text-gray-600 text-sm font-medium hover:bg-gray-100 transition";
});

tabFeedback.addEventListener('click', () => {
    sectionChat.classList.add('hidden');
    sectionFeedback.classList.remove('hidden');
    tabFeedback.className = "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium transition";
    tabChat.className = "px-4 py-2 rounded-lg bg-white text-gray-600 text-sm font-medium hover:bg-gray-100 transition";
});

// Hàm hiển thị tin nhắn
function appendMessage(role, text) {
    const div = document.createElement('div');
    div.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;
    
    const content = role === 'user' 
        ? `<div class="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-md">${text}</div>`
        : `<div class="bg-white border border-gray-200 text-gray-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] shadow-sm markdown-content">${marked.parse(text)}</div>`;
    
    div.innerHTML = content;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Xử lý gửi tin nhắn
async function handleSend() {
    const message = userInput.value.trim();
    if (!message) return;

    appendMessage('user', message);
    userInput.value = '';

    // Hiệu ứng Loading
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'flex justify-start';
    loadingDiv.innerHTML = `<div id="ai-loading" class="bg-gray-200 text-gray-500 p-3 rounded-2xl animate-pulse text-sm">AI đang suy nghĩ...</div>`;
    chatMessages.appendChild(loadingDiv);

    try {
        const response = await fetch('/.netlify/functions/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });
        
        const data = await response.json();
        chatMessages.removeChild(loadingDiv);
        appendMessage('ai', data.reply);
    } catch (error) {
        chatMessages.removeChild(loadingDiv);
        appendMessage('ai', "Rất tiếc, đã có lỗi xảy ra. Bạn hãy thử lại sau nhé!");
    }
}

btnSend.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });