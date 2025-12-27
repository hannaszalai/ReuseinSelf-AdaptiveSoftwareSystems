document.addEventListener("DOMContentLoaded", () => {
    const tocToggle = document.querySelector(".toc-toggle");
    const tocList = document.getElementById("toc-list");

    if (tocToggle && tocList) {
        tocToggle.addEventListener("click", () => {
            const expanded = tocToggle.getAttribute("aria-expanded") === "true";
            tocToggle.setAttribute("aria-expanded", String(!expanded));
            tocList.setAttribute("aria-hidden", String(expanded));
        });
    }

    const copyButton = document.getElementById("copy-citation");
    const citationText = document.getElementById("citation-text");

    if (copyButton && citationText) {
        copyButton.addEventListener("click", () => {
            citationText.select();
            citationText.setSelectionRange(0, citationText.value.length);
            try {
                document.execCommand("copy");
                copyButton.textContent = "Copied!";
                setTimeout(() => (copyButton.textContent = "Copy citation"), 2000);
            } catch {
                copyButton.textContent = "Copy manually";
            }
        });
    }
});
