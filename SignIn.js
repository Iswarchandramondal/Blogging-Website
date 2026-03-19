
function seterror(id, error) {
    var element = document.getElementById(id);
    element.parentElement.getElementsByClassName('formerror')[0].innerHTML = error;
}

function clearError(id) {
    document.getElementById(id).parentElement.getElementsByClassName('formerror')[0].innerHTML = "";
}

function validateLoginForm() {
    var returnval = true;
    var errors = document.getElementsByClassName('formerror');

    for (let item of errors) {
        item.innerHTML = "";
    }

    var email = document.forms['LoginForm']["email"].value;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        seterror("email", "*Enter a valid email address");
        returnval = false;
    }

    var password = document.forms['LoginForm']["password"].value;
    if (password.length < 6) {
        seterror("password", "*Password must be at least 6 characters long");
        returnval = false;
    }

    if (returnval) {
        signIn(email, password);
    }
    
    return false; // Prevent form from submitting normally
}

async function signIn(email, password) {
    try {
        // First, remove any existing error messages
        const existingMessages = document.querySelectorAll('.error-message');
        existingMessages.forEach(msg => msg.remove());

        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Invalid email or password!');
        }

        // Save user data to localStorage for dashboard/homepage
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('username', data.user.username);
        
        console.log('Login successful, redirecting to dashboard...');
        // Redirect to logged-in homepage/dashboard (absolute path)
        window.location.assign('/HomePage_dashBoard.html');

        
    } catch (error) {
        console.error('Login error:', error);
        
        // Remove any existing error messages again (just to be safe)
        const existingMessages = document.querySelectorAll('.error-message');
        existingMessages.forEach(msg => msg.remove());
        
        // Create and style error message
        const messageContainer = document.createElement('div');
        messageContainer.className = 'error-message';
        messageContainer.textContent = error.message || 'Invalid email or password!';
        messageContainer.style.cssText = `
            color: red;
            text-align: center;
            margin-bottom: 15px;
            font-size: 16px;
            width: 100%;
        `;
        
        const formContainer = document.querySelector('.form-container');
        const heading = formContainer.querySelector('h2');
        
        // Insert error message before the heading
        formContainer.insertBefore(messageContainer, heading);
    }
}

document.getElementById('email').oninput = function () {
    var emailInput = document.getElementById('email').value;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput)) {
        seterror("email", "*Enter a valid email address");
    } else {
        seterror("email", ""); 
    }
};

document.getElementById('password').oninput = function () {
    var passwordInput = document.getElementById('password').value;
    var passwordWarning = document.querySelector('.password span[style="color: red;"]');
    
    if (passwordInput.length === 0) {
        // Hide warning when no input
        passwordWarning.style.display = 'none';
    } else if (passwordInput.length < 6) {
        // Show warning when input length is between 1 and 5
        passwordWarning.style.display = 'block';
        seterror("password", "");
    } else {
        // Hide warning when input length is 6 or more
        passwordWarning.style.display = 'none';
        seterror("password", "");
    }
};

// Add event listener for the form
document.addEventListener('DOMContentLoaded', () => {
    // Hide password warning initially
    const passwordWarning = document.querySelector('.password span[style="color: red;"]');
    if (passwordWarning) {
        passwordWarning.style.display = 'none';
    }

    const form = document.querySelector('form[name="LoginForm"]');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            validateLoginForm();
        });
    }
});

