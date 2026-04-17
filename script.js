// ============ DATA ============
const firebaseConfig = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
};

const quizBank = {
    science: {
        label: "Science",
        description: "Physics, biology, chemistry, astronomy, and one visual question.",
        questions: [
            { id: "s1", difficulty: "easy", type: "Physics", text: "Which force keeps planets in orbit around the Sun?", options: ["Magnetism", "Gravity", "Friction", "Electricity"], answer: 1 },
            { id: "s2", difficulty: "easy", type: "Biology", text: "What part of the plant is primarily responsible for photosynthesis?", options: ["Root", "Stem", "Leaf", "Flower"], answer: 2 },
            { id: "s3", difficulty: "medium", type: "Astronomy", text: "Identify the planet shown below with its distinctive rings.", image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80", options: ["Mars", "Venus", "Saturn", "Mercury"], answer: 2 },
            { id: "s4", difficulty: "medium", type: "Chemistry", text: "What is the chemical symbol for sodium?", options: ["So", "Sd", "Na", "Sn"], answer: 2 },
            { id: "s5", difficulty: "hard", type: "Earth Science", text: "Which layer of Earth lies directly beneath the crust?", options: ["Outer core", "Mantle", "Inner core", "Atmosphere"], answer: 1 },
            { id: "s6", difficulty: "hard", type: "Biology", text: "Which blood cells help fight infections?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answer: 1 }
        ]
    },
    geography: {
        label: "Geography",
        description: "Countries, landmarks, maps, and a picture-based question.",
        questions: [
            { id: "g1", difficulty: "easy", type: "World Capitals", text: "What is the capital city of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2 },
            { id: "g2", difficulty: "easy", type: "Landforms", text: "Which river is most commonly listed as the world's longest in school quizzes?", options: ["Amazon", "Yangtze", "Nile", "Mississippi"], answer: 2 },
            { id: "g3", difficulty: "medium", type: "Landmark", text: "Which famous monument is shown in the picture below?", image: "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1200&q=80", options: ["Eiffel Tower", "Leaning Tower of Pisa", "Big Ben", "Statue of Liberty"], answer: 0 },
            { id: "g4", difficulty: "medium", type: "Continents", text: "Which continent is the Sahara Desert located in?", options: ["Asia", "Africa", "Australia", "South America"], answer: 1 },
            { id: "g5", difficulty: "hard", type: "Oceans", text: "Which ocean lies on the east coast of the United States?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 0 },
            { id: "g6", difficulty: "hard", type: "Maps", text: "Which direction is opposite to west?", options: ["North", "South", "East", "Southwest"], answer: 2 }
        ]
    },
    technology: {
        label: "Technology",
        description: "Computing basics, web concepts, security, and a hardware image question.",
        questions: [
            { id: "t1", difficulty: "easy", type: "Computers", text: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power User", "Central Program Utility", "Control Processing Unit"], answer: 0 },
            { id: "t2", difficulty: "easy", type: "Internet", text: "Which of these identifies a website address?", options: ["USB", "URL", "RAM", "HTML"], answer: 1 },
            { id: "t3", difficulty: "medium", type: "Hardware", text: "Which hardware component is shown below?", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80", options: ["Keyboard", "Motherboard", "Monitor", "Printer"], answer: 1 },
            { id: "t4", difficulty: "medium", type: "Software", text: "Which of the following is an operating system?", options: ["Linux", "Python", "Chrome", "Wi-Fi"], answer: 0 },
            { id: "t5", difficulty: "hard", type: "Security", text: "Which practice helps keep online accounts secure?", options: ["Using the same password everywhere", "Sharing passwords with friends", "Turning on two-factor authentication", "Ignoring software updates"], answer: 2 },
            { id: "t6", difficulty: "hard", type: "Web", text: "Which language is used to structure web pages?", options: ["CSS", "HTML", "SQL", "Photoshop"], answer: 1 }
        ]
    }
};

const cartoonAvatars = [
    { name: "Nerdy", emoji: "🤓", color: "#25c0f5" },
    { name: "Cool", emoji: "😎", color: "#ff7a18" },
    { name: "Happy", emoji: "😊", color: "#1dd1a1" },
    { name: "Genius", emoji: "🧠", color: "#9b5de5" },
    { name: "Athlete", emoji: "🏃", color: "#ff4f8b" },
    { name: "Artist", emoji: "🎨", color: "#f15bb5" },
    { name: "Reader", emoji: "📚", color: "#00bbf9" },
    { name: "Rocket", emoji: "🚀", color: "#00f5d4" },
    { name: "Star", emoji: "⭐", color: "#f1c40f" },
    { name: "Lightning", emoji: "⚡", color: "#ffd700" },
    { name: "Fire", emoji: "🔥", color: "#ff6b6b" },
    { name: "Wizard", emoji: "🧙", color: "#a78bfa" }
];

const avatarColors = ["#ff7a18", "#25c0f5", "#1dd1a1", "#ff4f8b", "#9b5de5", "#f15bb5", "#00bbf9", "#00f5d4"];

// ============ DOM ELEMENTS ============
const topicSelect = document.getElementById("topicSelect");
const timeSelect = document.getElementById("timeSelect");
const questionCountSelect = document.getElementById("questionCountSelect");
const nicknameInput = document.getElementById("nicknameInput");
const avatarPreview = document.getElementById("avatarPreview");
const shuffleAvatarBtn = document.getElementById("shuffleAvatarBtn");
const googleSignInBtn = document.getElementById("googleSignInBtn");
const localHostBtn = document.getElementById("localHostBtn");
const createLobbyBtn = document.getElementById("createLobbyBtn");
const joinLobbyBtn = document.getElementById("joinLobbyBtn");
const backToSetupBtn = document.getElementById("backToSetupBtn");
const startMatchBtn = document.getElementById("startMatchBtn");
const nextBtn = document.getElementById("nextBtn");
const finishTurnBtn = document.getElementById("finishTurnBtn");
const restartBtn = document.getElementById("restartBtn");
const confettiCanvas = document.getElementById("confettiCanvas");

const avatarStylesGrid = document.getElementById("avatarStylesGrid");
const colorPickerGrid = document.getElementById("colorPickerGrid");
const avatarPreviewLarge = document.getElementById("avatarPreviewLarge");
const randomizeAvatarBtn = document.getElementById("randomizeAvatarBtn");
const joinCodeInput = document.getElementById("joinCodeInput");
const joinByCodeBtn = document.getElementById("joinByCodeBtn");
const joinCodeDisplay = document.getElementById("joinCodeDisplay");
const copyCodeBtn = document.getElementById("copyCodeBtn");

const customTopicModal = document.getElementById("customTopicModal");
const createCustomTopicBtn = document.getElementById("createCustomTopicBtn");
const pdfUploadModal = document.getElementById("pdfUploadModal");
const uploadPdfBtn = document.getElementById("uploadPdfBtn");

// ============ STATE VARIABLES ============
let host = { name: "No host signed in", mode: "Local preview", isAuthenticated: false };
let selectedTopicKey = "science";
let selectedBaseCount = 5;
let selectedAvatarStyle = null;
let selectedAvatarColor = null;
let currentJoinCode = null;
let lobbyPlayers = [];

// Initialize confetti canvas if it exists
if (confettiCanvas) {
    const confettiContext = confettiCanvas.getContext("2d");
}

// ============ SIMPLE TEST ============
console.log("✅ Script loaded successfully!");
console.log("✅ Buttons found:", {
    googleSignInBtn: !!googleSignInBtn,
    localHostBtn: !!localHostBtn,
    shuffleAvatarBtn: !!shuffleAvatarBtn,
    createLobbyBtn: !!createLobbyBtn,
    topicSelect: !!topicSelect
});

// ============ BUTTON HANDLERS ============

function handleGoogleSignIn() {
    console.log("Google Sign In clicked");
    alert("Google Sign In functionality would go here");
}

function handleLocalHost() {
    console.log("Local Host clicked");
    host.name = "Local Host";
    host.mode = "Local preview";
    host.isAuthenticated = true;
    document.getElementById("hostNameText").textContent = host.name;
    document.getElementById("hostModeText").textContent = `Mode: ${host.mode}`;
    alert("✓ Connected as Local Host!");
}

function handleShuffleAvatar() {
    console.log("Shuffle Avatar clicked");
    setRandomAvatarStyle();
}

function setRandomAvatarStyle() {
    const randomIdx = Math.floor(Math.random() * cartoonAvatars.length);
    const randomColorIdx = Math.floor(Math.random() * avatarColors.length);
    
    selectedAvatarStyle = cartoonAvatars[randomIdx];
    selectedAvatarColor = avatarColors[randomColorIdx];
    
    // Update the large avatar preview in customizer section
    if (avatarPreviewLarge) {
        avatarPreviewLarge.textContent = selectedAvatarStyle.emoji;
        avatarPreviewLarge.style.background = selectedAvatarColor;
    }
    
    // Update the small avatar preview in LOBBY SETUP box
    if (avatarPreview) {
        avatarPreview.textContent = selectedAvatarStyle.emoji;
        avatarPreview.style.color = selectedAvatarColor;
    }
    
    console.log("Avatar shuffled:", selectedAvatarStyle.name, selectedAvatarColor);
}

function handleTopicChange() {
    console.log("Topic changed to:", topicSelect.value);
    selectedTopicKey = topicSelect.value;
    updateQuestionCountOptions();
    updateTopicPreview();
}

function updateQuestionCountOptions() {
    const topic = quizBank[selectedTopicKey];
    if (!topic) return;
    
    const count = topic.questions.length;
    questionCountSelect.innerHTML = "";
    for (let i = 1; i <= count; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i + " question" + (i > 1 ? "s" : "");
        if (i === Math.min(5, count)) option.selected = true;
        questionCountSelect.appendChild(option);
    }
}

function updateTopicPreview() {
    const topic = quizBank[selectedTopicKey];
    const previewEl = document.getElementById("topicPreview");
    if (previewEl && topic) {
        previewEl.innerHTML = `<strong>${topic.label}</strong><br>${topic.description}`;
    }
}

async function handleCreateLobby() {
    console.log("Create Lobby clicked");
    
    // Generate join code
    currentJoinCode = generateJoinCode();
    console.log("Join code generated:", currentJoinCode);
    
    // Add the host as the first player
    const hostPlayerName = "Host";
    addPlayerToLobby(hostPlayerName, selectedAvatarStyle?.emoji || "🎮", selectedAvatarColor || "#25c0f5");
    
    // Transition to lobby panel
    const setupPanel = document.getElementById("setupPanel");
    if (setupPanel) setupPanel.classList.add("hidden");
    
    const lobbyPanel = document.getElementById("lobbyPanel");
    if (lobbyPanel) lobbyPanel.classList.remove("hidden");
    
    // Update join code display
    if (joinCodeDisplay) {
        joinCodeDisplay.textContent = currentJoinCode;
        console.log("Join code displayed:", currentJoinCode);
    }
    
    console.log("\n" + "=".repeat(60));
    console.log("🔍 IP DETECTION STARTING...");
    console.log("=".repeat(60));
    
    // Display QR code
    await displayQRCode(currentJoinCode);
    
    // Show the QR code card
    const qrCodeCard = document.getElementById("qrCodeCard");
    if (qrCodeCard) {
        qrCodeCard.classList.remove("hidden");
        console.log("✅ QR code card is now visible");
    }
    
    // Update lobby meta
    const lobbyMeta = document.getElementById("lobbyMeta");
    if (lobbyMeta) {
        // Get the URL that works from other devices
        let accessUrl = window.location.origin + window.location.pathname;
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            const localIP = await getLocalIPAddress();
            if (localIP) {
                const port = window.location.port ? ':' + window.location.port : '';
                accessUrl = 'http://' + localIP + port + window.location.pathname;
                console.log("✅ Using detected local IP for lobby meta");
            } else {
                console.log("ℹ️  Could not detect IP, using localhost in lobby meta");
            }
        }
        
        lobbyMeta.textContent = "Waiting for players... Share code: " + currentJoinCode;
        lobbyMeta.innerHTML += "<br><small style='font-size: 0.8em; color: var(--muted);'>App URL for phones: <strong>" + accessUrl + "</strong></small>";
        console.log("📱 Phone access URL displayed in lobby:", accessUrl);
    }
    
    console.log("=".repeat(60));
    console.log("✅ LOBBY SETUP COMPLETE - Ready for players!");
    console.log("=".repeat(60) + "\n");
    
    alert("✓ Lobby opened! Join Code: " + currentJoinCode);
}

function generateJoinCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

function generateJoinCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

async function displayQRCode(code) {
    const qrContainer = document.getElementById("qrCodeContainer");
    if (!qrContainer) {
        console.warn("❌ QR code container not found");
        return;
    }
    
    if (typeof QRCode === 'undefined') {
        console.warn("❌ QRCode library not loaded. Make sure QRCode.js is included in index.html");
        qrContainer.innerHTML = "<p style='color: red; margin: 0; font-size: 12px;'>QR Library not loaded</p>";
        return;
    }
    
    try {
        console.log("Generating QR code for:", code);
        
        // Ensure container is visible and properly sized
        qrContainer.style.display = "flex";
        qrContainer.style.alignItems = "center";
        qrContainer.style.justifyContent = "center";
        qrContainer.style.background = "white";
        qrContainer.style.minWidth = "180px";
        qrContainer.style.minHeight = "180px";
        qrContainer.style.padding = "12px";
        qrContainer.style.borderRadius = "8px";
        
        // Clear the container completely
        while (qrContainer.firstChild) {
            qrContainer.removeChild(qrContainer.firstChild);
        }
        
        // Create temporary container for QR code
        const tempContainer = document.createElement("div");
        tempContainer.style.display = "flex";
        tempContainer.style.alignItems = "center";
        tempContainer.style.justifyContent = "center";
        
        // Create a scannable URL with the join code
        let appUrl = window.location.origin + window.location.pathname;
        
        // If on localhost, try to use IP address instead
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log("⚠️ Localhost detected - trying to get local IP for phone access");
            
            // Try to get local IP (fallback to localhost with instructions)
            let localIP = await getLocalIPAddress();
            
            if (localIP) {
                const port = window.location.port ? ':' + window.location.port : '';
                appUrl = 'http://' + localIP + port + window.location.pathname;
                console.log("✅ Detected local IP:", localIP);
                console.log("✅ QR will encode URL:", appUrl);
            } else {
                console.warn("❌ Could not detect local IP via WebRTC");
                console.log("⚠️  Attempting manual IP input fallback...");
                
                // Prompt user for manual IP input
                const manualIP = promptForManualIP();
                if (manualIP) {
                    const port = window.location.port ? ':' + window.location.port : '';
                    appUrl = 'http://' + manualIP + port + window.location.pathname;
                    console.log("✅ Using manual IP:", manualIP);
                    console.log("✅ QR will encode URL:", appUrl);
                } else {
                    console.log("ℹ️  No manual IP provided. Using localhost with instructions.");
                    console.log("   Users will need to scroll down for manual setup instructions.");
                }
            }
        }
        
        const qrCodeUrl = appUrl + (appUrl.includes("?") ? "&" : "?") + "join=" + code;
        
        console.log("QR Code will encode URL:", qrCodeUrl);
        
        // Generate QR code with URL instead of just code
        new QRCode(tempContainer, {
            text: qrCodeUrl,
            width: 160,
            height: 160,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        
        // Move generated QR to main container
        while (tempContainer.firstChild) {
            qrContainer.appendChild(tempContainer.firstChild);
        }
        
        console.log("✅ QR code generated successfully for:", code);
        console.log("📱 Scanned QR will open:", qrCodeUrl);
        
        // Verify rendering
        setTimeout(() => {
            const canvas = qrContainer.querySelector("canvas");
            const img = qrContainer.querySelector("img");
            if (canvas) {
                console.log("✅ QR Code canvas rendered:", canvas.width + "x" + canvas.height);
            } else if (img) {
                console.log("✅ QR Code image rendered");
            } else {
                console.warn("⚠️ QR Code element not found after generation");
            }
        }, 100);
        
    } catch (error) {
        console.error("❌ Error generating QR code:", error);
        qrContainer.innerHTML = "<p style='color: red; margin: 0; font-size: 12px;'>Error generating QR</p>";
    }
}

function promptForManualIP() {
    const userIP = prompt(
        "Could not auto-detect IP address.\n\n" +
        "Please enter your computer's local IP address:\n\n" +
        "To find it:\n" +
        "1. Windows: Open CMD and run 'ipconfig'\n" +
        "2. Look for 'IPv4 Address' (usually 192.168.x.x)\n" +
        "3. Enter it below (without http:// or port)\n\n" +
        "Example: 192.168.1.100",
        ""
    );
    
    if (userIP && userIP.trim()) {
        // Validate basic IP format
        const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
        if (ipRegex.test(userIP.trim())) {
            return userIP.trim();
        } else {
            alert("❌ Invalid IP address format. Please use format: 192.168.1.100");
            return null;
        }
    }
    
    return null;
}

function handleJoinLobby() {
    console.log("Join Lobby clicked");
    const nickname = nicknameInput.value.trim();
    if (!nickname) {
        alert("Please enter a nickname");
        return;
    }
    alert("✓ Joined as: " + nickname);
    goToLobby(nickname);
}

function handleCreateCustomTopic() {
    console.log("Create Custom Topic clicked");
    if (customTopicModal) {
        customTopicModal.classList.remove("hidden");
    }
}

function handleUploadPDF() {
    console.log("Upload PDF clicked");
    if (pdfUploadModal) {
        pdfUploadModal.classList.remove("hidden");
    }
}

function handleCopyCode() {
    console.log("Copy Code clicked");
    if (currentJoinCode) {
        navigator.clipboard.writeText(currentJoinCode);
        alert("✓ Code copied: " + currentJoinCode);
    }
}

// ============ UTILITY FUNCTIONS ============

function getLocalIPAddress() {
    return new Promise((resolve) => {
        try {
            // WebRTC IP detection - works in most modern browsers
            const RTCPeerConnection = window.RTCPeerConnection || window.webkitRTCPeerConnection;
            
            if (!RTCPeerConnection) {
                console.warn("⚠️ RTCPeerConnection not available");
                resolve(null);
                return;
            }
            
            const pc = new RTCPeerConnection({
                iceServers: []
            });
            
            const ips = [];
            let found = false;
            
            pc.onicecandidate = (ice) => {
                if (found) return;
                
                if (!ice || !ice.candidate) {
                    pc.close();
                    found = true;
                    // Return first IP found or null
                    resolve(ips.length > 0 ? ips[0] : null);
                    return;
                }
                
                const candidateStr = ice.candidate.candidate;
                const ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3})/;
                const ipMatch = ipRegex.exec(candidateStr);
                
                if (ipMatch) {
                    const ip = ipMatch[1];
                    // Filter out non-local IPs and loopback
                    if (!ips.includes(ip) && 
                        ip !== '127.0.0.1' && 
                        !ip.startsWith('255.') &&
                        ip.startsWith('192.') || ip.startsWith('10.') || ip.startsWith('172.')) {
                        ips.push(ip);
                        console.log("🔍 Found IP candidate:", ip);
                    }
                }
            };
            
            pc.createDataChannel("");
            pc.createOffer()
                .then(offer => pc.setLocalDescription(offer))
                .catch(err => console.warn("⚠️ Error creating offer:", err));
            
            // Timeout after 2 seconds
            setTimeout(() => {
                if (!found) {
                    found = true;
                    pc.close();
                    resolve(ips.length > 0 ? ips[0] : null);
                }
            }, 2000);
        } catch (error) {
            console.error("❌ Error in getLocalIPAddress:", error);
            resolve(null);
        }
    });
}

// ============ INITIALIZE AVATAR CUSTOMIZER ============

function initializeAvatarCustomizer() {
    console.log("Initializing Avatar Customizer");
    
    if (!avatarStylesGrid || !colorPickerGrid) {
        console.log("Avatar grid elements not found");
        return;
    }
    
    // Create avatar buttons
    avatarStylesGrid.innerHTML = cartoonAvatars
        .map((avatar, idx) => `
            <button class="avatar-style-btn" data-index="${idx}" title="${avatar.name}">
                ${avatar.emoji}
            </button>
        `).join("");
    
    // Create color buttons
    colorPickerGrid.innerHTML = avatarColors
        .map((color, idx) => `
            <button class="color-picker-btn" data-color="${color}" style="background-color: ${color};"></button>
        `).join("");
    
    // Set initial selection
    selectedAvatarStyle = cartoonAvatars[0];
    selectedAvatarColor = avatarColors[0];
    updateAvatarPreview();
    
    // Add event listeners to avatar buttons
    document.querySelectorAll(".avatar-style-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const idx = parseInt(this.dataset.index);
            selectedAvatarStyle = cartoonAvatars[idx];
            updateAvatarPreview();
            console.log("Avatar selected:", selectedAvatarStyle.name);
        });
    });
    
    // Add event listeners to color buttons
    document.querySelectorAll(".color-picker-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            selectedAvatarColor = this.dataset.color;
            updateAvatarPreview();
            console.log("Color selected:", selectedAvatarColor);
        });
    });
}

function updateAvatarPreview() {
    if (avatarPreviewLarge && selectedAvatarStyle) {
        avatarPreviewLarge.textContent = selectedAvatarStyle.emoji;
        avatarPreviewLarge.style.background = selectedAvatarColor;
        avatarPreviewLarge.style.boxShadow = `0 0 30px ${selectedAvatarColor}80`;
    }
}

// ============ QUIZ FLOW FUNCTIONS ============

function goToLobby(playerName) {
    console.log("Transitioning to lobby with player:", playerName);
    
    const setupPanel = document.getElementById("setupPanel");
    if (setupPanel) setupPanel.classList.add("hidden");
    
    const lobbyPanel = document.getElementById("lobbyPanel");
    if (lobbyPanel) lobbyPanel.classList.remove("hidden");
    
    addPlayerToLobby(playerName, selectedAvatarStyle.emoji, selectedAvatarColor);
    console.log("✅ Entered lobby");
}

function addPlayerToLobby(name, emoji, color) {
    const player = {
        name: name,
        emoji: emoji,
        color: color,
        score: 0,
        answers: 0
    };
    
    lobbyPlayers.push(player);
    
    const lobbyMeta = document.getElementById("lobbyMeta");
    if (lobbyMeta) {
        lobbyMeta.textContent = lobbyPlayers.length + " player" + (lobbyPlayers.length !== 1 ? "s" : "") + " joined";
    }
    
    displayLobbyPlayers();
}

function displayLobbyPlayers() {
    const lobbyGrid = document.getElementById("lobbyGrid");
    const livePlayerList = document.getElementById("livePlayerList");
    
    if (lobbyGrid) {
        lobbyGrid.innerHTML = lobbyPlayers.map(player => 
            '<div class="player-card" style="background-color: ' + player.color + '20; border: 2px solid ' + player.color + ';">' +
            '<div style="font-size: 2.5rem; margin-bottom: 8px;">' + player.emoji + '</div>' +
            '<strong>' + player.name + '</strong>' +
            '</div>'
        ).join("");
    }
    
    if (livePlayerList) {
        livePlayerList.innerHTML = lobbyPlayers.map(player => 
            '<div class="player-row" style="padding: 8px; border-bottom: 1px solid var(--line);">' +
            '<span>' + player.emoji + ' ' + player.name + '</span>' +
            '</div>'
        ).join("");
    }
}

function handleStartGame() {
    console.log("Start Game clicked");
    
    if (lobbyPlayers.length === 0) {
        alert("No players in lobby!");
        return;
    }
    
    startQuiz();
}

let currentPlayerIndex = 0;
let currentQuestionIndex = 0;
let currentQuestions = [];

function startQuiz() {
    console.log("Starting quiz...");
    
    const lobbyPanel = document.getElementById("lobbyPanel");
    if (lobbyPanel) lobbyPanel.classList.add("hidden");
    
    const quizPanel = document.getElementById("quizPanel");
    if (quizPanel) quizPanel.classList.remove("hidden");
    
    currentPlayerIndex = 0;
    currentQuestionIndex = 0;
    
    const timeLimit = parseInt(timeSelect.value) || 60;
    const questionCount = parseInt(questionCountSelect.value) || 5;
    
    const topicQuestions = quizBank[selectedTopicKey]?.questions || [];
    currentQuestions = topicQuestions.slice(0, questionCount);
    
    displayQuestion();
    console.log("✅ Quiz started with " + questionCount + " questions");
}

function displayQuestion() {
    if (currentPlayerIndex >= lobbyPlayers.length) {
        finishQuiz();
        return;
    }
    
    if (currentQuestionIndex >= currentQuestions.length) {
        currentPlayerIndex++;
        currentQuestionIndex = 0;
        displayQuestion();
        return;
    }
    
    const player = lobbyPlayers[currentPlayerIndex];
    const question = currentQuestions[currentQuestionIndex];
    
    console.log("Displaying question " + (currentQuestionIndex + 1) + " for " + player.name);
    
    const activePlayer = document.getElementById("activePlayer");
    if (activePlayer) activePlayer.textContent = player.name + " " + player.emoji;
    
    const activeTopic = document.getElementById("activeTopic");
    if (activeTopic) activeTopic.textContent = quizBank[selectedTopicKey].label;
    
    const playerTurnText = document.getElementById("playerTurnText");
    if (playerTurnText) playerTurnText.textContent = (currentPlayerIndex + 1) + " / " + lobbyPlayers.length;
    
    const progressText = document.getElementById("progressText");
    if (progressText) progressText.textContent = (currentQuestionIndex + 1) + " / " + currentQuestions.length;
    
    const questionText = document.getElementById("questionText");
    if (questionText) questionText.textContent = question.text;
    
    const questionTag = document.getElementById("questionTag");
    if (questionTag) questionTag.textContent = question.type || "Question";
    
    const imageWrap = document.getElementById("questionImageWrap");
    const questionImage = document.getElementById("questionImage");
    if (question.image) {
        if (imageWrap) imageWrap.classList.remove("hidden");
        if (questionImage) questionImage.src = question.image;
    } else {
        if (imageWrap) imageWrap.classList.add("hidden");
    }
    
    const optionsContainer = document.getElementById("optionsContainer");
    if (optionsContainer) {
        optionsContainer.innerHTML = question.options.map((option, idx) => 
            '<button class="option-btn" data-index="' + idx + '" onclick="handleSelectAnswer(' + idx + ')">' +
            option +
            '</button>'
        ).join("");
    }
}

function handleSelectAnswer(answerIndex) {
    console.log("Answer selected:", answerIndex);
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = answerIndex === question.answer;
    
    if (isCorrect) {
        lobbyPlayers[currentPlayerIndex].score += 10;
        console.log("✅ Correct!");
    } else {
        console.log("❌ Incorrect");
    }
    
    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
    });
    
    const correctBtn = document.querySelector('[data-index="' + question.answer + '"]');
    if (correctBtn) correctBtn.classList.add("correct");
    
    const feedbackChip = document.getElementById("feedbackChip");
    if (feedbackChip) {
        feedbackChip.textContent = isCorrect ? "✅ Correct!" : "❌ Wrong!";
        feedbackChip.style.color = isCorrect ? "#1dd1a1" : "#ff6b6b";
    }
}

function handleNextQuestion() {
    console.log("Next Question clicked");
    currentQuestionIndex++;
    displayQuestion();
}

function handleFinishTurn() {
    console.log("Finish Turn clicked");
    currentPlayerIndex++;
    currentQuestionIndex = 0;
    displayQuestion();
}

function finishQuiz() {
    console.log("Quiz finished!");
    
    lobbyPlayers.sort((a, b) => b.score - a.score);
    
    const resultsPanel = document.getElementById("resultsPanel");
    if (resultsPanel) resultsPanel.classList.remove("hidden");
    
    const quizPanel = document.getElementById("quizPanel");
    if (quizPanel) quizPanel.classList.add("hidden");
    
    console.log("✅ Showing results");
}

function handleBackToSetup() {
    console.log("Back to Setup clicked");
    
    lobbyPlayers = [];
    currentPlayerIndex = 0;
    currentQuestionIndex = 0;
    currentQuestions = [];
    
    const lobbyPanel = document.getElementById("lobbyPanel");
    if (lobbyPanel) lobbyPanel.classList.add("hidden");
    
    const setupPanel = document.getElementById("setupPanel");
    if (setupPanel) setupPanel.classList.remove("hidden");
    
    console.log("✅ Returned to setup");
}

// ============ REGISTER ALL EVENT LISTENERS ============

console.log("Registering event listeners...");

if (googleSignInBtn) googleSignInBtn.addEventListener("click", handleGoogleSignIn);
if (localHostBtn) localHostBtn.addEventListener("click", handleLocalHost);
if (shuffleAvatarBtn) shuffleAvatarBtn.addEventListener("click", handleShuffleAvatar);
if (randomizeAvatarBtn) randomizeAvatarBtn.addEventListener("click", handleShuffleAvatar);
if (topicSelect) topicSelect.addEventListener("change", handleTopicChange);
if (createLobbyBtn) createLobbyBtn.addEventListener("click", handleCreateLobby);
if (joinLobbyBtn) joinLobbyBtn.addEventListener("click", handleJoinLobby);
if (startMatchBtn) startMatchBtn.addEventListener("click", handleStartGame);
if (backToSetupBtn) backToSetupBtn.addEventListener("click", handleBackToSetup);
if (nextBtn) nextBtn.addEventListener("click", handleNextQuestion);
if (finishTurnBtn) finishTurnBtn.addEventListener("click", handleFinishTurn);
if (createCustomTopicBtn) createCustomTopicBtn.addEventListener("click", handleCreateCustomTopic);
if (uploadPdfBtn) uploadPdfBtn.addEventListener("click", handleUploadPDF);
if (copyCodeBtn) copyCodeBtn.addEventListener("click", handleCopyCode);

console.log("✅ All event listeners registered!");

// ============ INITIALIZE ============

console.log("Starting initialization...");

// Populate topic dropdown
if (topicSelect) {
    topicSelect.innerHTML = Object.entries(quizBank)
        .map(([key, value]) => `<option value="${key}">${value.label}</option>`)
        .join("");
    topicSelect.value = selectedTopicKey;
}

// Update question count
updateQuestionCountOptions();

// Update topic preview
updateTopicPreview();

// Initialize avatar customizer
initializeAvatarCustomizer();

// Check for join code in URL (from QR scan)
const urlParams = new URLSearchParams(window.location.search);
const joinCodeFromQR = urlParams.get("join");
if (joinCodeFromQR) {
    console.log("📱 Join code from QR:", joinCodeFromQR);
    if (joinCodeInput) {
        joinCodeInput.value = joinCodeFromQR.toUpperCase();
        console.log("✅ Auto-filled join code:", joinCodeFromQR);
    }
}

console.log("✅ Initialization complete!");
