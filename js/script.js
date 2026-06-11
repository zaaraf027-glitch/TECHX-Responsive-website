// Scroll Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", function() {
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('.material-symbols-outlined') : null;
    
    if (mobileMenuBtn && mobileMenu && menuIcon) {
        mobileMenuBtn.addEventListener("click", function() {
            const isHidden = mobileMenu.classList.contains("hidden");
            if (isHidden) {
                mobileMenu.classList.remove("hidden");
                mobileMenu.classList.add("flex");
                mobileMenuBtn.setAttribute("aria-expanded", "true");
                menuIcon.textContent = "close";
            } else {
                mobileMenu.classList.add("hidden");
                mobileMenu.classList.remove("flex");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
                menuIcon.textContent = "menu";
            }
        });
    }

    // Custom Dropdown Logic
    const selectWrapper = document.querySelector('.custom-select-wrapper');
    const input = document.getElementById('project_type');
    const menu = document.getElementById('dropdown-menu');
    const arrow = document.getElementById('select-arrow');

    if (selectWrapper && input && menu) {
        input.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.contains('invisible');
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        document.addEventListener('click', (e) => {
            if (!selectWrapper.contains(e.target)) {
                closeMenu();
            }
        });
    }

    function openMenu() {
        menu.classList.remove('invisible', 'opacity-0', 'translate-y-2');
        if(arrow) arrow.style.transform = 'translateY(-50%) rotate(180deg)';
        if(input) input.classList.add('border-primary');
    }

    function closeMenu() {
        if(!menu) return;
        menu.classList.add('invisible', 'opacity-0', 'translate-y-2');
        if(arrow) arrow.style.transform = 'translateY(-50%) rotate(0deg)';
        if(input) input.classList.remove('border-primary');
    }

    window.selectOption = function(value) {
        if(input) {
            input.value = value;
            input.dispatchEvent(new Event('input')); // Ensure floating label updates
        }
        closeMenu();
    };
});

// Toast notification for forms
function showToast(message, type) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    if (!toast) return;

    toastMessage.textContent = message;
    
    if(type === 'success') {
        toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-[16px] border border-primary/50 bg-[#140d09]/95 backdrop-blur-md shadow-2xl text-primary toast-show';
        toastIcon.textContent = 'check_circle';
    } else {
        toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-[16px] border border-red-500/50 bg-[#140d09]/95 backdrop-blur-md shadow-2xl text-red-400 toast-show';
        toastIcon.textContent = 'error';
    }

    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.remove('toast-show');
        toast.classList.add('toast-hide');
        setTimeout(() => {
            toast.classList.remove('flex');
            toast.classList.add('hidden');
        }, 300);
    }, 4000);
}

// Contact form handler
function handleSend(event) {
    event.preventDefault();
    const btn = document.getElementById('send-btn');
    if(!btn) return;
    const originalText = btn.innerHTML;
    
    btn.innerHTML = 'Sending... <span class="material-symbols-outlined animate-spin" aria-hidden="true">sync</span>';
    btn.disabled = true;
    btn.classList.add('opacity-80');

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.classList.remove('opacity-80');
        
        const form = document.getElementById('contactForm');
        if(form) form.reset();
        showToast('Proposal sent! We\'ll be in touch within 24 hours.', 'success');
    }, 1500);
}
