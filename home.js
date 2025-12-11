const socialLinks = document.querySelectorAll(".social a");
const messageBox = document.getElementById("social-msg");

socialLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault(); // Stop page jump
        const socialName = link.getAttribute("data-name");
        
        messageBox.textContent = `You clicked ${socialName}!`;
        
        // Clear message after 2 seconds
        setTimeout(() => {
            messageBox.textContent = "";
        }, 2000);
    });
});
