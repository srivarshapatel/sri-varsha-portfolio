console.log("Sri Varsha Portfolio Loaded Successfully!");

const footer = document.querySelector("footer p");

if (footer) {
    const year = new Date().getFullYear();

    footer.textContent =
        `© ${year} Sri Varsha. All Rights Reserved.`;
}