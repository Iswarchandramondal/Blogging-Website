document.addEventListener("DOMContentLoaded", function () {
    const viewMoreButton = document.querySelector("#viewMoreBtn");
    const blogGrid = document.getElementById("latestBlogs");
    let page = 0;
    const pageSize = 10;
    const seenIds = new Set();

    function escapeHtml(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function formatDate(dateString) {
        if (!dateString) return "";
        const d = new Date(dateString);
        if (Number.isNaN(d.getTime())) return "";
        return d.toLocaleDateString();
    }

    function renderBlogCard(blog) {
        const title = escapeHtml(blog.title);
        const author = escapeHtml(blog.authorName || "Unknown");
        const category = escapeHtml(blog.category || "");
        const date = formatDate(blog.createdAt);
        const snippet = escapeHtml((blog.content || "").slice(0, 160));
        const cover = blog.coverImage ? `<img class="blog-cover" src="${escapeHtml(blog.coverImage)}" alt="Cover">` : "";

        const card = document.createElement("div");
        card.className = "blog-card blog-card--dynamic";
        card.innerHTML = `
            ${cover}
            <div class="blog-card-body">
                <div class="blog-card-meta">
                    <span class="blog-chip">${category}</span>
                    <span class="blog-date">${escapeHtml(date)}</span>
                </div>
                <h3 class="blog-title">${title}</h3>
                <p class="blog-author">by ${author}</p>
                <p class="blog-snippet">${snippet}${blog.content && blog.content.length > 160 ? "..." : ""}</p>
            </div>
        `;
        return card;
    }

    async function loadLatest() {
        if (!blogGrid) return;
        viewMoreButton.disabled = true;
        viewMoreButton.style.opacity = "0.8";

        const res = await fetch(`/api/blogs?page=${page}&limit=${pageSize}`);
        const data = await res.json().catch(() => ({}));
        const blogs = data.blogs || [];

        if (!res.ok) {
            alert(data.message || "Failed to load blogs.");
            viewMoreButton.disabled = false;
            viewMoreButton.style.opacity = "1";
            return;
        }

        if (page === 0) {
            blogGrid.innerHTML = "";
            seenIds.clear();
        }

        const newOnes = blogs.filter(b => {
            const id = b && (b._id || b.id);
            if (!id) return true;
            if (seenIds.has(id)) return false;
            seenIds.add(id);
            return true;
        });

        newOnes.forEach(b => blogGrid.appendChild(renderBlogCard(b)));

        page += 1;
        viewMoreButton.disabled = blogs.length < pageSize || newOnes.length === 0;
        viewMoreButton.style.opacity = viewMoreButton.disabled ? "0.6" : "1";
    }

    if (viewMoreButton) {
        viewMoreButton.addEventListener("click", loadLatest);
    }
    loadLatest().catch(console.error);

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById("darkModeToggle");
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        darkModeToggle.innerText = "☀️ Light Mode";
    }

    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
            darkModeToggle.innerText = "☀️ Light Mode";
        } else {
            localStorage.setItem("darkMode", "disabled");
            darkModeToggle.innerText = "🌙 Dark Mode";
        }
    });

    // Image Carousel with Arrow Key Navigation
    const carouselImages = [
        "assets/image1.jpg",
        "assets/image2.jpg",
        "assets/image3.jpg",
        "assets/image4.jpg"
    ];

    let currentImageIndex = 0;
    const carouselElement = document.querySelector(".carousel-image");

    function updateCarousel() {
        carouselElement.src = carouselImages[currentImageIndex];
    }

    // Auto Change Images every 3 seconds
    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % carouselImages.length;
        updateCarousel();
    }, 3000);

    // Keyboard Navigation (Left & Right Arrow Keys)
    document.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            currentImageIndex = (currentImageIndex + 1) % carouselImages.length;
        } else if (event.key === "ArrowLeft") {
            currentImageIndex = (currentImageIndex - 1 + carouselImages.length) % carouselImages.length;
        }
        updateCarousel();
    });

    // Initial load
    updateCarousel();
});