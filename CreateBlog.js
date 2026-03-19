document.addEventListener("DOMContentLoaded", function () {
    const imageUpload = document.getElementById("imageUpload");
    const previewImage = document.getElementById("previewImage");
    const removeImageBtn = document.getElementById("removeImageBtn");
    const blogForm = document.getElementById("blogForm");
    const blogTitle = document.getElementById("blogTitle");
    const blogCategory = document.getElementById("blogCategory");
    const blogTags = document.getElementById("blogTags");
    const blogContent = document.getElementById("blogContent");

    // Load saved data from localStorage (if available)
    if (localStorage.getItem("previewImage")) {
        previewImage.src = localStorage.getItem("previewImage");
        previewImage.style.display = "block";
    }
    if (localStorage.getItem("blogTitle")) {
        blogTitle.value = localStorage.getItem("blogTitle");
    }
    if (localStorage.getItem("blogContent")) {
        blogContent.value = localStorage.getItem("blogContent");
    }
    if (localStorage.getItem("blogCategory")) {
        blogCategory.value = localStorage.getItem("blogCategory");
    }
    if (localStorage.getItem("blogTags")) {
        blogTags.value = localStorage.getItem("blogTags");
    }

    // Event listener for image upload
    imageUpload.addEventListener("change", function () {
        const file = imageUpload.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                previewImage.src = e.target.result;
                previewImage.style.display = "block";
                // Save to localStorage
                localStorage.setItem("previewImage", e.target.result);
            };
            reader.readAsDataURL(file);
        }
    });

    function clearSelectedImage() {
        imageUpload.value = "";
        previewImage.src = "";
        previewImage.style.display = "none";
        localStorage.removeItem("previewImage");
    }

    if (removeImageBtn) {
        removeImageBtn.addEventListener("click", clearSelectedImage);
    }

    // Save text input in localStorage to persist data
    blogTitle.addEventListener("input", function () {
        localStorage.setItem("blogTitle", blogTitle.value);
    });

    blogCategory.addEventListener("change", function () {
        localStorage.setItem("blogCategory", blogCategory.value);
    });

    blogTags.addEventListener("input", function () {
        localStorage.setItem("blogTags", blogTags.value);
    });

    blogContent.addEventListener("input", function () {
        localStorage.setItem("blogContent", blogContent.value);
    });

    // Handle form submission
    blogForm.addEventListener("submit", async function (event) {
        event.preventDefault(); // Prevent page refresh

        // Get values
        const title = blogTitle.value.trim();
        const category = blogCategory.value;
        const tags = blogTags.value
            .split(",")
            .map(t => t.trim())
            .filter(Boolean);
        const content = blogContent.value.trim();

        const userData = localStorage.getItem("user");
        if (!userData) {
            alert("Please sign in again.");
            window.location.href = "/SignIn.html";
            return;
        }

        const user = JSON.parse(userData);
        let coverImage = localStorage.getItem("previewImage") || null;
        // Prevent "request entity too large" by skipping huge base64 images
        if (coverImage && coverImage.length > 1_500_000) {
            coverImage = null;
            alert("Image is too large, submitting blog without image.");
        }

        if (title && content && category) {
            const payload = {
                title,
                content,
                category,
                tags,
                coverImage,
                userId: user.id,
                authorName: user.username
            };

            const response = await fetch("/api/blogs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                alert(data.message || "Failed to submit blog.");
                return;
            }

            alert("Blog submitted successfully!");

            // Clear localStorage
            clearSelectedImage();
            localStorage.removeItem("blogTitle");
            localStorage.removeItem("blogCategory");
            localStorage.removeItem("blogTags");
            localStorage.removeItem("blogContent");

            // Go back to dashboard
            window.location.href = "/HomePage_dashBoard.html";
        } else {
            alert("Please fill in all fields before submitting.");
        }
    });
});