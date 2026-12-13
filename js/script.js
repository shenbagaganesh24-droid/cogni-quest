function togglePassword(inputId, button) {

    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        button.textContent = "Show";
    }

}
function showAddUserForm() {
    document.getElementById("addUserForm").style.display = "block";
}

function hideAddUserForm() {
    document.getElementById("addUserForm").style.display = "none";
}

function addNewUser() {

    const name = document.getElementById("newUserName").value.trim();
    const age = document.getElementById("newUserAge").value;
    const language = document.getElementById("newUserLanguage").value;

    if (name === "" || age === "" || language === "") {
        alert("Please fill in all the details!");
        return;
    }

    if (Number(age) <= 0 || Number(age) > 120) {
        alert("Please enter a valid age.");
        return;
    }

    const userCard = `
        <div class="col-md-4">
        <div class="connected-user-card">
            <div class="user-avatar">👤</div>
            <h4>${escapeUserText(name)}</h4>
            <p>Age: ${Number(age)}</p>
            <p>Language: ${escapeUserText(language)}</p>
            <button class="btn btn-outline-success view-profile-btn">
                View Profile
            </button>
        </div>
    </div>
`;

    document.getElementById("newUsersList")
        .insertAdjacentHTML("beforeend", userCard);
const newCard = document.getElementById("newUsersList").lastElementChild;

const profileButton = newCard.querySelector(".view-profile-btn");

profileButton.addEventListener("click", function () {
    showUserProfile(name, age, language);
});
    document.getElementById("newUserName").value = "";
    document.getElementById("newUserAge").value = "";
    document.getElementById("newUserLanguage").value = "";

    hideAddUserForm();

    alert("New user added successfully!");
}

function escapeUserText(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
function showUserProfile(name, age, language) {
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileAge").textContent = age;
    document.getElementById("profileLanguage").textContent = language;

    document.getElementById("userProfileDetails").style.display = "block";
}

function closeUserProfile() {
    document.getElementById("userProfileDetails").style.display = "none";
}

function showMonthlyProgress() {
    document.getElementById("monthlyProgressPanel").style.display = "block";
}

function closeMonthlyProgress() {
    document.getElementById("monthlyProgressPanel").style.display = "none";
}

function downloadMonthlyReport() {
    const user = document.getElementById("reportUser").value;
    const month = document.getElementById("reportMonth").value;

    const report = document.getElementById("monthlyProgressPanel");

    const summary = report.querySelector("h4").textContent;

    const details = Array.from(report.querySelectorAll("p"))
        .map(item => item.textContent);

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to download the report.");
        return;
    }

    printWindow.document.write(`
        <html>
        <head>
            <title>Cogni Quest Monthly Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                }
                h1 {
                    color: #26734d;
                }
                p {
                    font-size: 16px;
                    margin: 15px 0;
                }
            </style>
        </head>
        <body>
            <h1>Cogni Quest</h1>
            <h2>Monthly Progress Report</h2>
            <p><strong>User:</strong> ${user}</p>
            <p><strong>Month:</strong> ${month || "Not selected"}</p>
            <h3>${summary}</h3>
            ${details.map(item => `<p>${item}</p>`).join("")}
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.onload = function () {
        printWindow.print();
    };
}

// MEMORY MATCH GAME

let memoryDeck = [];
let flippedCards = [];
let matchedPairs = 0;
let lockBoard = false;

function startMemoryMatch() {
    document.getElementById("memoryGamePanel").style.display = "block";
    shuffleMemoryCards();

    document.getElementById("memoryGamePanel").scrollIntoView({
        behavior: "smooth"
    });
}

function shuffleMemoryCards() {
    const pictures = ["🍎", "🐘", "🌻", "🚗", "🐦", "🏠"];

    memoryDeck = [...pictures, ...pictures];

    memoryDeck.sort(() => Math.random() - 0.5);

    flippedCards = [];
    matchedPairs = 0;
    lockBoard = false;

    document.getElementById("memoryGameStatus").textContent =
        "Find all 6 matching pairs!";

    const gameArea = document.getElementById("memoryCards");
    gameArea.innerHTML = "";

    memoryDeck.forEach((picture, index) => {
        gameArea.innerHTML += `
            <div class="col-6 col-md-3">
                <button
                    type="button"
                    class="btn btn-outline-success w-100"
                    style="height:90px; font-size:30px;"
                    id="memory-card-${index}"
                    onclick="flipMemoryCard(${index})">
                    ❓
                </button>
            </div>
        `;
    });
}

function flipMemoryCard(index) {
    if (lockBoard) return;
    if (flippedCards.includes(index)) return;

    const card = document.getElementById("memory-card-" + index);

    card.textContent = memoryDeck[index];
    flippedCards.push(index);

    if (flippedCards.length === 2) {
        lockBoard = true;

        const first = flippedCards[0];
        const second = flippedCards[1];

        if (memoryDeck[first] === memoryDeck[second]) {
            matchedPairs++;

            document.getElementById("memoryGameStatus").textContent =
                "Great job! Keep going!";

            flippedCards = [];
            lockBoard = false;

            if (matchedPairs === 6) {
                document.getElementById("memoryGameStatus").textContent =
                    "🎉 Congratulations! You matched all pairs!";
            }

        } else {
            document.getElementById("memoryGameStatus").textContent =
                "Not a match. Try again!";

            setTimeout(() => {
                document.getElementById("memory-card-" + first).textContent = "❓";
                document.getElementById("memory-card-" + second).textContent = "❓";

                flippedCards = [];
                lockBoard = false;
            }, 1000);
        }
    }
}

function closeMemoryMatch() {
    document.getElementById("memoryGamePanel").style.display = "none";
}

// NUMBER CHALLENGE GAME

function openNumberChallenge() {
    document.getElementById("numberGamePanel").style.display = "block";

    document.getElementById("numberAnswer").value = "";
    document.getElementById("numberFeedback").textContent = "";

    document.getElementById("numberGamePanel").scrollIntoView({
        behavior: "smooth"
    });
}

function checkNumberAnswer() {
    const answer = document.getElementById("numberAnswer").value;
    const feedback = document.getElementById("numberFeedback");

    if (answer === "") {
        feedback.textContent = "Please enter an answer!";
        feedback.style.color = "red";
    } 
    else if (Number(answer) === 10) {
        feedback.textContent = "Correct! Excellent work! 🎉";
        feedback.style.color = "green";
    } 
    else {
        feedback.textContent = "Not quite. Try again!";
        feedback.style.color = "red";
    }
}

function closeNumberChallenge() {
    document.getElementById("numberGamePanel").style.display = "none";
}

// PICTURE ASSOCIATION GAME

function openPictureGame() {
    document.getElementById("pictureGamePanel").style.display = "block";

    document.getElementById("pictureFeedback").textContent = "";

    document.getElementById("pictureGamePanel").scrollIntoView({
        behavior: "smooth"
    });
}

function checkPictureAnswer(answer) {
    const feedback = document.getElementById("pictureFeedback");

    if (answer === "Apple") {
        feedback.textContent = "Correct! Well done! 🎉";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Not quite! Try again. 😊";
        feedback.style.color = "red";
    }
}

function closePictureGame() {
    document.getElementById("pictureGamePanel").style.display = "none";
}

const correctPattern = ["🔴", "🔵", "🟢", "🟡"];
let enteredPattern = [];
let patternStarted = false;

function openPatternGame() {
    document.getElementById("patternGamePanel").style.display = "block";
    resetPatternGame();
    document.getElementById("patternGamePanel").scrollIntoView({ behavior: "smooth" });
}

function resetPatternGame() {
    enteredPattern = [];
    patternStarted = false;

    document.getElementById("patternSequence").textContent = "🔴 🔵 🟢 🟡";
    document.getElementById("patternFeedback").textContent =
        "Memorize the pattern, then press Hide Pattern & Start.";
}

function startPatternRecall() {
    enteredPattern = [];
    patternStarted = true;

    document.getElementById("patternSequence").textContent = "❓ ❓ ❓ ❓";
    document.getElementById("patternFeedback").textContent =
        "Now repeat the pattern in the correct order!";
}

function selectPatternShape(shape) {
    if (!patternStarted) {
        document.getElementById("patternFeedback").textContent =
            "Press Hide Pattern & Start first!";
        return;
    }

    enteredPattern.push(shape);

    if (enteredPattern.length === 4) {
        patternStarted = false;

        if (enteredPattern.every((value, index) =>
            value === correctPattern[index])) {

            document.getElementById("patternFeedback").textContent =
                "🎉 Excellent! You remembered the pattern!";
        } else {
            document.getElementById("patternFeedback").textContent =
                "Good try! Press Try Again to play once more.";
        }
    } else {
        document.getElementById("patternFeedback").textContent =
            "Selected " + enteredPattern.length + " of 4 shapes.";
    }
}

function closePatternGame() {
    document.getElementById("patternGamePanel").style.display = "none";
}

const familiarFaces = [
    { emoji: "👨", name: "Ravi" },
    { emoji: "👩", name: "Meena" },
    { emoji: "🧑", name: "Arun" }
];

let currentFaceIndex = 0;

function openFamiliarFaces() {
    document.getElementById("familiarFacesPanel").style.display = "block";
    currentFaceIndex = 0;
    showFamiliarFace();

    document.getElementById("familiarFacesPanel").scrollIntoView({
        behavior: "smooth"
    });
}

function showFamiliarFace() {
    const face = familiarFaces[currentFaceIndex];

    document.getElementById("faceEmoji").textContent = face.emoji;
    document.getElementById("faceName").textContent = face.name;
    document.getElementById("faceFeedback").textContent =
        "Remember this face and name!";
}

function checkFaceAnswer(answer) {
    const correctName = familiarFaces[currentFaceIndex].name;
    const feedback = document.getElementById("faceFeedback");

    if (answer === correctName) {
        feedback.textContent = "🎉 Correct! Well done!";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Good try! Look at the name and try again.";
        feedback.style.color = "red";
    }
}

function nextFamiliarFace() {
    currentFaceIndex++;

    if (currentFaceIndex >= familiarFaces.length) {
        currentFaceIndex = 0;
    }

    showFamiliarFace();
}

function closeFamiliarFaces() {
    document.getElementById("familiarFacesPanel").style.display = "none";
}

let weeklyQuizAnswers = {};

const correctQuizAnswers = {
    1: "Apple",
    2: "6",
    3: "Cat"
};

function checkQuizAnswer(question, answer) {
    weeklyQuizAnswers[question] = answer;

    document.getElementById("quizResult").textContent =
        "Answer recorded for Question " + question + "!";
}

function submitWeeklyQuiz() {
    let score = 0;

    for (let question in correctQuizAnswers) {
        if (weeklyQuizAnswers[question] === correctQuizAnswers[question]) {
            score++;
        }
    }

    const result = document.getElementById("quizResult");

    if (Object.keys(weeklyQuizAnswers).length < 3) {
        result.textContent = "Please answer all 3 questions!";
        result.style.color = "red";
        return;
    }

    result.textContent =
        "🎉 Your score: " + score + " / 3. Great effort!";

    result.style.color = "green";
}

const dashboardTranslations = {
    en: {
    welcome: "Welcome Back! 👋",
    message: "Your memory journey starts here.",
    language: "🌐 Choose Your Language:",
    profileTitle: "My Profile",
    profileName: "Name: User Name",
    profileLanguage: "Preferred Language: English",
    exploreHeading: "Explore Cogni Quest",
    game1Title: "Memory Match",
game1Description: "Match identical pictures.",
game2Title: "Number Challenge",
game2Description: "Remember and complete number sequences.",
game3Title: "Picture Association",
game3Description: "Identify pictures and their names.",
game4Title: "Pattern Recall",
game4Description: "Remember and repeat the pattern.",
game5Title: "Familiar Faces",
game5Description: "Recognize familiar faces.",
gamesHeading: "Cognitive Games",
quizTitle: "Weekly Quiz",
quizDescription: "Complete your weekly activities and quizzes."
},
    ta: {
    welcome: "மீண்டும் வரவேற்கிறோம்! 👋",
    message: "உங்கள் நினைவாற்றல் பயணம் இங்கே தொடங்குகிறது.",
    language: "🌐 உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்:",
    profileTitle: "எனது சுயவிவரம்",
    profileName: "பெயர்: பயனர்",
    profileLanguage: "விருப்பமான மொழி: தமிழ்",
    exploreHeading: "கோனி குவெஸ்ட் ஐ கண்டுபிடிக்கவும்",
    game1Title: "நினைவகப் பொருத்தம்",
game1Description: "ஒரே மாதிரியான படங்களைப் பொருத்தவும்.",
game2Title: "எண் சவால்",
game2Description: "எண் வரிசைகளை நினைவில் வைத்து முடிக்கவும்.",
game3Title: "படங்களை அடையாளம் காணுதல்",
game3Description: "படங்களையும் அவற்றின் பெயர்களையும் அடையாளம் காணவும்.",
game4Title: "வடிவ நினைவாற்றல்",
game4Description: "வடிவத்தை நினைவில் வைத்து மீண்டும் செய்யவும்.",
game5Title: "பழக்கமான முகங்கள்",
game5Description: "பழக்கமான முகங்களை அடையாளம் காணவும்.",
gamesHeading: "அறிவாற்றல் விளையாட்டுகள்",
quizTitle: "வாராந்திர வினாடி வினா",
quizDescription: "உங்கள் வாராந்திர செயல்பாடுகள் மற்றும் வினாடி வினாக்களை முடிக்கவும்.",
activitiesTitle: "இன்றைய செயல்பாடுகள்",
activitiesDescription: "உங்கள் தினசரி செயல்பாடுகளைப் பாருங்கள்",
},
    hi: {
    welcome: "वापसी पर स्वागत है! 👋",
    message: "आपकी याददाश्त की यात्रा यहाँ से शुरू होती है।",
    language: "🌐 अपनी भाषा चुनें:",
    profileTitle: "मेरी प्रोफ़ाइल",
    profileName: "नाम: उपयोगकर्ता",
    profileLanguage: "पसंदीदा भाषा: हिंदी",
    exploreHeading: "कोग्नी क्वेस्ट का अन्वेषण करें",
    game1Title: "याददाश्त मिलान",
game1Description: "एक जैसी तस्वीरों का मिलान करें।",
game2Title: "संख्या चुनौती",
game2Description: "संख्या क्रम को याद रखें और पूरा करें।",
game3Title: "चित्र पहचान",
game3Description: "चित्रों और उनके नामों को पहचानें।",
game4Title: "पैटर्न याद रखें",
game4Description: "पैटर्न याद रखें और दोहराएं।",
game5Title: "परिचित चेहरे",
game5Description: "परिचित चेहरों को पहचानें।",
gamesHeading: "संज्ञानात्मक खेल",
quizTitle: "साप्ताहिक प्रश्नोत्तरी",
quizDescription: "अपनी साप्ताहिक गतिविधियाँ और प्रश्नोत्तरी पूरी करें।",
activitiesTitle: "आज की गतिविधियाँ",
activitiesDescription: "अपनी दैनिक गतिविधियों को देखें",
}
};

function changeDashboardLanguage() {
    const language = document.getElementById("languageSelect").value;
    const words = dashboardTranslations[language];

    document.querySelector(".dashboard-welcome h1").textContent = words.welcome;
    document.querySelector(".dashboard-welcome p").textContent = words.message;
    document.querySelector("label[for='languageSelect']").textContent = words.language;
    document.getElementById("profileTitle").textContent = words.profileTitle;
    document.getElementById("profileName").textContent = words.profileName;
    document.getElementById("profileLanguage").textContent = words.profileLanguage;
    document.getElementById("exploreHeading").textContent = words.exploreHeading;
    document.getElementById("game1Title").textContent = words.game1Title;
document.getElementById("game1Description").textContent = words.game1Description;
    document.getElementById("game2Title").textContent = words.game2Title;
document.getElementById("game2Description").textContent = words.game2Description;
    document.getElementById("game3Title").textContent = words.game3Title;
document.getElementById("game3Description").textContent = words.game3Description;
    document.getElementById("game4Title").textContent = words.game4Title;
document.getElementById("game4Description").textContent = words.game4Description;
    document.getElementById("game5Title").textContent = words.game5Title;
document.getElementById("game5Description").textContent = words.game5Description;
    document.getElementById("gamesHeading").textContent = words.gamesHeading;
    document.getElementById("quizTitle").textContent = words.quizTitle;
    document.getElementById("quizDescription").textContent = words.quizDescription;
    document.getElementById("activitiesTitle").textContent = words.activitiesTitle;
    document.getElementById("activitiesDescription").textContent = words.activitiesDescription;
}
function updateActivityProgress() {
    const checkboxes = document.querySelectorAll(".activity-check");
    const completed = document.querySelectorAll(".activity-check:checked").length;

    document.getElementById("activityProgress").textContent =
        "Completed: " + completed + " / " + checkboxes.length;
}

document.querySelectorAll(".activity-check").forEach(function(box) {
    box.addEventListener("change", updateActivityProgress);
});
let currentTextSize = 16;

function changeTextSize(change) {
    currentTextSize += change;

    if (currentTextSize < 12) {
        currentTextSize = 12;
    }

    if (currentTextSize > 24) {
        currentTextSize = 24;
    }

    document.body.style.fontSize = currentTextSize + "px";
}

function toggleHighContrast() {
    document.body.classList.toggle("high-contrast");
}
function addDailyActivity() {
    const activityInput = document.getElementById("activityName");
    const timeInput = document.getElementById("activityTime");
    const activityList = document.getElementById("dailyActivityList");

    const activity = activityInput.value.trim();
    const time = timeInput.value;

    if (activity === "" || time === "") {
        alert("Please enter both activity name and time.");
        return;
    }

    const listItem = document.createElement("li");
    listItem.className = "list-group-item d-flex justify-content-between align-items-center";

    const activityText = document.createElement("span");
    activityText.textContent = time + " - " + activity;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Completed";
    completeButton.className = "btn btn-sm btn-success";

    completeButton.onclick = function () {
        activityText.style.textDecoration = "line-through";
        completeButton.textContent = "Done ✓";
        completeButton.disabled = true;
    };

    listItem.appendChild(activityText);
    listItem.appendChild(completeButton);
    activityList.appendChild(listItem);

    activityInput.value = "";
    timeInput.value = "";
}
function addCaregiverReminder() {
    const textInput = document.getElementById("reminderText");
    const dateInput = document.getElementById("reminderDate");
    const timeInput = document.getElementById("reminderTime");
    const reminderList = document.getElementById("caregiverReminderList");

    const reminder = textInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (reminder === "" || date === "" || time === "") {
        alert("Please enter reminder, date and time.");
        return;
    }

    const item = document.createElement("li");
    item.className = "list-group-item";

    item.textContent = date + " | " + time + " | " + reminder;

    reminderList.appendChild(item);

    textInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
}
function searchConnectedUsers() {
    const searchValue = document.getElementById("searchUser")
        .value.toLowerCase().trim();

    const userCards = document.querySelectorAll(".connected-user-card");

    userCards.forEach(function(card) {
        const userName = card.querySelector("h4").textContent.toLowerCase();

        const parentColumn = card.closest(".col-md-4");

        if (parentColumn) {
            parentColumn.style.display =
                userName.includes(searchValue) ? "" : "none";
        }
    });
}
// User Login Navigation
document.getElementById("userLoginForm")?.addEventListener("submit", function(event) {
    event.preventDefault();

    window.location.href = "user-dashboard.html";
});
// Caregiver Login Navigation
document.getElementById("caregiverLoginForm")?.addEventListener("submit", function(event) {
    event.preventDefault();

    window.location.href = "caregiver-dashboard.html";
});
