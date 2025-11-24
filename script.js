
let qaData = {
    "hello": "Hi there! How can I help you?",
    "bye": "Goodbye! Have a great day!",
    "help": "Sure! What do you need help with?",
    "library": "The library is located at EAC Manila Campus Building 7, 3rd Floor. It is open every Monday to Saturday, and closed every Sunday.",
    "registrar": "The registrar's office is located at EAC Manila Campus Building 7, 2nd Floor. It is open from 8:00AM to 5:00PM.",
    "canteen": "The canteen is at the ground floor of EAC Manila Campus Building 5. It is open from 8:00AM to 5:00PM.",
    "accounting": "The accounting office can be found at EAC Manila Campus Building 7, 2nd Floor. It is open from 8:00AM to 5:00PM.",
    "thank you": "You're welcome! Is there anything else I can help you with?",
    "thanks": "You're welcome! Is there anything else I can help you with?",
    "admission": "1. For FRESHMEN, the requirements are: duly accomplished online application form, original copy of highschool report card or form 138, original copy of certificate of good moral character, photocopy of PSA or NSO issued birth certificate, and 1 copy of 2x2 colored picture. 2. For TRANSFEREES, DEGREE HOLDERS, and GRADUATE STUDENTS, the requirements are, duly accomplished application form, original copy and photocopy of TOR/copy of grades, original copy of certificate of good moral character, certificate of transfer credentials or honorable dismissal from the last school attended, photocopy of PSA issued birth certificate, 4 copies of 2x2 colored pictures, and marriage certificate for married female applicant. 3. For CROSS ENROLLEES, the requirements are, duly accomplished application form, 3 copies of croos-enrollment permit, and 1 copy of 2x2 colored picture. 4. For FOREIGN STUDENTS, duly accomplished online application form, original copy of acceptance letter from Emilio Aguinaldo College, alien certificate of registration/student visa/tourist visa, original and photocopy of certificate of quarantine for applicants with tourist visa, original and photocopy of certificate of transfer credential or original and photocopy of honorable dismissal for foreign students who are transferees from other colleges in the Philippines, passport pages where name, photo, date of birth and place of birth appear, original copy of personal history statement, form is available at the ASR Office or can be downloaded from the DFA website, and 1 copy of 2x2 colored picture.",
    "payment": "Payment method and process can be found on the Emilio Aguinaldo College official website: https://www.eac.edu.ph/",
    "courses": "The courses that Emilio Aguinaldo College - Manila offer can be found on the official website under Accredited Programs tab: https://www.eac.edu.ph/",
    "scholarship": "Scholarships, Financial Aid, and Student Assistance information, along with its application, eligibility criteria and retention, can be found on the official website under the Student Services tab: https://www.eac.edu.ph/"

};


const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");


sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        sendMessage();
    }
});


function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = sender === "user" ? "user-message" : "bot-message";

    if (sender === "bot") {
        const icon = document.createElement("img");
        icon.src = "right-logo.png"; // <-- replace with your image file
        msg.appendChild(icon);
    }

    const messageText = document.createElement("div");
    messageText.textContent = text;
    msg.appendChild(messageText);

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addTypingBubble() {
    const wrap = document.createElement("div");
    wrap.className = "typing-wrapper";
    const dots = document.createElement("div");
    dots.className = "typing-dots";
    dots.innerHTML = "<span></span><span></span><span></span>";
    wrap.appendChild(dots);
    chatBox.appendChild(wrap);
    chatBox.scrollTop = chatBox.scrollHeight;
    return wrap;
}


function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    userInput.value = "";
    userInput.focus();

    const lower = text.toLowerCase();
    let foundAnswer = null;

    for (let k in qaData) {
        if (lower.includes(k)) {
            foundAnswer = qaData[k];
            break;
        }
    }

    sendBtn.disabled = true;

    const typingEl = addTypingBubble();
    setTimeout(() => {
        typingEl.remove();
        addMessage(foundAnswer || "Sorry, I'm currently under development and may not have an answer to that yet. Please come back later or you can ask something else! ", "bot");
        chatBox.scrollTop = chatBox.scrollHeight;
        sendBtn.disabled = false;
    }, 800);
}