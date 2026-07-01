// ==========================================================================
// 1. GLOBAL PLATFORM SYSTEM ENGINE (NAVBAR DRAWER & LUCIDE HANDLERS)
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Generate icons across active DOM tree contexts cleanly
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const openMenuBtn = document.getElementById("openMenuTrigger");
    const closeMenuBtn = document.getElementById("closeMenuTrigger");
    const mobileSidebar = document.getElementById("mobileSidebar");
    const windowOverlay = document.getElementById("windowOverlay");

    // Open Mobile Drawer Layout Toggles
    if (openMenuBtn && mobileSidebar && windowOverlay) {
        openMenuBtn.addEventListener("click", () => {
            mobileSidebar.classList.add("active");
            windowOverlay.classList.add("active");
        });
    }

    // Close Navigation Layer Architecture Method
    const closeNavigationDrawer = () => {
        if (mobileSidebar && windowOverlay) {
            mobileSidebar.classList.remove("active");
            windowOverlay.classList.remove("active");
        }
    };

    if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeNavigationDrawer);
    if (windowOverlay) windowOverlay.addEventListener("click", closeNavigationDrawer);

    // Automatically trigger initial configuration view to maximum stars on load if element exists
    if (document.querySelector('.star-item')) {
        setRatingScore(5);
    }

    // Initialize feedback submit validation safely with a safety timeout wrapper loop
    const feedbackForm = document.getElementById('feedbackFormAction');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            alert("Thank you! Opening your system's default mail application to hand off feedback details.");
            
            // Allow the browser process engine enough time to pass text elements to mail client before cleaning field layers
            setTimeout(() => {
                this.reset();
                setRatingScore(5);
            }, 600);
        });
    }
});

// ==========================================================================
// 2. INTERACTIVE STAR RATING INSTANCE ENGINE
// ==========================================================================
function setRatingScore(score) {
    const hiddenInput = document.getElementById('serviceRatingScore');
    if (hiddenInput) {
        hiddenInput.value = score;
    }
    
    const stars = document.querySelectorAll('.star-item');
    stars.forEach((star, index) => {
        if (index < score) {
            star.style.color = '#eab308'; // Active Gold Star
        } else {
            star.style.color = '#cbd5e1'; // Reset Muted Gray Star
        }
    });
}

// ==========================================================================
// 3. AUTOMATED DIAGNOSTIC NETWORK RECOVERY FLOW TREE
// ==========================================================================
function goToStep(outcome, customMessage = "") {
    // Escalate immediately to the engineers on the WhatsApp helpdesk
    if (outcome === 'contactSupport') {
        const message = encodeURIComponent(`Hello Yala Telco Support. My fiber internet connection is experiencing a drop. Diagnostic status: ${customMessage}. Please inspect my subscriber loop entry line.`);
        window.open(`https://wa.me/254769703584?text=${message}`, '_blank');
        return;
    }
    
    const container = document.getElementById('troubleshooterStepContainer');
    if (!container) return;

    if (outcome === 'green') {
        container.innerHTML = `
            <div class="diagnostic-step">
                <h4>Step 2: Check your Wi-Fi Device Settings</h4>
                <p>Since your fiber signal light is a healthy solid green, your outside incoming connection is operational. Try resetting your device's local Wi-Fi connection toggle.</p>
                <div class="diagnostic-options">
                    <button class="diag-btn" onclick="goToStep('resolved')">Yes, it works now!</button>
                    <button class="diag-btn alert-btn" onclick="goToStep('powercycle')">No, it's still down</button>
                </div>
            </div>`;
    } else if (outcome === 'red') {
        container.innerHTML = `
            <div class="diagnostic-step">
                <h4>⚠️ Fiber Signal Loss Detected (LOS)</h4>
                <p>A red warning light indicates an optical signal structural drop, likely due to physical tension or a bend cut along your distribution point cable.</p>
                <div class="diagnostic-options">
                    <button class="diag-btn" onclick="goToStep('powercycle')">Try Router Restart</button>
                    <button class="diag-btn alert-btn" onclick="goToStep('contactSupport', 'Red LOS Signal Drop Indicator')">Escalate Ticket</button>
                </div>
            </div>`;
    } else if (outcome === 'powercycle') {
        container.innerHTML = `
            <div class="diagnostic-step">
                <h4>Step 3: Power Cycle the ONU/Router Unit</h4>
                <p>Disconnect the power adapter from the wall switch for a full 30 seconds. Plug it back in and give it 2 minutes to synchronize tracking frames with the core station.</p>
                <div class="diagnostic-options">
                    <button class="diag-btn" onclick="goToStep('resolved')">Fixed!</button>
                    <button class="diag-btn alert-btn" onclick="goToStep('contactSupport', 'Failed completely after automated ONU power cycle reset sequence')">Still Offline</button>
                </div>
            </div>`;
    } else if (outcome === 'resolved') {
        container.innerHTML = `
            <div class="diagnostic-step text-center success-box">
                <h4>🎉 Connection Restored Successfully!</h4>
                <p>Excellent work! Your high-speed fiber terminal gateway is online and routing packages smoothly.</p>
                <button class="diag-btn" onclick="location.reload()" style="margin-top:1rem; max-width:150px; margin-left:auto; margin-right:auto;">Finish Scan</button>
            </div>`;
    }
    
    // Dynamically regenerate structural Lucide vector properties injected into new card blocks
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}