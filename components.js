class AppHeader extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';

        this.innerHTML = `
            <header class="app-header">
                <div class="container navbar">
                    <div class="logo">
                        <a href="index.html">IT<span>Portfolio</span></a>
                    </div>
                    <button class="menu-toggle" aria-label="Toggle navigation">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                    <nav class="nav-menu">
                        <ul class="nav-links">
                            <li><a href="index.html" class="${currentPath === 'index.html' ? 'active' : ''}">Home</a></li>
                            <li><a href="skills.html" class="${currentPath === 'skills.html' ? 'active' : ''}">Skills</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        `;

        // Wait to attach event listener to elements created in DOM
        setTimeout(() => {
            const toggle = this.querySelector('.menu-toggle');
            const menu = this.querySelector('.nav-menu');
            if(toggle && menu) {
                toggle.addEventListener('click', () => {
                    menu.classList.toggle('active');
                });
            }
        }, 0);
    }
}

class AppFooter extends HTMLElement {
    connectedCallback() {
        const year = new Date().getFullYear();
        this.innerHTML = `
            <footer class="app-footer">
                <div class="container">
                    <p>&copy; ${year} IT Student Portfolio | High-Performance Static Site.</p>
                </div>
            </footer>
        `;
    }
}

// Define custom elements safely
if (!customElements.get('app-header')) {
    customElements.define('app-header', AppHeader);
}
if (!customElements.get('app-footer')) {
    customElements.define('app-footer', AppFooter);
}
