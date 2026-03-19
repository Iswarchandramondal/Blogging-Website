
document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.querySelector("form[name='SignupForm']");

    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault(); 
        const formData = {
            username: document.getElementById("username").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            confirmPassword: document.getElementById("confirm-password").value,
            profession: document.getElementById("profession").value,
            birthdate: document.getElementById("birthdate").value,
            gender: document.querySelector("input[name='gender']:checked").value
        };

        console.log("Form data:", formData);

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch("/SignUp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            console.log("Response status:", response.status);

            const data = await response.json();
            console.log("Response data:", data); 

            if (!response.ok) {
                throw new Error(data.message || "Signup failed. Please try again.");
            }

            alert(data.message || "Signup successful!");
            window.location.href = "/HomePage.html"; 
        } catch (error) {
            console.error("Error during signup:", error); 
            alert(error.message); 
        }
    });
});