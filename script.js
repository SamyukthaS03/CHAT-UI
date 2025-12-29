const contacts = [
    { id: 1, name: "Alexander Wood", initial: "AW", msg: "The structural data is ready.", color: "#c4b6a6" },
    { id: 2, name: "Elena Rossi", initial: "ER", msg: "Did you review the labels?", color: "#d1c7bc" },
    { id: 3, name: "Julian Thorne", initial: "JT", msg: "System update at 5 PM.", color: "#b6ada3" },
    { id: 4, name: "Sophie Chen", initial: "SC", msg: "New API keys generated.", color: "#a89f94" },
    { id: 5, name: "Marcus Vane", initial: "MV", msg: "Can we hop on a quick call?", color: "#cdc1b4" }
];

const contactList = document.getElementById('contactList');
const chatDisplay = document.getElementById('chatDisplay');
const headerName = document.getElementById('headerName');
const headerAvatar = document.getElementById('headerAvatar');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');

let activeContactId = null;

// Render Contacts
function renderContacts() {
    contactList.innerHTML = contacts.map(c => `
        <div class="contact ${activeContactId === c.id ? 'active' : ''}" onclick="switchChat(${c.id})">
            <div class="avatar" style="background: ${c.color}">${c.initial}</div>
            <div class="contact-info">
                <h4>${c.name}</h4>
                <p>${c.msg}</p>
            </div>
        </div>
    `).join('');
}

// Switch Conversation
function switchChat(id) {
    activeContactId = id;
    const contact = contacts.find(c => c.id === id);
    headerName.innerText = contact.name;
    headerAvatar.innerText = contact.initial;
    headerAvatar.style.background = contact.color;
    
    // Clear display and add a welcome message
    chatDisplay.innerHTML = `
        <div class="message incoming">
            <div class="bubble">This is the start of your conversation with ${contact.name}.</div>
        </div>
    `;
    renderContacts();
}

function sendMessage() {
    if (!activeContactId || userInput.value.trim() === "") return;
    
    const msg = document.createElement('div');
    msg.className = 'message outgoing';
    msg.innerHTML = `<div class="bubble">${userInput.value}</div>`;
    chatDisplay.appendChild(msg);
    
    userInput.value = "";
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => e.key === 'Enter' && sendMessage());

renderContacts();