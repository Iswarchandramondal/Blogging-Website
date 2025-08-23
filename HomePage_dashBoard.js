// document.addEventListener("DOMContentLoaded", function () {

//     const username = localStorage.getItem("username");
        
//         if (username) {
//             console.log("Dashboard JS is working");
//             document.getElementById("username-display").innerText = `Welcome, ${username}`;
//         } else {
//             window.location.href = "/SignIn.html"; // Redirect if not logged in
//         }


//     const viewMoreButton = document.querySelector("#viewMoreBtn");
//     const blogGrid = document.querySelector(".blog-grid");
//     // const user = document.getElementById("username-display");

   
//     // document.addEventListener("DOMContentLoaded", function () {
//         const user = document.getElementById("username-display");
//         const infoBox = document.getElementById("user-info-box");
    
//         user.addEventListener("click", () => {
//             // Toggle visibility
//             infoBox.style.display = (infoBox.style.display === "block") ? "none" : "block";
//         });
    
//         // Hide info box when clicking outside
//         document.addEventListener("click", (event) => {
//             if (!user.contains(event.target) && !infoBox.contains(event.target)) {
//                 infoBox.style.display = "none";
//             }
//         });
//     // });
    

//     const newBlogs = [
//         "Blog 9", "Blog 10", "Blog 11", "Blog 12",
//         "Blog 13", "Blog 14", "Blog 15", "Blog 16"
//     ];

//     let batchIndex = 0;
//     const batchSize = 4; // Load 4 blogs at a time

//     viewMoreButton.addEventListener("click", function () {
//         if (batchIndex < newBlogs.length) {
//             for (let i = 0; i < batchSize && batchIndex < newBlogs.length; i++, batchIndex++) {
//                 const blogCard = document.createElement("div");
//                 blogCard.classList.add("blog-card");
//                 blogCard.textContent = newBlogs[batchIndex];
//                 blogGrid.appendChild(blogCard);
//             }
//         }
//     });

//     const darkModeToggle = document.getElementById("darkModeToggle");
//     if (localStorage.getItem("darkMode") === "enabled") {
//         document.body.classList.add("dark-mode");
//         darkModeToggle.innerText = "☀️ Light Mode";
//     }

//     darkModeToggle.addEventListener("click", () => {
//         document.body.classList.toggle("dark-mode");

//         if (document.body.classList.contains("dark-mode")) {
//             localStorage.setItem("darkMode", "enabled");
//             darkModeToggle.innerText = "☀️ Light Mode";
//         } else {
//             localStorage.setItem("darkMode", "disabled");
//             darkModeToggle.innerText = "🌙 Dark Mode";
//         }
//     });

//     // Image Carousel with Arrow Key Navigation
//     const carouselImages = [
//         "assets/image1.jpg",
//         "assets/image2.jpg",
//         "assets/image3.jpg",
//         "assets/image4.jpg"
//     ];

//     let currentImageIndex = 0;
//     const carouselElement = document.querySelector(".carousel-image");

//     function updateCarousel() {
//         carouselElement.src = carouselImages[currentImageIndex];
//     }

//     // Auto Change Images every 3 seconds
//     setInterval(() => {
//         currentImageIndex = (currentImageIndex + 1) % carouselImages.length;
//         updateCarousel();
//     }, 3000);

//     // Keyboard Navigation (Left & Right Arrow Keys)
//     document.addEventListener("keydown", function (event) {
//         if (event.key === "ArrowRight") {
//             currentImageIndex = (currentImageIndex + 1) % carouselImages.length;
//         } else if (event.key === "ArrowLeft") {
//             currentImageIndex = (currentImageIndex - 1 + carouselImages.length) % carouselImages.length;
//         }
//         updateCarousel();
//     });


   
    

//     // Initial load
//     updateCarousel();
// });




// document.addEventListener("DOMContentLoaded", () => {
//     // Get the user data from localStorage
//     const userData = localStorage.getItem("user");
    
//     if (!userData) {
//         console.log("No user data found, redirecting to login");
//         window.location.href = "SignIn.html";
//         return;
//     }

//     try {
//         const user = JSON.parse(userData);
//         console.log("Dashboard JS is working, user data:", user);
        
//         // Get the username display element
//         const usernameDisplay = document.getElementById("username-display");
        
//         if (usernameDisplay) {
//             // Display the actual username if available, otherwise fallback to email
//             const displayName = user.username || user.email.split('@')[0];
//             usernameDisplay.textContent = `Welcome, ${displayName}!`;
//             usernameDisplay.style.color = '#fff';  // Make it white to match navbar
//             usernameDisplay.style.marginLeft = '10px';  // Add some spacing
//         } else {
//             console.error("username-display element not found");
//         }

//         // Set username in both places
//         document.getElementById("username-display").textContent = user.username;
//         document.getElementById("sidebar-username").textContent = user.username;

//         // Profile and Sidebar functionality
//         const profileContainer = document.getElementById("profileContainer");
//         const sidebar = document.getElementById("sidebar");
//         const overlay = document.getElementById("overlay");
//         const logoutBtn = document.getElementById("logoutBtn");

//         // Toggle sidebar when clicking profile
//         profileContainer.addEventListener("click", () => {
//             sidebar.classList.add("active");
//             overlay.classList.add("active");
//         });

//         // Close sidebar when clicking overlay
//         overlay.addEventListener("click", () => {
//             sidebar.classList.remove("active");
//             overlay.classList.remove("active");
//         });

//         // Handle logout
//         logoutBtn.addEventListener("click", (e) => {
//             e.preventDefault();
//             localStorage.removeItem("user");
//             window.location.href = "HomePage.html";
//         });

//         // Close sidebar when clicking outside
//         document.addEventListener("click", (e) => {
//             if (!sidebar.contains(e.target) && !profileContainer.contains(e.target)) {
//                 sidebar.classList.remove("active");
//                 overlay.classList.remove("active");
//             }
//         });

//     } catch (error) {
//         console.error("Error parsing user data:", error);
//         localStorage.removeItem("user");  // Clear invalid data
//         window.location.href = "SignIn.html";
//     }
// });




document.addEventListener("DOMContentLoaded", () => {
    // Get the user data from localStorage
    const userData = localStorage.getItem("user");
    
    if (!userData) {
        console.log("No user data found, redirecting to login");
        window.location.href = "SignIn.html";
        return;
    }

    try {
        const user = JSON.parse(userData);
        console.log("Dashboard JS is working, user data:", user);
        
        // Get the username display element
        const usernameDisplay = document.getElementById("username-display");
        
        if (usernameDisplay) {
            // Display the actual username if available, otherwise fallback to email
            const displayName = user.username || user.email.split('@')[0];
            usernameDisplay.textContent = `Welcome, ${displayName}!`;
            usernameDisplay.style.color = '#fff';  // Make it white to match navbar
            usernameDisplay.style.marginLeft = '10px';  // Add some spacing
        } else {
            console.error("username-display element not found");
        }

        // Set username in both places
        document.getElementById("username-display").textContent = user.username;
        document.getElementById("sidebar-username").textContent = user.username;

        // Profile and Sidebar functionality
        const profileContainer = document.getElementById("profileContainer");
        const sidebar = document.getElementById("sidebar");
        const overlay = document.getElementById("overlay");
        const logoutBtn = document.getElementById("logoutBtn");

        // Toggle sidebar when clicking profile
        profileContainer.addEventListener("click", () => {
            sidebar.classList.add("active");
            overlay.classList.add("active");
        });

        // Close sidebar when clicking overlay
        overlay.addEventListener("click", () => {
            sidebar.classList.remove("active");
            overlay.classList.remove("active");
        });

        // Handle logout
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("user");
            window.location.href = "HomePage.html";
        });

        // Close sidebar when clicking outside
        document.addEventListener("click", (e) => {
            if (!sidebar.contains(e.target) && !profileContainer.contains(e.target)) {
                sidebar.classList.remove("active");
                overlay.classList.remove("active");
            }
        });

    } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("user");  // Clear invalid data
        window.location.href = "SignIn.html";
    }
});