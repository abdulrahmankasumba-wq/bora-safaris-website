/**
 * Bora East Africa Safaris - Blog Registry, Pagination & Editorial Article Engine
 *
 * Powers both:
 *  1. blog.html (Stories from East Africa hub grid & pagination)
 *  2. blog/*.html individual editorial article pages (sticky TOC, reading time,
 *     social sharing, and "Continue Exploring" related stories)
 *
 * All article thumbnail images reference existing photographs in tour image/field images/.
 */

window.BORA_BLOG_ARTICLES = [
    {
        id: "beyond-the-ordinary-game-drive-lion-tracking",
        title: "Beyond the Ordinary Game Drive: Lion Tracking in Queen Elizabeth National Park",
        category: "Safari Stories",
        excerpt: "Step past the standard safari route across the Kasenyi Plains to join rangers and researchers tracking collared lions in the cool of dawn.",
        date: "November 2026",
        readTime: "5 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/lion closeup (2).jpeg",
        url: "blog/beyond-the-ordinary-game-drive-lion-tracking.html",
        relatedIds: [
            "queen-elizabeth-vs-murchison-falls",
            "activities-in-murchison-falls-national-park",
            "kidepo-valley-national-park"
        ]
    },
    {
        id: "queen-elizabeth-vs-murchison-falls",
        title: "Queen Elizabeth vs Murchison Falls: Where Does Uganda Offer the Better Game Drive?",
        category: "Destinations",
        excerpt: "From Ishasha's tree-climbing lions and Kazinga Channel to the Buligi Peninsula and the thunderous Nile gorge, compare Uganda's two premier savannah parks.",
        date: "November 2026",
        readTime: "9 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/bwindi/PXL_20261127_122422915.jpg",
        url: "blog/queen-elizabeth-vs-murchison-falls.html",
        relatedIds: [
            "beyond-the-ordinary-game-drive-lion-tracking",
            "activities-in-murchison-falls-national-park",
            "kidepo-valley-national-park"
        ]
    },
    {
        id: "activities-in-murchison-falls-national-park",
        title: "Activities in Murchison Falls National Park",
        category: "Travel Guides",
        excerpt: "Nile boat cruises, Buligi savannah game drives, shoebill birdwatching, Budongo chimpanzees, and standing above the seven-metre gorge.",
        date: "November 2026",
        readTime: "7 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/boat cruise (1).jpeg",
        url: "blog/activities-in-murchison-falls-national-park.html",
        relatedIds: [
            "queen-elizabeth-vs-murchison-falls",
            "beyond-the-ordinary-game-drive-lion-tracking",
            "kidepo-valley-national-park"
        ]
    },
    {
        id: "are-silverback-gorillas-harmful",
        title: "Are Silverback Gorillas Harmful?",
        category: "Wildlife",
        excerpt: "Understanding mountain gorilla temperament, chest-beating displays, and the Uganda Wildlife Authority rules that keep every Bwindi encounter safe.",
        date: "November 2026",
        readTime: "7 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/bwindi/PXL_20261126_064230911.jpg",
        url: "blog/are-silverback-gorillas-harmful.html",
        relatedIds: [
            "baby-mountain-gorillas-10-fascinating-facts",
            "beyond-the-ordinary-game-drive-lion-tracking",
            "kidepo-valley-national-park"
        ]
    },
    {
        id: "cheap-places-to-travel-to-and-discover",
        title: "Cheap Places to Travel to and Discover",
        category: "Travel Guides",
        excerpt: "Eight rewarding Uganda escapes — from Jinja and Lake Mburo to Fort Portal, Sipi Falls, and Lake Bunyonyi — without stretching your budget.",
        date: "November 2026",
        readTime: "8 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/antelope.jpeg",
        url: "blog/cheap-places-to-travel-to-and-discover.html",
        relatedIds: [
            "activities-in-murchison-falls-national-park",
            "queen-elizabeth-vs-murchison-falls",
            "are-silverback-gorillas-harmful"
        ]
    },
    {
        id: "kidepo-valley-national-park",
        title: "Kidepo Valley National Park: Discovering Uganda's Untamed Wilderness",
        category: "Destinations",
        excerpt: "Journey to Karamoja's remote savannah plains, Narus Valley, Kanangorok Hot Springs, 476 bird species, and the living heritage of the Karamojong and Ik.",
        date: "November 2026",
        readTime: "8 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/buffalos.jpeg",
        url: "blog/kidepo-valley-national-park.html",
        relatedIds: [
            "queen-elizabeth-vs-murchison-falls",
            "activities-in-murchison-falls-national-park",
            "beyond-the-ordinary-game-drive-lion-tracking"
        ]
    },
    {
        id: "baby-mountain-gorillas-10-fascinating-facts",
        title: "Baby Mountain Gorillas: 10 Fascinating Facts About Their Early Lives",
        category: "Wildlife",
        excerpt: "From an eight-and-a-half-month pregnancy and learning through play to Bwindi weaning milestones and silverback protection, discover how baby mountain gorillas grow.",
        date: "December 2026",
        readTime: "6 min read",
        author: "Bora Editorial Team",
        image: "tour image/gorilla and baby.jpeg",
        url: "blog/baby-mountain-gorillas-10-fascinating-facts.html",
        relatedIds: [
            "are-silverback-gorillas-harmful",
            "queen-elizabeth-vs-murchison-falls",
            "kidepo-valley-national-park"
        ]
    },
    {
        id: "activities-in-kibale-national-park",
        title: "Beyond Chimpanzee Tracking: The Best Activities to Experience in Kibale National Park",
        category: "Travel Guides",
        excerpt: "Explore guided forest walks, Bigodi Wetland Sanctuary, night walks, birdwatching, Chimpanzee Habituation, Fort Portal crater lakes, and local communities around Kibale.",
        date: "December 2026",
        readTime: "7 min read",
        author: "Bora Editorial Team",
        image: "tour image/kibale monkey 2.webp",
        url: "blog/activities-in-kibale-national-park.html",
        relatedIds: [
            "baby-mountain-gorillas-10-fascinating-facts",
            "activities-in-murchison-falls-national-park",
            "cheap-places-to-travel-to-and-discover"
        ]
    },
    {
        id: "gorillas-and-chimpanzees-differences",
        title: "Gorillas and Chimpanzees: Understanding the Differences Between Our Closest Relatives",
        category: "Wildlife",
        excerpt: "Compare Uganda's two great apes across evolution, size, diet, cohesive silverback families vs. fission-fusion communities, tool use, and conservation in Bwindi and Kibale.",
        date: "December 2026",
        readTime: "8 min read",
        author: "Bora Editorial Team",
        image: "tour image/bwindi silverback gorilla.png",
        url: "blog/gorillas-and-chimpanzees-differences.html",
        relatedIds: [
            "are-silverback-gorillas-harmful",
            "baby-mountain-gorillas-10-fascinating-facts",
            "activities-in-kibale-national-park"
        ]
    },
    {
        id: "mountain-gorilla-families-bwindi",
        title: "How Mountain Gorilla Families Are Organised",
        category: "Wildlife",
        excerpt: "Explore silverback leadership, Bwindi's four trekking sectors (Buhoma, Ruhija, Rushaga, Nkuringo), historic families like Mubare, and how conservation protects these living social groups.",
        date: "December 2026",
        readTime: "8 min read",
        author: "Bora Editorial Team",
        image: "assets/images/article_gorilla_trekking.png",
        url: "blog/mountain-gorilla-families-bwindi.html",
        relatedIds: [
            "baby-mountain-gorillas-10-fascinating-facts",
            "are-silverback-gorillas-harmful",
            "gorillas-and-chimpanzees-differences"
        ]
    },
    {
        id: "uganda-gorilla-permits-2027",
        title: "Uganda Gorilla Permits: Prices, Requirements and Everything Visitors Need to Know in 2027",
        category: "Travel Guides",
        excerpt: "Revised 2027–2028 UWA tariff rates for standard gorilla trekking and Bwindi habituation, sector planning across Bwindi and Mgahinga, booking steps, eligibility, and trekking rules.",
        date: "December 2026",
        readTime: "8 min read",
        author: "Bora Editorial Team",
        image: "tour image/field images/bwindi entrance.jpeg",
        url: "blog/uganda-gorilla-permits-2027.html",
        relatedIds: [
            "mountain-gorilla-families-bwindi",
            "are-silverback-gorillas-harmful",
            "gorillas-and-chimpanzees-differences"
        ]
    }
];

(function () {
    'use strict';

    const ARTICLES_PER_PAGE = 15;
    let currentPage = 1;

    /* ============================================================
       1. HUB PAGE (blog.html)
       ============================================================ */
    function initBlogHub() {
        const grid = document.getElementById('blogGrid');
        const pagination = document.getElementById('blogPagination');
        const standbyState = document.getElementById('blogStandbyState');

        if (!grid || !pagination) return;

        const articles = window.BORA_BLOG_ARTICLES || [];
        const urlParams = new URLSearchParams(window.location.search);
        const pageParam = parseInt(urlParams.get('page'), 10);
        const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

        if (!isNaN(pageParam) && pageParam > 0) {
            currentPage = totalPages > 0 ? Math.min(pageParam, totalPages) : 1;
        }

        renderArticles(articles, grid, standbyState);
        renderPagination(articles, pagination);
    }

    function renderArticles(articles, grid, standbyState) {
        grid.innerHTML = '';

        if (!articles || articles.length === 0) {
            if (standbyState) standbyState.style.display = 'block';
            grid.style.display = 'none';
            return;
        }

        if (standbyState) standbyState.style.display = 'none';
        grid.style.display = 'grid';

        const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
        const pageArticles = articles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);

        pageArticles.forEach(article => {
            const card = document.createElement('a');
            card.className = 'blog-card';
            card.href = article.url || '#';
            card.setAttribute('aria-label', article.title);

            card.innerHTML = `
                <div class="blog-card__image-wrap">
                    <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" class="blog-card__image" loading="lazy">
                </div>
                <div class="blog-card__body">
                    <h3 class="blog-card__title">${escapeHtml(article.title)}</h3>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    function renderPagination(articles, pagination) {
        pagination.innerHTML = '';
        const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

        if (totalPages <= 1) {
            pagination.hidden = true;
            return;
        }

        pagination.hidden = false;

        const prevBtn = document.createElement('button');
        prevBtn.className = 'blog-page-btn nav-step';
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i> Previous';
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
        pagination.appendChild(prevBtn);

        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = 'blog-page-btn' + (i === currentPage ? ' active' : '');
            pageBtn.textContent = i;
            if (i === currentPage) {
                pageBtn.setAttribute('aria-current', 'page');
            } else {
                pageBtn.addEventListener('click', () => goToPage(i));
            }
            pagination.appendChild(pageBtn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'blog-page-btn nav-step';
        nextBtn.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
        pagination.appendChild(nextBtn);
    }

    function goToPage(page) {
        currentPage = page;
        const articles = window.BORA_BLOG_ARTICLES || [];
        const grid = document.getElementById('blogGrid');
        const pagination = document.getElementById('blogPagination');
        const standbyState = document.getElementById('blogStandbyState');

        const url = new URL(window.location);
        url.searchParams.set('page', page);
        window.history.pushState({}, '', url);

        renderArticles(articles, grid, standbyState);
        renderPagination(articles, pagination);

        const surface = document.querySelector('.blog-editorial-surface');
        if (surface) {
            surface.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /* ============================================================
       2. INDIVIDUAL BLOG ARTICLE ENGINE (blog/*.html)
       ============================================================ */
    function initArticlePage() {
        if (!document.body.classList.contains('blog-article-page')) return;

        initReadingTime();
        initTableOfContents();
        initSocialSharing();
        initRelatedStories();
    }

    function initReadingTime() {
        const readTimeEl = document.getElementById('editorialReadTime');
        const prose = document.querySelector('.editorial-prose');
        if (!readTimeEl || !prose) return;

        if (readTimeEl.dataset.autoReadTime === 'true' || !readTimeEl.textContent.trim()) {
            const words = (prose.textContent || '').trim().split(/\s+/).filter(Boolean).length;
            const mins = Math.max(2, Math.round(words / 210));
            readTimeEl.textContent = `${mins} min read`;
        }
    }

    function initTableOfContents() {
        const prose = document.querySelector('.editorial-prose');
        const tocList = document.getElementById('blogArticleToc');
        const mobileTocList = document.getElementById('blogMobileTocList');
        const tocModule = document.querySelector('.sidebar-toc-module');
        const mobileTocWrap = document.querySelector('.editorial-mobile-toc');

        if (!prose) return;

        const headings = Array.from(prose.querySelectorAll('h2'));
        if (headings.length < 2) {
            if (tocModule) tocModule.style.display = 'none';
            if (mobileTocWrap) mobileTocWrap.style.display = 'none';
            return;
        }

        const usedIds = new Set();
        const tocLinks = [];

        headings.forEach((heading, index) => {
            if (!heading.id) {
                let slug = slugify(heading.textContent) || `section-${index + 1}`;
                let candidate = slug;
                let suffix = 2;
                while (usedIds.has(candidate) || document.getElementById(candidate)) {
                    candidate = `${slug}-${suffix++}`;
                }
                heading.id = candidate;
            }
            usedIds.add(heading.id);

            if (tocList) {
                const a = document.createElement('a');
                a.href = `#${heading.id}`;
                a.className = 'sidebar-toc-link';
                a.textContent = heading.textContent.trim();
                if (index === 0) a.classList.add('is-active');
                tocList.appendChild(a);
                tocLinks.push({ id: heading.id, el: heading, link: a });
            }

            if (mobileTocList) {
                const ma = document.createElement('a');
                ma.href = `#${heading.id}`;
                ma.textContent = heading.textContent.trim();
                ma.addEventListener('click', () => {
                    if (mobileTocWrap && mobileTocWrap.tagName === 'DETAILS') {
                        mobileTocWrap.open = false;
                    }
                });
                mobileTocList.appendChild(ma);
            }
        });

        // Scroll-spy for sticky desktop TOC
        if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
            const setActive = (id) => {
                tocLinks.forEach(item => {
                    item.link.classList.toggle('is-active', item.id === id);
                });
            };

            const observer = new IntersectionObserver((entries) => {
                const visible = entries
                    .filter(e => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0) {
                    setActive(visible[0].target.id);
                }
            }, {
                rootMargin: '-110px 0px -60% 0px',
                threshold: 0
            });

            tocLinks.forEach(item => observer.observe(item.el));
        }
    }

    function initSocialSharing() {
        const pageUrl = window.location.href;
        const titleEl = document.querySelector('.editorial-title');
        const shareTitle = titleEl ? titleEl.textContent.trim() : document.title;

        const whatsappLinks = document.querySelectorAll('[data-share="whatsapp"]');
        whatsappLinks.forEach(link => {
            const msg = `${shareTitle} — Bora East Africa Safaris ${pageUrl}`;
            link.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        });

        const facebookLinks = document.querySelectorAll('[data-share="facebook"]');
        facebookLinks.forEach(link => {
            link.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        });

        const copyButtons = document.querySelectorAll('[data-share="copy"]');
        copyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                copyTextToClipboard(pageUrl).then(() => {
                    const labelSpan = btn.querySelector('.share-copy-label');
                    const originalText = labelSpan ? labelSpan.textContent : '';
                    btn.classList.add('is-copied');
                    if (labelSpan) labelSpan.textContent = 'Link Copied!';
                    btn.setAttribute('aria-label', 'Article link copied');
                    setTimeout(() => {
                        btn.classList.remove('is-copied');
                        if (labelSpan) labelSpan.textContent = originalText || 'Copy Link';
                        btn.setAttribute('aria-label', 'Copy article link');
                    }, 2400);
                });
            });
        });
    }

    function initRelatedStories() {
        const relatedGrid = document.getElementById('blogRelatedGrid');
        if (!relatedGrid) return;

        const articles = window.BORA_BLOG_ARTICLES || [];
        if (articles.length === 0) return;

        const currentId = resolveCurrentArticleId(articles);
        const currentArticle = articles.find(a => a.id === currentId);

        let selected = [];
        if (currentArticle && Array.isArray(currentArticle.relatedIds)) {
            currentArticle.relatedIds.forEach(relId => {
                const match = articles.find(a => a.id === relId && a.id !== currentId);
                if (match && !selected.includes(match)) selected.push(match);
            });
        }

        // Fill up to 3 cards using same-category matches first, then remaining articles
        if (selected.length < 3) {
            const sameCategory = articles.filter(a =>
                a.id !== currentId &&
                !selected.includes(a) &&
                currentArticle &&
                a.category === currentArticle.category
            );
            sameCategory.forEach(a => {
                if (selected.length < 3) selected.push(a);
            });
        }

        if (selected.length < 3) {
            articles.forEach(a => {
                if (a.id !== currentId && !selected.includes(a) && selected.length < 3) {
                    selected.push(a);
                }
            });
        }

        const inBlogDir = /\/blog\//i.test(window.location.pathname);
        const prefix = inBlogDir ? '../' : '';

        relatedGrid.innerHTML = '';
        selected.slice(0, 3).forEach(article => {
            const imgPath = prefix + article.image;
            const hrefPath = prefix + article.url;

            const card = document.createElement('a');
            card.className = 'editorial-story-card';
            card.href = hrefPath;
            card.setAttribute('aria-label', article.title);

            card.innerHTML = `
                <div class="editorial-story-card__media">
                    <img src="${escapeHtml(imgPath)}" alt="${escapeHtml(article.title)}" loading="lazy" decoding="async">
                </div>
                <div class="editorial-story-card__body">
                    <span class="editorial-story-card__cat">${escapeHtml(article.category || 'Story')}</span>
                    <h3 class="editorial-story-card__title">${escapeHtml(article.title)}</h3>
                    <p class="editorial-story-card__excerpt">${escapeHtml(article.excerpt || '')}</p>
                    <div class="editorial-story-card__meta">
                        <span>${escapeHtml(article.readTime || '')}</span>
                        <span>&middot;</span>
                        <span>${escapeHtml(article.date || '')}</span>
                    </div>
                </div>
            `;

            relatedGrid.appendChild(card);
        });
    }

    function resolveCurrentArticleId(articles) {
        if (document.body.dataset.articleId) {
            return document.body.dataset.articleId;
        }
        const path = window.location.pathname.toLowerCase();
        const match = articles.find(a => {
            const filename = a.url.split('/').pop().toLowerCase();
            return path.endsWith('/' + filename) || path.endsWith(filename);
        });
        return match ? match.id : '';
    }

    function slugify(text) {
        return (text || '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    function copyTextToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        }
        return fallbackCopy(text);
    }

    function fallbackCopy(text) {
        return new Promise((resolve) => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy');
            } catch (e) {
                // Ignore copy errors in restricted contexts
            }
            document.body.removeChild(ta);
            resolve();
        });
    }

    function escapeHtml(string) {
        if (!string) return '';
        const div = document.createElement('div');
        div.textContent = string;
        return div.innerHTML;
    }

    // Auto-run on DOM ready
    function init() {
        initBlogHub();
        initArticlePage();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
