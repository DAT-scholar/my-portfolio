// MOBILE MAP INCASE YOU GET LOST

const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("show");

    const isOpen = mobileMenu.classList.contains("show");

    menuButton.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    menuButton.setAttribute("aria-expanded", isOpen);

});








// Close mobile menu

document.querySelectorAll("#mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("show");

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

        menuButton.setAttribute("aria-expanded", "false");

    });

});





// SCROLL REVEAL ANIMATION


const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});






// BACK TO TOP


const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});





// GET THAT YEAR


document.getElementById("year").textContent =
    new Date().getFullYear();



    

// ACTIVE NAVIGATION LINK




const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("text-paper");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("text-paper");

        }

    });

});





// PRIVACY NOTICE

function enterPortfolio() {

    const notice = document.getElementById('privacy-notice');

    if (!notice) return;

    notice.style.transition = 'opacity 0.5s ease';
    notice.style.opacity = '0';

    setTimeout(() => {
        notice.remove();
    }, 500);

    // Remember me pls
    sessionStorage.setItem('privacyAcknowledged', 'true');
}


// Check the visitor
document.addEventListener('DOMContentLoaded', () => {

    const notice = document.getElementById('privacy-notice');

    if (!notice) return;

    if (sessionStorage.getItem('privacyAcknowledged') === 'true') {
        notice.remove();
    }

});








// DONT NEED THIS BUT SAVING FOR FUTURE REF

const certificateViewer = document.getElementById("certificateViewer");
const certificateImage = document.getElementById("certificateImage");
const certificateTitle = document.getElementById("certificateTitle");
const closeCertificate = document.getElementById("closeCertificate");

document.querySelectorAll(".view-certificate").forEach(button => {

    button.addEventListener("click", () => {

        const imagePath = button.dataset.certificate;
        const title = button.dataset.title;

        certificateImage.src = imagePath;
        certificateImage.alt = title;
        certificateTitle.textContent = title;

        certificateViewer.showModal();

    });

});

closeCertificate.addEventListener("click", () => {
    certificateViewer.close();
});

// Cold outside
certificateViewer.addEventListener("click", event => {

    if (event.target === certificateViewer) {
        certificateViewer.close();
    }

});









// ================= DOCUMENTS MODAL =================

const resumeModal = document.getElementById("resumeModal");
const openResume = document.getElementById("openResume");
const closeResume = document.getElementById("closeResume");

const documentViewer = document.getElementById("documentViewer");
const documentName = document.getElementById("documentName");
const downloadDocument = document.getElementById("downloadDocument");
const documentTabs = document.querySelectorAll(".document-tab");

if (resumeModal && openResume && closeResume) {

    // OPEN MODAL
    openResume.addEventListener("click", () => {
        resumeModal.showModal();
    });

    // CLOSE MODAL
    closeResume.addEventListener("click", () => {
        resumeModal.close();
    });

    // CLOSE WHEN CLICKING OUTSIDE
    resumeModal.addEventListener("click", (event) => {
        if (event.target === resumeModal) {
            resumeModal.close();
        }
    });

    // SWITCH DOCUMENTS
    documentTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            const file = tab.dataset.file;
            const name = tab.dataset.name;

            documentViewer.src = file;
            documentViewer.title = name;

            downloadDocument.href = file;
            documentName.textContent =
                name.toUpperCase() + " / END OF DOCUMENT";

            // RESET TAB STYLES
            documentTabs.forEach(item => {
                item.classList.remove(
                    "bg-blood",
                    "text-white",
                    "border-blood"
                );

                item.classList.add(
                    "text-muted",
                    "border-white/20"
                );
            });

            // HIGHLIGHT ACTIVE TAB
            tab.classList.add(
                "bg-blood",
                "text-white",
                "border-blood"
            );

            tab.classList.remove(
                "text-muted",
                "border-white/20"
            );

        });

    });

}














// VISIOTRACK DEVELOPER GUIDE MODAL

function openGuide() {
    const modal = document.getElementById("guide-modal");

    if (!modal) return;

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.style.overflow = "hidden";
}

function closeGuide() {
    const modal = document.getElementById("guide-modal");

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.style.overflow = "";
}

// CLOSE WHEN CLICKING OUTSIDE
document.getElementById("guide-modal")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) {
        closeGuide();
    }
});

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeGuide();
    }
});













// CONSOLE MESSAGE FOR PEEPERS


console.log(`
========================================
       CLASSIFIED PERSONNEL RECORD
========================================

Subject: Diana Tumbokon
Division: Web Development
Case No: 101

WARNING:
Unauthorized access detected.

Just kidding. Welcome to the portfolio.

========================================
`);