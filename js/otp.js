document.getElementById("sendOtpBtn").addEventListener("click", sendOtp);
document.getElementById("verifyOtpBtn").addEventListener("click", verifyOtp);
document.getElementById("resendOtpBtn").addEventListener("click", resendOtp);

let generatedOtp = "";
let resendTimer;

function sendOtp() {
    const phone = document.getElementById("phone").value;
    if (!phone || phone.length < 10 || phone.length > 10) {
        document.getElementById("message").textContent = "Please enter 10 digit number";
        return;
    }
    generateAndSendOtp();
    document.getElementById("otpSection").style.display = "block";
    document.getElementById("sendOtpBtn").style.display = "none";
    startResendTimer();
}

function generateAndSendOtp() {
    generatedOtp = Math.floor(1000 + Math.random() * 9000).toString(); // Generate 4-digit OTP
    console.log(`OTP Sent: ${generatedOtp}`); // OTP to console log.
    document.getElementById("message").textContent = "OTP sent successfully!";
}

function verifyOtp() {
    const enteredOtp = document.getElementById("otp").value;
    if (enteredOtp === generatedOtp) {
        document.getElementById("message").textContent = "Login successful!";
        document.getElementById("message").style.color = "green";
        clearTimeout(resendTimer);
    } else {
        document.getElementById("message").textContent = "Invalid OTP. Please try again.";
    }
}

function resendOtp() {
    generateAndSendOtp();
    document.getElementById("message").textContent = "OTP resent successfully!";
    startResendTimer();
}

function startResendTimer() {
    const resendBtn = document.getElementById("resendOtpBtn");
    let timeLeft = 30; // Resend OTP countldown time in seconds
    resendBtn.disabled = true;
    resendTimer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(resendTimer);
            resendBtn.disabled = false;
            resendBtn.textContent = "Resend OTP";
        } else {
            resendBtn.textContent = `Resend OTP in ${timeLeft--}s`;
        }
    }, 1000);
}