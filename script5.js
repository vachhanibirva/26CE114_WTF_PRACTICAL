document.getElementById("patientForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Get values and remove extra spaces
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let dob = document.getElementById("dob").value;
    let appointment = document.getElementById("appointment").value;
    
    // Optional file upload field reference (make sure you have an element with id="fileUpload")
    let fileInput = document.getElementById("fileUpload");

    let valid = true;   

    // Clear old error messages for every field
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("mobileError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("dobError").innerHTML = "";
    document.getElementById("appointmentError").innerHTML = "";
    
    let fileError = document.getElementById("fileError");
    if (fileError) fileError.innerHTML = "";
    
    document.getElementById("successMessage").innerHTML = "";

    // 1. Name validation (letters/spaces only, length between 3 and 30)
    let namePattern = /^[A-Za-z ]{3,30}$/;
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Name is required.";
        valid = false;
    } else if (name.length < 3 || name.length > 30) {
        document.getElementById("nameError").innerHTML = "Name must be between 3 and 30 characters.";
        valid = false;
    } else if (!namePattern.test(name)) {
        document.getElementById("nameError").innerHTML = "Name should contain only letters.";
        valid = false;
    }

    // 2. Email validation
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required.";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email address.";
        valid = false;
    }

    // 3. Mobile validation (Indian format: supports optional +91 and 10 digits starting with 6-9)
    let mobilePattern = /^[6-9][0-9]{9}$/;
    if (mobile === "") {
        document.getElementById("mobileError").innerHTML = "Mobile number is required.";
        valid = false;
    } else if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Enter a valid Indian mobile number (e.g., +919876543210 or 9876543210).";
        valid = false;
    }

    // 4. Password validation (at least 8 characters, letters and numbers)
    let passwordPattern = /^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/;
    if (password === "") {
        document.getElementById("passwordError").innerHTML = "Password is required.";
        valid = false;
    } else if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must be at least 8 characters, including letters and numbers.";
        valid = false;
    }

    // 5. Confirm password validation
    if (confirmPassword === "") {
        document.getElementById("confirmError").innerHTML = "Please confirm your password.";
        valid = false;
    } else if (password !== confirmPassword) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        valid = false;
    }

    // 6. Date of birth validation
    if (dob === "") {
        document.getElementById("dobError").innerHTML = "Date of birth is required.";
        valid = false;
    }

    // 7. Appointment date validation
    if (appointment === "") {
        document.getElementById("appointmentError").innerHTML = "Appointment date is required.";
        valid = false;
    }

    // 8. File upload validation (displays error message instead of letting it pass)
    if (fileInput) {
        if (fileInput.files.length === 0) {
            if (fileError) fileError.innerHTML = "Please upload the required file.";
            valid = false;
        }
    }

    // Final result
    if (valid) {
        document.getElementById("successMessage").innerHTML = "Registration successful!";
        alert("Patient registration successful.");
    }
});
