/* ============================================
   CLOTH - Article Page JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // READING PROGRESS BAR
    // ============================================
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.prepend(progressBar);

    // Add styles for progress bar
    const progressStyle = document.createElement('style');
    progressStyle.textContent = `
        .reading-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(74, 93, 82, 0.2);
            z-index: 9999;
        }
        .reading-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #4a5d52, #6b8075);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(progressStyle);

    const progressBarFill = document.querySelector('.reading-progress-bar');

    window.addEventListener('scroll', function () {
        const article = document.querySelector('.article-content');
        if (article && progressBarFill) {
            const articleTop = article.offsetTop;
            const articleHeight = article.offsetHeight;
            const scrollPosition = window.scrollY - articleTop + window.innerHeight;
            const progress = Math.min(Math.max(scrollPosition / articleHeight * 100, 0), 100);
            progressBarFill.style.width = progress + '%';
        }
    });

    // ============================================
    // GENERATE TABLE OF CONTENTS DYNAMICALLY
    // ============================================
    const articleContent = document.querySelector('.article-content');
    const tocContent = document.querySelector('.toc-content > ul');

    if (articleContent && tocContent) {
        const headings = articleContent.querySelectorAll('h2, h3');

        if (headings.length > 0) {
            tocContent.innerHTML = '';
            let currentH2Item = null;
            let h3List = null;

            headings.forEach((heading, index) => {
                // Ensure heading has an ID
                if (!heading.id) {
                    heading.id = 'heading-' + index;
                }

                if (heading.tagName === 'H2') {
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = '#' + heading.id;
                    a.textContent = heading.textContent;
                    li.appendChild(a);
                    tocContent.appendChild(li);

                    currentH2Item = li;
                    h3List = null;
                } else if (heading.tagName === 'H3' && currentH2Item) {
                    if (!h3List) {
                        h3List = document.createElement('ul');
                        currentH2Item.appendChild(h3List);
                    }

                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = '#' + heading.id;
                    a.textContent = heading.textContent;
                    li.appendChild(a);
                    h3List.appendChild(li);
                }
            });
        }
    }

    // ============================================
    // SMOOTH SCROLL FOR TOC LINKS
    // ============================================
    const tocLinks = document.querySelectorAll('.toc-content a');

    tocLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // HIGHLIGHT CURRENT SECTION IN TOC
    // ============================================
    const headings = document.querySelectorAll('.article-content h2, .article-content h3');

    if (headings.length > 0 && tocLinks.length > 0) {
        window.addEventListener('scroll', function () {
            let current = '';

            headings.forEach(heading => {
                const sectionTop = heading.offsetTop - 120;

                if (window.scrollY >= sectionTop) {
                    current = heading.getAttribute('id');
                }
            });

            tocLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Add styles for active TOC link
    const tocActiveStyle = document.createElement('style');
    tocActiveStyle.textContent = `
        .toc-content a.active {
            color: #4a5d52;
            font-weight: 600;
        }
    `;
    document.head.appendChild(tocActiveStyle);

    // ============================================
    // LAZY LOAD IMAGES
    // ============================================
    const images = document.querySelectorAll('.article-content img');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            if (img.dataset.src) {
                imageObserver.observe(img);
            }
        });
    }

    // ============================================
    // COPY CODE BLOCKS
    // ============================================
    const codeBlocks = document.querySelectorAll('pre code');

    codeBlocks.forEach(block => {
        const wrapper = document.createElement('div');
        wrapper.className = 'code-wrapper';
        block.parentNode.insertBefore(wrapper, block.parentNode.firstChild);

        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Salin';
        copyBtn.addEventListener('click', function () {
            navigator.clipboard.writeText(block.textContent).then(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Disalin!';
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-copy"></i> Salin';
                }, 2000);
            });
        });

        wrapper.appendChild(copyBtn);
    });

    // ============================================
    // ESTIMATED READING TIME
    // ============================================
    const articleText = document.querySelector('.article-content');

    if (articleText) {
        const text = articleText.textContent;
        const wordCount = text.trim().split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200); // 200 words per minute

        const timeElement = document.querySelector('.article-meta .fa-clock')?.parentElement;
        if (timeElement) {
            timeElement.innerHTML = `<i class="fas fa-clock"></i> ${readingTime} menit baca`;
        }
    }

});
