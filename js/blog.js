
const params = new URLSearchParams(window.location.search);
const postId = params.get("post");

const post = insightsData.find(
    item => item.id === postId
);

const blogContent = document.getElementById("blogContent");

if (post) {
    const gallery = Array.isArray(post.gallery) ? post.gallery : [];
    const placeholder = post.placeholder || "assets/images/123.PNG";
    const cover = post.cover || gallery[0] || placeholder;

    document.title = post.title + " | Travel Stories";

    blogContent.innerHTML = `

        <header class="blog-hero">
            <img
                class="blog-hero-image"
                src="${cover}"
                alt="${post.title}"
                onerror="this.onerror=null; this.src='${placeholder}';"
            >
            <div class="blog-hero-content">
                <span class="blog-hero-eyebrow">Travel journal / ${post.location}</span>
                <div class="blog-header">
                    <span class="insight-date">${post.date}</span>
                    <h1>${post.title}</h1>
                    <p class="blog-location">📍 ${post.location}</p>
                </div>
                <span class="blog-hero-footer">TRAVEL STORY <span aria-hidden="true">→</span></span>
            </div>
        </header>

        <section class="blog-article">

            ${post.content}

        </section>

        ${gallery.length ? `
        <section class="gallery-section">

            <h2>Photo Gallery</h2>

            <p>Moments captured during this journey.</p>

            <div class="photo-gallery">

                ${gallery.map((photo, index) => `
                    <img
                        src="${photo}"
                        alt="${post.title} photo ${index + 1}"
                        class="gallery-image"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='${placeholder}';"
                        onclick="openLightbox(this.src)"
                    >
                `).join("")}

            </div>

        </section>
        ` : ""}

    `;

} else {

    blogContent.innerHTML = `
        <h1>Travel story not found</h1>
        <a href="index.html#insights">
            Return to travel stories
        </a>
    `;

}


// Image lightbox functionality

function openLightbox(src) {

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img src="${src}" alt="Travel gallery image">
    `;

    document.body.appendChild(lightbox);

    lightbox.addEventListener("click", () => {
        lightbox.remove();
    });

}
