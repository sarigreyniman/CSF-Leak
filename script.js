/* ==========================================================================
   CSF Leak IL - קובץ הלוגיקה והסקריפטים המרכזי (script.js)
   כולל ניווט נקי, בורר שפות, שיתוף מהיר, נגישות, הדגמת עיגול מים ומוח,
   הדמיית אטימות וטנטון, אישור לפני חיוג חירום וניהול הסכמה לעוגיות
   ========================================================================== */

function getCorrectPath(filename) {
    const isInCenters = window.location.pathname.includes('/centers/') || window.location.href.includes('/centers/');
    return isInCenters ? '../' + filename : filename;
}

const SHARED_HEADER_FALLBACK = `<!-- הודעות טוסט מערכתיות -->
<div id="toastBox" class="toast-notification" role="status" aria-live="polite">
    <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
    <span id="toastText">הפעולה בוצעה בהצלחה</span>
</div>

<!-- ווידג'ט נגישות קבוע לכל האתר -->
<button type="button" id="accToggleBtn" class="acc-widget-btn" aria-label="פתיחת תפריט נגישות" aria-expanded="false" aria-controls="accWidgetPanel">
    <i class="fa-solid fa-universal-access" aria-hidden="true"></i>
</button>

<div id="accWidgetPanel" class="acc-widget-panel hidden" role="dialog" aria-label="תפריט התאמות נגישות">
    <div class="acc-panel-header">
        <div>
            <i class="fa-solid fa-universal-access" aria-hidden="true"></i>
            <span>כלי נגישות ותצוגה</span>
        </div>
        <button type="button" id="accCloseBtn" class="acc-panel-close" aria-label="סגירת תפריט נגישות">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
    </div>
    <div class="acc-panel-body">
        <button type="button" class="acc-option-btn" data-acc-action="calm">
            <span><i class="fa-solid fa-eye-slash" aria-hidden="true"></i> מצב קריאה עדין (לכאב ראש)</span>
            <span>פעיל/כבוי</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="font-lg">
            <span><i class="fa-solid fa-text-height" aria-hidden="true"></i> הגדלת טקסט בינונית</span>
            <span>א+</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="font-xl">
            <span><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i> הגדלת טקסט מקסימלית</span>
            <span>א++</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="contrast">
            <span><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i> ניגודיות גבוהה (כהה)</span>
            <span>ניגודיות</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="links">
            <span><i class="fa-solid fa-underline" aria-hidden="true"></i> הדגשת קישורים בקו תחתון</span>
            <span>קישורים</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="readable">
            <span><i class="fa-solid fa-font" aria-hidden="true"></i> גופן קריא וריווח שורות</span>
            <span>קריאות</span>
        </button>
        <button type="button" class="acc-option-btn" data-acc-action="animations">
            <span><i class="fa-solid fa-pause" aria-hidden="true"></i> עצירת אנימציות והבהובים</span>
            <span>תנועה</span>
        </button>
        <button type="button" class="acc-reset-btn" data-acc-action="reset">
            <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> איפוס הגדרות נגישות
        </button>
    </div>
</div>

<!-- בר עליון -->
<div class="top-bar">
    <div class="container top-bar-inner">
        <div class="top-bar-badge">
            <i class="fa-solid fa-shield-heart" aria-hidden="true"></i>
            <span>מרחב בטוח, נטול אינטרסים מסחריים, למתמודדים עם דליפת נוזל מוח-שדרה</span>
        </div>
        <div class="top-bar-actions">
            <button type="button" id="calmToggleBtn" class="btn-calm-mode">
                <i class="fa-solid fa-eye-slash" aria-hidden="true"></i>
                <span>מצב קריאה עדין (הפחתת ניגודיות לכאב ראש)</span>
            </button>
            <span class="top-divider" aria-hidden="true">|</span>
            <div class="lang-picker-wrap">
                <span class="lang-picker-icon" aria-hidden="true"><i class="fa-solid fa-globe"></i></span>
                <select id="siteLangSelect" class="lang-picker-select" aria-label="בחירת שפה (תרגום מכונה אוטומטי)">
                    <option value="he">עברית</option>
                    <option value="en">English</option>
                    <option value="ru">Русский</option>
                    <option value="ar">العربية</option>
                    <option value="fr">Français</option>
                    <option value="es">Español</option>
                </select>
            </div>
            <span class="top-divider" aria-hidden="true">|</span>
            <button type="button"
                    class="urgent-link"
                    data-dial-confirm="101"
                    data-dial-label='מוקד חירום מד"א'
                    style="background:#dc2626;color:#fff;border:none;padding:0.2rem 0.65rem;border-radius:4px;font-weight:700;font-family:inherit;font-size:inherit;cursor:pointer;white-space:nowrap;">
                מצב חירום: 101
            </button>
            <span class="top-divider" aria-hidden="true">|</span>
            <button type="button"
                    data-dial-confirm="1201"
                    data-dial-label='ער"ן - עזרה ראשונה נפשית'
                    style="background:transparent;color:inherit;border:none;padding:0;font-family:inherit;font-size:inherit;cursor:pointer;white-space:nowrap;"
                    title="ער&quot;ן - עזרה ראשונה נפשית">
                ער"ן: 1201
            </button>
            <span class="top-divider" aria-hidden="true">|</span>
            <a href="CONTACT_URL" data-page="contact" class="spa-link" style="white-space:nowrap;">קבוצת תמיכה</a>
        </div>
    </div>
</div>

<!-- הערת תרגום מכונה (מוסתרת בעברית ומוצגת רק בבחירת שפה אחרת) -->
<div id="translateNotice" class="translate-notice" style="display:none;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:0.8rem;text-align:center;padding:0.25rem;color:#475569;">
    שימו לב: שינוי שפה מבוצע באמצעות תרגום מכונה אוטומטי (Google Translate) ועלול להכיל אי-דיוקים רפואיים. במצב חירום חייגו 101.
</div>

<!-- Header & Navigation -->
<header class="site-header">
    <div class="container header-inner">
        <a href="INDEX_URL" data-page="index" class="spa-link brand-link">
            <div class="brand-logo-wrap">
                <img src="LOGO_URL" alt="CSF Leak IL - לוגו הקהילה" class="brand-logo">
            </div>
            <div class="brand-text">
                <span class="brand-title">CSF LEAK IL</span>
                <span class="brand-subtitle">קהילת מתמודדי דליפת CSF בישראל</span>
            </div>
        </a>

        <nav class="main-nav" aria-label="תפריט ניווט ראשי">
            <a href="INDEX_URL" data-page="index" class="nav-link spa-link">דף הבית</a>
            <a href="INFO_URL" data-page="info" class="nav-link spa-link">מידע רפואי</a>
            <a href="DOCTORS_URL" data-page="doctors" class="nav-link spa-link">רופאים ומרכזים</a>
            <a href="RESEARCH_URL" data-page="research" class="nav-link spa-link">חדשות ומחקרים</a>
            <a href="FAQ_URL" data-page="faq" class="nav-link spa-link">שאלות נפוצות</a>
            <a href="CAREGIVERS_URL" data-page="caregivers" class="nav-link spa-link">משפחה ומלווים</a>
            <a href="COMMUNITY_URL" class="nav-link" target="_blank" rel="noopener noreferrer">קהילה ופורום</a>
            <a href="CONTACT_URL" data-page="contact" class="nav-link spa-link">צור קשר</a>
        </nav>

        <div class="header-cta">
            <a href="CONTACT_URL" data-page="contact" class="spa-link btn-whatsapp-nav">
                <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
                <span>הצטרפות לקבוצה</span>
            </a>
        </div>

        <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-label="פתיחת תפריט ניווט בנייד" aria-expanded="false" aria-controls="mobileMenu">
            <i class="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
    </div>

    <div id="mobileMenu" class="mobile-nav hidden">
        <a href="INDEX_URL" data-page="index" class="spa-link">דף הבית</a>
        <a href="INFO_URL" data-page="info" class="spa-link">מידע רפואי</a>
        <a href="DOCTORS_URL" data-page="doctors" class="spa-link">רופאים ומרכזים רפואיים</a>
        <a href="RESEARCH_URL" data-page="research" class="spa-link">חדשות ומחקרים</a>
        <a href="FAQ_URL" data-page="faq" class="spa-link">שאלות נפוצות (FAQ)</a>
        <a href="CAREGIVERS_URL" data-page="caregivers" class="spa-link">משפחה ומלווים</a>
        <a href="COMMUNITY_URL" target="_blank" rel="noopener noreferrer">קהילה ופורום</a>
        <a href="CONTACT_URL" data-page="contact" class="spa-link">צור קשר</a>
        <button type="button"
                data-dial-confirm="101"
                data-dial-label='מוקד חירום מד"א'
                style="background:transparent;border:none;color:#dc2626;font-weight:700;font-family:inherit;font-size:inherit;text-align:right;padding:0.75rem 1rem;width:100%;cursor:pointer;">
            מצב חירום: 101
        </button>
        <button type="button"
                data-dial-confirm="1201"
                data-dial-label='ער"ן - עזרה ראשונה נפשית'
                style="background:transparent;border:none;color:inherit;font-family:inherit;font-size:inherit;text-align:right;padding:0.75rem 1rem;width:100%;cursor:pointer;">
            ער"ן (עזרה ראשונה נפשית): 1201
        </button>
        <div class="mobile-lang-wrap">
            <div class="lang-picker-wrap">
                <span class="lang-picker-icon" aria-hidden="true"><i class="fa-solid fa-globe"></i></span>
                <select id="siteLangSelectMobile" class="lang-picker-select" aria-label="בחירת שפה בנייד">
                    <option value="he">עברית</option>
                    <option value="en">English</option>
                    <option value="ru">Русский</option>
                    <option value="ar">العربية</option>
                    <option value="fr">Français</option>
                    <option value="es">Español</option>
                </select>
            </div>
        </div>
    </div>

    <div id="google_translate_element" class="goog-hidden-host"></div>
</header>`;

const SHARED_FOOTER_FALLBACK = `<!-- הבהרה משפטית ואזהרת אי-לקיחת אחריות רפואית קבועה -->
<section class="container legal-disclaimer-section">
    <div class="legal-disclaimer-box">
        <div class="legal-disclaimer-title">
            <i class="fa-solid fa-scale-balanced" aria-hidden="true"></i>
            <span>הבהרה משפטית ואזהרת אי-לקיחת אחריות רפואית</span>
        </div>
        <p class="legal-disclaimer-text">
            המידע המופיע בפורטל זה נועד להרחבת הידע הכללי, לתמיכה קהילתית ולהכוונה ראשונית בלבד, ואינו מהווה בשום אופן ייעוץ רפואי, אבחנה מקצועית, המלצה טיפולית או תחליף להתייעצות עם רופא נוירולוג או מומחה מוסמך. הצוות הפועל בקהילה הינו מתנדב, ואינו נושא באחריות משפטית או אחרת לכל נזק, ישיר או עקיף, העלול להיגרם כתוצאה מהסתמכות על המידע המוצג באתר. בכל מקרה של שינוי במצב הרפואי או הופעת תסמינים חריגים, חובה לפנות מיד לרופא מטפל או לחדר מיון.
        </p>
        <p class="legal-disclaimer-meta" style="margin-top:0.5rem;font-size:0.85rem;color:#64748b;">
            עודכן לאחרונה: דצמבר 2026
        </p>
    </div>
</section>

<!-- פוטר משותף לכל עמודי האתר -->
<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="stack-sm">
                <div class="brand-link">
                    <div class="brand-logo-wrap">
                        <img src="LOGO_URL" alt="לוגו CSF Leak IL" class="brand-logo">
                    </div>
                    <div class="brand-text">
                        <span class="brand-title">CSF Leak IL</span>
                        <span class="brand-subtitle">קהילת מתמודדי דליפת CSF בישראל</span>
                    </div>
                </div>
                <p class="footer-links-list">
                    מרחב התנדבותי ללא כוונת רווח, המחבר ומלווה מטופלים ובני משפחה המתמודדים עם דליפת נוזל מוח-שדרה ו-SIH בישראל.
                </p>
            </div>

            <div class="footer-links-list">
                <strong>מעבר בין עמודי הפורטל</strong>
                <a href="INDEX_URL" data-page="index" class="spa-link">דף הבית</a>
                <a href="INFO_URL" data-page="info" class="spa-link">מידע רפואי והכנה לפגישה</a>
                <a href="DOCTORS_URL" data-page="doctors" class="spa-link">רופאים ומרכזים</a>
                <a href="RESEARCH_URL" data-page="research" class="spa-link">חדשות ומחקרים</a>
                <a href="FAQ_URL" data-page="faq" class="spa-link">שאלות נפוצות (FAQ)</a>
                <a href="CAREGIVERS_URL" data-page="caregivers" class="spa-link">ארגז כלים למשפחה ומלווים</a>
                <a href="COMMUNITY_URL" target="_blank" rel="noopener noreferrer">קהילה ופורום</a>
                <a href="CONTACT_URL" data-page="contact" class="spa-link">צור קשר</a>
            </div>

            <div class="footer-links-list">
                <strong>ארגונים בינלאומיים מומלצים</strong>
                <p>אנו מפנים למקורות מידע של ארגונים בינלאומיים מובילים בתחום:</p>
                <a href="https://spinalcsfleak.org/" target="_blank" rel="noopener noreferrer">
                    <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Spinal CSF Leak Foundation (ארה"ב)
                </a>
                <a href="https://csfleak.uk/" target="_blank" rel="noopener noreferrer">
                    <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> CSF Leak Association (בריטניה)
                </a>
            </div>
        </div>

        <div class="footer-bottom">
            <div class="footer-mini-disclaimer">
                <strong>הבהרה רפואית חשובה:</strong> כל התכנים, הדיונים והמידע המופיעים בפורטל "CSF Leak IL" ובקבוצות הקהילה נכתבו על ידי מטופלים ומתנדבים למטרות תמיכה הדדית ושיתוף ידע בלבד. הם אינם מהווים ייעוץ רפואי, המלצה רפואית או תחליף לפגישה עם רופא נוירולוג או מומחה מוסמך.
            </div>
            <div style="margin:0.75rem 0;display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;font-size:0.85rem;">
                <a href="PRIVACY_URL" class="spa-link">מדיניות פרטיות</a>
                <a href="TERMS_URL" class="spa-link">תנאי שימוש</a>
                <a href="ACCESSIBILITY_URL" class="spa-link">הצהרת נגישות</a>
            </div>
            <div>
                © 2026 כל הזכויות שמורות • CSF Leak IL • קהילת מתמודדי דליפת CSF בישראל
            </div>
        </div>
    </div>
</footer>`;

const ALL_SITE_PAGES = [
    'index', 'info', 'doctors', 'research', 'faq',
    'caregivers', 'contact',
    'center-szmc', 'center-ichilov', 'center-rambam', 'center-sheba'
];

const runtimePagesCache = {};
let isInternalNavigation = false;

function getFilePathForPage(pageKey) {
    const inCenters = window.location.pathname.includes('/centers/') || window.location.href.includes('/centers/');
    if (pageKey && pageKey.startsWith('center-')) {
        return inCenters ? pageKey + '.html' : 'centers/' + pageKey + '.html';
    }
    return inCenters ? '../' + pageKey + '.html' : pageKey + '.html';
}

function processTemplate(template) {
    const inCenters = window.location.pathname.includes('/centers/') || window.location.href.includes('/centers/');
    const p = inCenters ? '../' : '';

    return template
        .replace(/LOGO_URL/g, p + 'images/logo.png')
        .replace(/INDEX_URL/g, p + 'index.html')
        .replace(/INFO_URL/g, p + 'info.html')
        .replace(/DOCTORS_URL/g, p + 'doctors.html')
        .replace(/RESEARCH_URL/g, p + 'research.html')
        .replace(/FAQ_URL/g, p + 'faq.html')
        .replace(/CAREGIVERS_URL/g, p + 'caregivers.html')
        .replace(/COMMUNITY_URL/g, p + 'community/Pages/index.html')
        .replace(/CONTACT_URL/g, p + 'contact.html')
        .replace(/PRIVACY_URL/g, p + 'privacy.html')
        .replace(/TERMS_URL/g, p + 'terms.html')
        .replace(/ACCESSIBILITY_URL/g, p + 'accessibility.html');
}

document.addEventListener('DOMContentLoaded', async () => {
    document.body.classList.add('portal-page');
    initGlobalEventDelegation();

    await loadSharedLayout();
    restoreAccessibilityState();
    loadGoogleTranslate();
    initQuickShareWidget();
    setSensoryMode(tinnitusSim.mode);
    updateTinnitusAudioUi();

    const currentPage = detectCurrentPageKey();
    const mainContainer = document.getElementById('page-content');

    if (mainContainer) {
        runtimePagesCache[currentPage] = {
            title: document.title,
            html: mainContainer.innerHTML
        };
    }

    highlightActiveNav(currentPage);
    preloadAllPagesInBackground(currentPage);
    initCookieNotice();
    initMedicalFolder();
});

async function loadSharedLayout() {
    const headerSlot = document.getElementById('site-header-placeholder');
    const footerSlot = document.getElementById('site-footer-placeholder');

    const processedHeader = processTemplate(SHARED_HEADER_FALLBACK);
    const processedFooter = processTemplate(SHARED_FOOTER_FALLBACK);

    if (headerSlot && !headerSlot.innerHTML.trim()) {
        headerSlot.innerHTML = processedHeader;
    }

    if (footerSlot && !footerSlot.innerHTML.trim()) {
        footerSlot.innerHTML = processedFooter;
    }
}

function detectCurrentPageKey() {
    const bodyPage = document.body.getAttribute('data-current-page');
    if (bodyPage) return bodyPage;

    const pathFile = window.location.pathname.split('/').pop().replace('.html', '');
    if (pathFile) return pathFile;

    return 'index';
}

async function fetchAndCachePage(pageKey) {
    if (runtimePagesCache[pageKey]) return runtimePagesCache[pageKey];

    const targetFile = getFilePathForPage(pageKey);
    const response = await fetch(targetFile);
    if (!response.ok) throw new Error('Page fetch failed');

    const rawText = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawText, 'text/html');
    const extractedMain = doc.getElementById('page-content');

    if (!extractedMain) throw new Error('No #page-content found');

    const pageData = {
        title: doc.title || document.title,
        html: extractedMain.innerHTML
    };

    runtimePagesCache[pageKey] = pageData;
    return pageData;
}

function preloadAllPagesInBackground(currentPage) {
    if (window.location.protocol === 'file:') return;

    setTimeout(() => {
        ALL_SITE_PAGES.forEach(pageKey => {
            if (pageKey !== currentPage && !runtimePagesCache[pageKey]) {
                fetchAndCachePage(pageKey).catch(() => { });
            }
        });
    }, 400);
}

async function navigateToPage(pageKey, pushToHistory = true) {
    stopTinnitusAudio(true);

    const mainContainer = document.getElementById('page-content');
    const targetFile = getFilePathForPage(pageKey);

    if (!mainContainer || window.location.protocol === 'file:') {
        window.location.href = targetFile;
        return;
    }

    try {
        const pageData = runtimePagesCache[pageKey] || await fetchAndCachePage(pageKey);

        mainContainer.innerHTML = pageData.html;
        document.title = pageData.title;
        document.body.setAttribute('data-current-page', pageKey);

        if (pushToHistory) {
            isInternalNavigation = true;
            window.history.pushState({ pageKey }, pageData.title, targetFile);
            setTimeout(() => { isInternalNavigation = false; }, 50);
        }

        highlightActiveNav(pageKey);
        closeMobileNav();
        renderTranslateWidgets();
        initQuickShareWidget();
        setSensoryMode(tinnitusSim.mode);
        updateTinnitusAudioUi();
        window.scrollTo({ top: 0, behavior: 'instant' });

        // תיקון מיקוד מקלדת (Accessibility Focus) במעבר בין דפים
        const mainHeading = document.querySelector('#page-content h1');
        if (mainHeading) {
            mainHeading.setAttribute('tabindex', '-1');
            mainHeading.focus();
        }

    } catch (err) {
        window.location.href = targetFile;
    }
}

window.addEventListener('popstate', (event) => {
    if (isInternalNavigation) return;

    const pageKey = (event.state && event.state.pageKey)
        ? event.state.pageKey
        : detectCurrentPageKey();

    if (pageKey) {
        navigateToPage(pageKey, false);
    }
});

function highlightActiveNav(pageKey) {
    const activeTopKey = (pageKey && pageKey.startsWith('center-')) ? 'doctors' : pageKey;
    document.querySelectorAll('.site-header .nav-link').forEach(link => {
        const linkPage = link.getAttribute('data-page');
        const isActive = linkPage === activeTopKey;
        link.classList.toggle('active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

function initGlobalEventDelegation() {
    document.addEventListener('click', (e) => {
        // אישור לפני חיוג למוקדי חירום (101 / 1201)
        const dialBtn = e.target.closest('[data-dial-confirm]');
        if (dialBtn) {
            e.preventDefault();
            e.stopPropagation();
            const phone = dialBtn.getAttribute('data-dial-confirm');
            const label = dialBtn.getAttribute('data-dial-label') || phone;
            if (confirm(`האם ברצונך לחייג כעת ל-${label} (${phone})?`)) {
                window.location.href = `tel:${phone}`;
            }
            return;
        }

        const link = e.target.closest('a');
        if (link) {
            const href = link.getAttribute('href') || '';
            const isExternal =
                href.startsWith('http') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:') ||
                href.startsWith('#') ||
                href.includes('community/') ||
                href.includes('symptom-diary') ||
                href.includes('medical-folder') ||
                link.target === '_blank' ||
                link.hasAttribute('download');

            if (!isExternal) {
                let targetPage = link.getAttribute('data-page');
                if (!targetPage && href.endsWith('.html')) {
                    targetPage = href.split('/').pop().replace('.html', '');
                }

                if (targetPage) {
                    e.preventDefault();
                    const currentPage = document.body.getAttribute('data-current-page');
                    if (targetPage !== currentPage) {
                        navigateToPage(targetPage, true);
                    } else {
                        closeMobileNav();
                    }
                    return;
                }
            }
        }

        if (e.target.closest('#mobileMenuBtn')) {
            toggleMobileNav();
            return;
        }

        if (e.target.closest('#calmToggleBtn')) {
            toggleAccessibilityFeature('calm');
            return;
        }

        if (e.target.closest('#accToggleBtn')) {
            toggleAccPanel();
            return;
        }
        if (e.target.closest('#accCloseBtn')) {
            closeAccPanel();
            return;
        }

        const accBtn = e.target.closest('[data-acc-action]');
        if (accBtn) {
            const action = accBtn.getAttribute('data-acc-action');
            if (action === 'reset') {
                resetAllAccessibility();
            } else {
                toggleAccessibilityFeature(action);
            }
            return;
        }

        const medTabBtn = e.target.closest('[data-med-tab]');
        if (medTabBtn) {
            stopTinnitusAudio(true);
            const tabKey = medTabBtn.getAttribute('data-med-tab');
            switchMedicalTab(tabKey, medTabBtn);
            return;
        }

        const centerTabBtn = e.target.closest('[data-center-tab]');
        if (centerTabBtn) {
            const centerKey = centerTabBtn.getAttribute('data-center-tab');
            switchMedicalCenter(centerKey, centerTabBtn);
            return;
        }

        const accTrigger = e.target.closest('[data-acc-target]');
        if (accTrigger) {
            const targetId = accTrigger.getAttribute('data-acc-target');
            toggleAccordion(targetId, accTrigger);
            return;
        }

        /* הדגמת עיגול מים ומוח (שכיבה לעומת עמידה) */
        const simBtn = e.target.closest('[data-sim-posture]');
        if (simBtn) {
            const posture = simBtn.getAttribute('data-sim-posture');
            const visualBox = document.getElementById('simVisualBox');
            const statusBadge = document.getElementById('simStatusBadge');
            const stateTag = document.getElementById('simStateTag');
            const stateTitle = document.getElementById('simStateTitle');
            const stateDesc = document.getElementById('simStateDesc');
            const stateTip = document.getElementById('simStateTip');

            document.querySelectorAll('[data-sim-posture]').forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            simBtn.classList.add('active');
            simBtn.setAttribute('aria-pressed', 'true');

            if (visualBox) visualBox.setAttribute('data-state', posture);

            if (posture === 'standing') {
                if (statusBadge) statusBadge.textContent = 'מצב עמידה/ישיבה: דליפת CSF, ירידת מפלס ושקיעת המוח';
                if (stateTag) {
                    stateTag.textContent = 'בעמידה או ישיבה';
                    stateTag.className = 'badge-pill badge-amber';
                }
                if (stateTitle) stateTitle.textContent = 'מפלס הנוזל יורד והמוח צונח כלפי מטה';
                if (stateDesc) {
                    stateDesc.textContent = 'כאשר עומדים או יושבים ויש דליפת CSF, מפלס הנוזל התומך יורד והמוח מאבד חלק מהציפה שלו, מה שיוצר משיכה ומתיחה על קרומי המוח ועצבי הגולגולת.';
                }
                if (stateTip) {
                    stateTip.className = 'callout-box callout-amber';
                    stateTip.innerHTML = '<strong>מה מרגישים בפועל:</strong> כאב ראש תנוחתי, לחץ או צפצוף באוזניים, בחילה, כאב בצוואר ובשכמות וערפול מוחי.';
                }
            } else {
                if (statusBadge) statusBadge.textContent = 'מצב שכיבה: העיגול מלא בנוזל והמוח צף';
                if (stateTag) {
                    stateTag.textContent = 'בשכיבה מאוזנת';
                    stateTag.className = 'badge-pill badge-emerald';
                }
                if (stateTitle) stateTitle.textContent = 'מפלס הנוזל מלא והמוח צף בתמיכה מלאה';
                if (stateDesc) {
                    stateDesc.textContent = 'כאשר שוכבים במאוזן, המכל עוטף את המוח באופן מלא ומאוזן. המוח צף בתוך הנוזל והמתיחה על קרומי המוח והעצבים פוחתת.';
                }
                if (stateTip) {
                    stateTip.className = 'callout-box callout-emerald';
                    stateTip.innerHTML = '<strong>מה מרגישים בפועל:</strong> הקלה הדרגתית בכאב הראש ושיפור בבהירות המחשבה ובנוחות.';
                }
            }
            return;
        }

        /* הדמיית חוויה חושית: אטימות וטנטון */
        const sensoryBtn = e.target.closest('[data-sensory-mode]');
        if (sensoryBtn) {
            setSensoryMode(sensoryBtn.getAttribute('data-sensory-mode'));
            return;
        }

        if (e.target.closest('#toggleTinnitusAudioBtn')) {
            if (tinnitusSim.isPlaying) {
                stopTinnitusAudio();
            } else {
                startTinnitusAudio();
            }
            return;
        }

        const sharePresetBtn = e.target.closest('[data-share-preset]');
        if (sharePresetBtn) {
            const presetKey = sharePresetBtn.getAttribute('data-share-preset');
            const textarea = document.getElementById('quickShareText');
            const waBtn = document.getElementById('whatsappQuickShareBtn');

            document.querySelectorAll('[data-share-preset]').forEach(b => b.classList.remove('active'));
            sharePresetBtn.classList.add('active');

            if (textarea && SHARE_PRESETS[presetKey]) {
                textarea.value = SHARE_PRESETS[presetKey];
                if (waBtn) {
                    waBtn.href = 'https://wa.me/?text=' + encodeURIComponent(textarea.value);
                }
            }
            return;
        }

        if (e.target.closest('#copyQuickShareBtn')) {
            const textarea = document.getElementById('quickShareText');
            if (textarea) {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(textarea.value).then(() => {
                        showToast('הטקסט הועתק! אפשר להדביק ולשלוח בכל אפליקציה');
                    }).catch(() => {
                        textarea.select();
                        document.execCommand('copy');
                        showToast('הטקסט הועתק! אפשר להדביק ולשלוח בכל אפליקציה');
                    });
                } else {
                    textarea.select();
                    document.execCommand('copy');
                    showToast('הטקסט הועתק! אפשר להדביק ולשלוח בכל אפליקציה');
                }
            }
            return;
        }

        if (e.target.closest('#downloadPdfBtn')) {
            downloadDoctorBrief();
            return;
        }
    });

    document.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'tinnitusVolumeRange') {
            tinnitusSim.volumePct = Number(e.target.value) || 20;
            const valEl = document.getElementById('tinnitusVolumeValue');
            if (valEl) {
                valEl.textContent = tinnitusSim.volumePct <= 25
                    ? `נמוכה מאוד (${tinnitusSim.volumePct}%)`
                    : `בינונית-נמוכה (${tinnitusSim.volumePct}%)`;
            }
            if (tinnitusSim.isPlaying && tinnitusSim.gainNode && tinnitusSim.ctx) {
                tinnitusSim.gainNode.gain.setTargetAtTime(
                    Math.max(0.0002, getTinnitusGainValue()),
                    tinnitusSim.ctx.currentTime,
                    0.08
                );
            }
        }
    });
}

function toggleMobileNav() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    if (!menu) return;
    const willOpen = menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
}

function closeMobileNav() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

function switchMedicalTab(tabKey, activeBtn) {
    document.querySelectorAll('#medicalTabContainer .tab-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-selected', 'true');
    }

    ['mechanism', 'symptoms', 'imaging', 'treatment', 'preparation'].forEach(key => {
        const panel = document.getElementById('med-tab-' + key);
        if (panel) {
            if (key === tabKey) {
                panel.classList.remove('hidden');
            } else {
                panel.classList.add('hidden');
            }
        }
    });
}

function switchMedicalCenter(centerKey, activeBtn) {
    document.querySelectorAll('.center-nav-card').forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-selected', 'true');
    }

    ['szmc', 'ichilov', 'rambam', 'sheba'].forEach(key => {
        const panel = document.getElementById('center-panel-' + key);
        if (panel) {
            if (key === centerKey) {
                panel.classList.remove('hidden');
            } else {
                panel.classList.add('hidden');
            }
        }
    });
}

function toggleAccordion(id, triggerBtn) {
    const content = document.getElementById('content-' + id);
    const icon = document.getElementById('icon-' + id);
    if (!content) return;

    const isHidden = content.classList.contains('hidden');
    if (isHidden) {
        content.classList.remove('hidden');
        if (icon) icon.classList.add('rotate-180');
        if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'true');
    } else {
        if (id === 'sym-tinnitus') {
            stopTinnitusAudio();
        }
        content.classList.add('hidden');
        if (icon) icon.classList.remove('rotate-180');
        if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
    }
}

/* ==========================================================================
   הדמיית חוויה חושית: אטימות באוזניים וטנטון (Web Audio API)
   ========================================================================== */
const tinnitusSim = {
    ctx: null,
    osc: null,
    gainNode: null,
    isPlaying: false,
    mode: 'normal',
    volumePct: 20
};

function getTinnitusGainValue() {
    const baseMax = tinnitusSim.mode === 'muffled-tinnitus' ? 0.045 : 0.025;
    return (tinnitusSim.volumePct / 100) * baseMax;
}

function startTinnitusAudio() {
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            showToast('הדפדפן אינו תומך בהפקת שמע להדמיה זו');
            return;
        }

        if (!tinnitusSim.ctx) {
            tinnitusSim.ctx = new AudioContextClass();
        }
        if (tinnitusSim.ctx.state === 'suspended') {
            tinnitusSim.ctx.resume();
        }

        stopTinnitusAudio(true);

        const osc = tinnitusSim.ctx.createOscillator();
        const gainNode = tinnitusSim.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(3100, tinnitusSim.ctx.currentTime);

        gainNode.gain.setValueAtTime(0.0001, tinnitusSim.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            Math.max(0.0002, getTinnitusGainValue()),
            tinnitusSim.ctx.currentTime + 0.15
        );

        osc.connect(gainNode);
        gainNode.connect(tinnitusSim.ctx.destination);
        osc.start();

        tinnitusSim.osc = osc;
        tinnitusSim.gainNode = gainNode;
        tinnitusSim.isPlaying = true;
        updateTinnitusAudioUi();
    } catch (err) {
        showToast('לא ניתן להפעיל שמע כרגע');
    }
}

function stopTinnitusAudio(silent = false) {
    if (tinnitusSim.osc) {
        try {
            tinnitusSim.osc.stop();
            tinnitusSim.osc.disconnect();
        } catch (e) { }
        tinnitusSim.osc = null;
    }
    if (tinnitusSim.gainNode) {
        try {
            tinnitusSim.gainNode.disconnect();
        } catch (e) { }
        tinnitusSim.gainNode = null;
    }
    tinnitusSim.isPlaying = false;
    if (!silent) updateTinnitusAudioUi();
}

function updateTinnitusAudioUi() {
    const btn = document.getElementById('toggleTinnitusAudioBtn');
    const label = document.getElementById('tinnitusAudioLabel');
    if (!btn || !label) return;

    btn.classList.toggle('playing', tinnitusSim.isPlaying);
    btn.setAttribute('aria-pressed', tinnitusSim.isPlaying ? 'true' : 'false');
    btn.innerHTML = tinnitusSim.isPlaying
        ? '<i class="fa-solid fa-stop" aria-hidden="true"></i> <span id="tinnitusAudioLabel">עצור צליל טנטון</span>'
        : '<i class="fa-solid fa-play" aria-hidden="true"></i> <span id="tinnitusAudioLabel">השמע צליל טנטון עדין</span>';
}

function setSensoryMode(mode) {
    tinnitusSim.mode = mode;

    const box = document.getElementById('sensoryVisualBox');
    const badge = document.getElementById('tinnitusWaveBadge');
    const pill = document.getElementById('sensoryStatePill');
    const title = document.getElementById('sensoryStateTitle');
    const desc = document.getElementById('sensoryStateDesc');
    const note = document.getElementById('sensoryStateNote');

    document.querySelectorAll('[data-sensory-mode]').forEach(btn => {
        const isActive = btn.getAttribute('data-sensory-mode') === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (box) box.setAttribute('data-sensory', mode);

    if (mode === 'muffled-tinnitus') {
        if (badge) badge.textContent = 'אטימות ("כמו במטוס") + צפצוף טנטון';
        if (pill) {
            pill.textContent = 'אטימות וטנטון';
            pill.className = 'badge-pill badge-amber';
        }
        if (title) title.textContent = 'תחושת אוזניים אטומות לצד צליל טנטון פנימי';
        if (desc) {
            desc.textContent = 'במצב של ירידת לחץ וציפה, חלק מהמתמודדים חווים תחושה של "פקק" או אטימות באוזניים (דומה לשינוי גובה בטיסה) יחד עם טנטון שמתחרה בקולות הסביבה ומכביד על הריכוז.';
        }
        if (note) {
            note.className = 'callout-box callout-amber';
            note.innerHTML = '<strong>מה עוזר בפועל:</strong> סביבה שקטה יותר, דיבור ברור ובקצב נוח, והבנה שזו תופעה פיזיולוגית ולא חוסר קשב.';
        }
    } else {
        if (badge) badge.textContent = 'מצב רגיל: ללא אטימות או זמזום';
        if (pill) {
            pill.textContent = 'שמיעה מאוזנת';
            pill.className = 'badge-pill badge-sky';
        }
        if (title) title.textContent = 'כך נשמעת ומרגישה סביבה רגילה';
        if (desc) {
            desc.textContent = 'במצב זה הצלילים ברורים והאוזניים אינן מרגישות לחץ או "פקק". בדליפת CSF או פיסטולה ורידית, ירידת הלחץ והשינוי בציפה עשויים לגרום לתחושת מלאות/אטימות באוזניים ולטנטון (צפצוף או זמזום פנימי) שמקשים להקשיב ולשוחח.';
        }
        if (note) {
            note.className = 'callout-box callout-sky';
            note.innerHTML = '<strong>למה חשוב להראות זאת לבני משפחה?</strong> כשאדם עייף או מתוח משילוב של כאב, אטימות וצפצוף באוזניים, שיחה רגילה ברקע רועש דורשת ממנו הרבה יותר מאמץ.';
        }
    }

    if (tinnitusSim.isPlaying && tinnitusSim.gainNode && tinnitusSim.ctx) {
        tinnitusSim.gainNode.gain.setTargetAtTime(
            Math.max(0.0002, getTinnitusGainValue()),
            tinnitusSim.ctx.currentTime,
            0.08
        );
    }
}

function downloadDoctorBrief() {
    showToast("מוריד את מדריך ההנחיות לרופא (PDF)...");
    const link = document.createElement('a');
    link.href = 'מדריך CSF.pdf';
    link.download = 'מדריך CSF.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function showToast(msg) {
    const toast = document.getElementById('toastBox');
    const toastText = document.getElementById('toastText');
    if (toast && toastText) {
        toastText.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4200);
    }
}

/* ==========================================================================
   שיתוף מהיר עם הסביבה (Quick Share Templates)
   ========================================================================== */
const SHARE_PRESETS = {
    family: `היי ❤️ רציתי לשתף במשהו שיעזור להבין מה עובר עליי בתקופה האחרונה.
אני מתמודד/ת עם דליפת נוזל מוחי־שדרתי (CSF) ותת־לחץ תוך־גולגולתי. זו בעיה מכנית-פיזיולוגית: כשאני עומד/ת או יושב/ת, הנוזל שמגן על המוח יורד כלפי מטה ונוצר מתח שגורם לכאב ראש תנוחתי חזק, סחרחורת, ערפול מוחי ועייפות.
כשאני שוכב/ת במאוזן, הנוזל מתאזן והתסמינים נרגעים — לכן שכיבה שטוחה היא צורך רפואי ולא פינוק.
אפשר לקרוא הסבר קצר וברור לבני משפחה ומלווים כאן:
https://csfleak.org.il/caregivers.html`,

    work: `שלום,
רציתי לעדכן שאני מתמודד/ת כעת עם מצב רפואי נוירולוגי הנקרא דליפת נוזל מוחי־שדרתי (CSF) ותת־לחץ תוך־גולגולתי.
המאפיין המרכזי של המצב הוא כאב ראש תנוחתי ותסמינים נוירולוגיים שמחמירים בישיבה או בעמידה, ומוקלים משמעותית בשכיבה מאוזנת.
מסיבה זו נדרשת ממני מנוחה בשכיבה והתאמת אופן העבודה/הלימודים בתקופה הקרובה בהתאם להנחיות הרופא המטפל.
למידע תמציתי על המצב הרפואי:
https://csfleak.org.il/info.html`,

    friends: `היי! רק רציתי לעדכן למה קצת קשה לי לשבת או להיפגש כרגיל בתקופה האחרונה 🙏
יש לי מצב שנקרא דליפת CSF (ירידה בלחץ הנוזל סביב המוח ועמוד השדרה). בעמידה או בישיבה זה גורם לכאב ראש חזק וערפול, ובשכיבה זה נרגע.
לכן אני צריך/ה הרבה שכיבה שטוחה ומנוחה כרגע, ומעריך/ה מאוד את ההבנה והסבלנות ❤️
אם מסקרן לקרוא בקצרה מה זה:
https://csfleak.org.il/faq.html`
};

function initQuickShareWidget() {
    const textarea = document.getElementById('quickShareText');
    const waBtn = document.getElementById('whatsappQuickShareBtn');
    if (!textarea || !waBtn) return;

    if (!textarea.value.trim()) {
        textarea.value = SHARE_PRESETS.family;
    }

    const syncWhatsappHref = () => {
        waBtn.href = 'https://wa.me/?text=' + encodeURIComponent(textarea.value);
    };

    syncWhatsappHref();

    if (!textarea.dataset.bound) {
        textarea.dataset.bound = 'true';
        textarea.addEventListener('input', syncWhatsappHref);
    }
}

const accState = {
    calm: false,
    'font-lg': false,
    'font-xl': false,
    contrast: false,
    links: false,
    readable: false,
    animations: false
};

function toggleAccPanel() {
    const panel = document.getElementById('accWidgetPanel');
    const btn = document.getElementById('accToggleBtn');
    if (!panel) return;
    const isHidden = panel.classList.contains('hidden');
    if (isHidden) {
        panel.classList.remove('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
        panel.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    }
}

function closeAccPanel() {
    const panel = document.getElementById('accWidgetPanel');
    const btn = document.getElementById('accToggleBtn');
    if (panel) panel.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleAccessibilityFeature(key) {
    if (key === 'font-lg' && !accState['font-lg']) {
        accState['font-xl'] = false;
    }
    if (key === 'font-xl' && !accState['font-xl']) {
        accState['font-lg'] = false;
    }
    if (key === 'contrast' && !accState['contrast']) {
        accState.calm = false;
    }
    if (key === 'calm' && !accState.calm) {
        accState.contrast = false;
    }

    accState[key] = !accState[key];
    applyAccessibilityClasses();
    saveAccessibilityState();

    if (key === 'calm') {
        showToast(accState.calm ? "מצב קריאה עדין הופעל" : "חזרת למצב תצוגה רגיל");
    }
}

function resetAllAccessibility() {
    Object.keys(accState).forEach(k => accState[k] = false);
    applyAccessibilityClasses();
    saveAccessibilityState();
    showToast("הגדרות הנגישות אופסו בהצלחה");
}

function applyAccessibilityClasses() {
    document.body.classList.toggle('calm-mode', accState.calm);
    document.documentElement.classList.toggle('acc-font-lg', accState['font-lg']);
    document.documentElement.classList.toggle('acc-font-xl', accState['font-xl']);
    document.body.classList.toggle('acc-high-contrast', accState.contrast);
    document.body.classList.toggle('acc-underline-links', accState.links);
    document.body.classList.toggle('acc-readable-font', accState.readable);
    document.body.classList.toggle('acc-stop-animations', accState.animations);

    document.querySelectorAll('[data-acc-action]').forEach(btn => {
        const act = btn.getAttribute('data-acc-action');
        if (accState[act]) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const calmBtn = document.getElementById('calmToggleBtn');
    if (calmBtn) {
        calmBtn.innerHTML = accState.calm
            ? '<i class="fa-solid fa-eye" aria-hidden="true"></i> <span>ביטול מצב קריאה עדין</span>'
            : '<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> <span>מצב קריאה עדין (הפחתת ניגודיות לכאב ראש)</span>';
    }
}

function saveAccessibilityState() {
    try {
        localStorage.setItem('csf_leak_acc_state', JSON.stringify(accState));
    } catch (e) { }
}

function restoreAccessibilityState() {
    try {
        const saved = localStorage.getItem('csf_leak_acc_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.keys(accState).forEach(k => {
                if (typeof parsed[k] === 'boolean') accState[k] = parsed[k];
            });
            applyAccessibilityClasses();
        }
    } catch (e) { }
}

/* ==========================================================================
   תרגום שפות נקי מאחורי הקלעים (Google Translate Hidden Engine)
   ========================================================================== */
function clearGoogleTranslateCookies() {
    const host = window.location.hostname;
    const hostParts = host.split('.');
    const domains = ['', host, '.' + host];
    if (hostParts.length >= 2) {
        domains.push('.' + hostParts.slice(-2).join('.'));
    }

    domains.forEach(domain => {
        const domainAttr = domain ? `; domain=${domain}` : '';
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domainAttr}; SameSite=Lax`;
    });
}

function setGoogleTranslateLanguage(langCode) {
    const translateNotice = document.getElementById('translateNotice');
    if (translateNotice) {
        translateNotice.style.display = langCode !== 'he' ? 'block' : 'none';
    }

    if (langCode === 'he') {
        clearGoogleTranslateCookies();
        window.location.reload();
        return;
    }

    const cookieValue = `/he/${langCode}`;
    document.cookie = `googtrans=${cookieValue}; path=/; SameSite=Lax`;
    const hostParts = window.location.hostname.split('.');
    if (hostParts.length >= 2) {
        const rootDomain = '.' + hostParts.slice(-2).join('.');
        document.cookie = `googtrans=${cookieValue}; domain=${rootDomain}; path=/; SameSite=Lax`;
    }

    const combo = document.querySelector('#google_translate_element select.goog-te-combo');
    if (combo) {
        combo.value = langCode;
        combo.dispatchEvent(new Event('change'));
    } else {
        window.location.reload();
    }

    ['siteLangSelect', 'siteLangSelectMobile'].forEach(id => {
        const sel = document.getElementById(id);
        if (sel && sel.value !== langCode) sel.value = langCode;
    });
}

function renderTranslateWidgets() {
    if (window.google && google.translate && google.translate.TranslateElement) {
        const host = document.getElementById('google_translate_element');
        if (host && !host.querySelector('.goog-te-gadget')) {
            new google.translate.TranslateElement({
                pageLanguage: 'he',
                includedLanguages: 'he,en,ru,ar,fr,es',
                autoDisplay: false
            }, 'google_translate_element');
        }
    }

    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
    const currentLang = (match && match[1]) ? match[1] : 'he';

    const translateNotice = document.getElementById('translateNotice');
    if (translateNotice) {
        translateNotice.style.display = currentLang !== 'he' ? 'block' : 'none';
    }

    ['siteLangSelect', 'siteLangSelectMobile'].forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        sel.value = currentLang;
        if (!sel.dataset.bound) {
            sel.dataset.bound = 'true';
            sel.addEventListener('change', (e) => {
                setGoogleTranslateLanguage(e.target.value);
            });
        }
    });
}

window.googleTranslateElementInit = renderTranslateWidgets;

function loadGoogleTranslate() {
    renderTranslateWidgets();
    if (window.location.protocol === 'file:') return;
    if (document.getElementById('google-translate-script')) return;

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
}

/* ==========================================================================
   הודעת קוקיז וניהול הסכמה (חסימת GTM עד להסכמה)
   ========================================================================== */
const CONSENT_KEY = 'csf_leak_cookie_consent';
const GTM_ID = 'GTM-KMTWL345';

function loadGTM() {
    if (window.gtmLoaded || window.location.protocol === 'file:') return;
    window.gtmLoaded = true;
    (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        const f = d.getElementsByTagName(s)[0];
        const j = d.createElement(s);
        const dl = l !== 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', GTM_ID);
}

function initCookieNotice() {
    let saved = null;
    try {
        saved = localStorage.getItem(CONSENT_KEY);
    } catch (e) { }

    if (saved === 'accepted') {
        loadGTM();
        return;
    }
    if (saved === 'rejected') return;

    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'הגדרות פרטיות ועוגיות');
    banner.innerHTML = `
        <span>
            אתר זה משתמש בקובצי Cookie ובכלי מדידה סטטיסטיים (Google Analytics) לשיפור חוויית הגלישה. תוכלו לבחור האם לאשר או לדחות זאת.
        </span>
        <div style="display:flex;gap:0.75rem;">
            <button type="button" id="acceptCookiesBtn" class="cookie-banner-btn">אישור</button>
            <button type="button" id="rejectCookiesBtn" class="cookie-banner-btn" style="background:#334155;color:#fff;border:1px solid #64748b;">דחייה</button>
        </div>
    `;

    document.body.appendChild(banner);

    const maxAge = 60 * 60 * 24 * 180;

    document.getElementById('acceptCookiesBtn').addEventListener('click', () => {
        document.cookie = `${CONSENT_KEY}=accepted; max-age=${maxAge}; path=/; SameSite=Lax`;
        try {
            localStorage.setItem(CONSENT_KEY, 'accepted');
        } catch (e) { }
        banner.classList.add('hidden');
        loadGTM();
    });

    document.getElementById('rejectCookiesBtn').addEventListener('click', () => {
        document.cookie = `${CONSENT_KEY}=rejected; max-age=${maxAge}; path=/; SameSite=Lax`;
        try {
            localStorage.setItem(CONSENT_KEY, 'rejected');
        } catch (e) { }
        banner.classList.add('hidden');
    });
}

/* ==========================================================================
   תיק אישי לארגון בדיקות, הדמיות וסיכומים (IndexedDB)
   ========================================================================== */
function initMedicalFolder() {
    const form = document.getElementById('folderForm');
    if (!form) return; // רץ רק בעמוד medical-folder.html

    const DB_NAME = 'csf_leak_medical_folder_db';
    const DB_VERSION = 1;
    const STORE_RECORDS = 'records';
    const STORE_FILES = 'files';

    let db = null;
    let records = [];
    let currentFilter = 'all';
    let pendingFiles = [];
    let editingExistingFiles = [];

    const recordIdEl = document.getElementById('recordId');
    const recTypeEl = document.getElementById('recType');
    const recDateEl = document.getElementById('recDate');
    const recFacilityEl = document.getElementById('recFacility');
    const recStatusEl = document.getElementById('recStatus');
    const recHasDiscEl = document.getElementById('recHasDisc');
    const recDiscLocationEl = document.getElementById('recDiscLocation');
    const recFilesEl = document.getElementById('recFiles');
    const recNotesEl = document.getElementById('recNotes');
    const formHeadingEl = document.getElementById('formHeading');
    const submitBtnTextEl = document.getElementById('submitBtnText');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const recordsContainer = document.getElementById('recordsContainer');
    const printImagesAppendix = document.getElementById('printImagesAppendix');

    const formExistingFilesWrap = document.getElementById('formExistingFilesWrap');
    const formExistingFilesList = document.getElementById('formExistingFilesList');
    const formPendingFilesWrap = document.getElementById('formPendingFilesWrap');
    const formPendingFilesList = document.getElementById('formPendingFilesList');

    function openDatabase() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, DB_VERSION);
            req.onupgradeneeded = (e) => {
                const database = e.target.result;
                if (!database.objectStoreNames.contains(STORE_RECORDS)) {
                    database.createObjectStore(STORE_RECORDS, { keyPath: 'id' });
                }
                if (!database.objectStoreNames.contains(STORE_FILES)) {
                    const fileStore = database.createObjectStore(STORE_FILES, { keyPath: 'id' });
                    fileStore.createIndex('recordId', 'recordId', { unique: false });
                }
            };
            req.onsuccess = (e) => resolve(e.target.result);
            req.onerror = (e) => reject(e.target.error);
        });
    }

    function getAllFromStore(storeName) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const req = tx.objectStore(storeName).getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
    }

    function putInStore(storeName, value) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).put(value);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    function deleteFromStore(storeName, key) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const req = tx.objectStore(storeName).delete(key);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
        });
    }

    function getFilesByRecordId(recordId) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_FILES, 'readonly');
            const req = tx.objectStore(STORE_FILES).index('recordId').getAll(recordId);
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
    }

    function getFileById(fileId) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_FILES, 'readonly');
            const req = tx.objectStore(STORE_FILES).get(fileId);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatBytes(bytes) {
        if (!bytes) return '0 B';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function getFileIcon(name) {
        const lower = (name || '').toLowerCase();
        if (lower.endsWith('.pdf')) return 'fa-solid fa-file-pdf';
        if (lower.endsWith('.doc') || lower.endsWith('.docx')) return 'fa-solid fa-file-word';
        if (lower.endsWith('.xls') || lower.endsWith('.xlsx') || lower.endsWith('.csv')) return 'fa-solid fa-file-excel';
        if (lower.match(/\.(jpg|jpeg|png|webp|gif)$/)) return 'fa-solid fa-file-image';
        return 'fa-solid fa-file';
    }

    function isImageFile(type, name) {
        const lower = (name || '').toLowerCase();
        return (type && type.startsWith('image/')) || !!lower.match(/\.(jpg|jpeg|png|webp|gif)$/);
    }

    function canPreviewInline(type, name) {
        const lower = (name || '').toLowerCase();
        return isImageFile(type, name) || type === 'application/pdf' || lower.endsWith('.pdf');
    }

    function renderFormFiles() {
        if (editingExistingFiles.length > 0) {
            formExistingFilesWrap.classList.remove('hidden');
            formExistingFilesList.innerHTML = editingExistingFiles.map(f => `
                <div class="attached-file-row">
                    <div class="attached-file-info">
                        <i class="${getFileIcon(f.name)}" style="color:var(--sky-700);" aria-hidden="true"></i>
                        <span>${escapeHtml(f.name)}</span>
                        <span class="attached-file-size">(${formatBytes(f.size)})</span>
                    </div>
                    <button type="button" class="btn-sm danger" data-remove-existing-id="${escapeHtml(f.id)}">
                        <i class="fa-solid fa-xmark"></i> הסרה
                    </button>
                </div>
            `).join('');
        } else {
            formExistingFilesWrap.classList.add('hidden');
            formExistingFilesList.innerHTML = '';
        }

        if (pendingFiles.length > 0) {
            formPendingFilesWrap.classList.remove('hidden');
            formPendingFilesList.innerHTML = pendingFiles.map((file, idx) => `
                <div class="attached-file-row pending-upload">
                    <div class="attached-file-info">
                        <i class="${getFileIcon(file.name)}" style="color:var(--emerald-600);" aria-hidden="true"></i>
                        <span>${escapeHtml(file.name)}</span>
                        <span class="attached-file-size">(${formatBytes(file.size)})</span>
                    </div>
                    <button type="button" class="btn-sm danger" data-remove-pending-idx="${idx}">
                        <i class="fa-solid fa-xmark"></i> הסרה
                    </button>
                </div>
            `).join('');
        } else {
            formPendingFilesWrap.classList.add('hidden');
            formPendingFilesList.innerHTML = '';
        }
    }

    recFilesEl.addEventListener('change', () => {
        const chosen = Array.from(recFilesEl.files || []);
        if (chosen.length > 0) {
            pendingFiles = pendingFiles.concat(chosen);
            recFilesEl.value = '';
            renderFormFiles();
        }
    });

    formPendingFilesList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-remove-pending-idx]');
        if (!btn) return;
        pendingFiles.splice(Number(btn.getAttribute('data-remove-pending-idx')), 1);
        renderFormFiles();
    });

    formExistingFilesList.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-remove-existing-id]');
        if (!btn) return;
        const fileId = btn.getAttribute('data-remove-existing-id');
        if (confirm('להסיר לצמיתות את הקובץ השמור מהרשומה?')) {
            await deleteFromStore(STORE_FILES, fileId);
            editingExistingFiles = editingExistingFiles.filter(f => f.id !== fileId);
            renderFormFiles();
            await loadAndRender();
        }
    });

    function updateStats() {
        document.getElementById('statTotal').textContent = records.length;
        document.getElementById('statDiscs').textContent = records.filter(r => r.hasDisc).length;
        document.getElementById('statPending').textContent = records.filter(r => r.status !== 'התקבל פענוח').length;
    }

    async function loadAndRender() {
        records = await getAllFromStore(STORE_RECORDS);
        updateStats();

        let list = records.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
        if (currentFilter === 'disc') list = list.filter(r => r.hasDisc);
        if (currentFilter === 'pending') list = list.filter(r => r.status !== 'התקבל פענוח');

        const enriched = [];
        for (const r of list) {
            const files = await getFilesByRecordId(r.id);
            if (currentFilter === 'files' && files.length === 0) continue;
            enriched.push({ rec: r, files });
        }

        // עדכון נספח התמונות להדפסה
        if (printImagesAppendix) {
            const imageItems = [];
            for (const { rec, files } of enriched) {
                for (const f of files) {
                    if (isImageFile(f.type, f.name) && f.blob) {
                        imageItems.push({ rec, f });
                    }
                }
            }
            if (imageItems.length > 0) {
                printImagesAppendix.innerHTML = `
                    <h2 style="margin-top:2rem;padding-top:1rem;border-top:2px solid #cbd5e1;">נספח תמונות ומסמכים סרוקים</h2>
                    ${imageItems.map(({ rec, f }) => {
                        const url = URL.createObjectURL(f.blob);
                        return `
                            <div style="page-break-inside:avoid;margin:1.25rem 0;">
                                <p style="font-weight:700;margin-bottom:0.4rem;">${escapeHtml(rec.type)} (${escapeHtml(rec.date)}) — ${escapeHtml(f.name)}</p>
                                <img src="${url}" alt="${escapeHtml(f.name)}" style="max-width:100%;max-height:700px;border:1px solid #cbd5e1;border-radius:6px;">
                            </div>`;
                    }).join('')}`;
            } else {
                printImagesAppendix.innerHTML = '';
            }
        }

        if (enriched.length === 0) {
            recordsContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-folder-open" style="font-size:2rem;margin-bottom:0.5rem;color:#94a3b8;"></i>
                    <p><strong>אין רשומות להצגה כרגע.</strong></p>
                    <p style="font-size:0.9rem;">הוסיפו בדיקה, הדמיה או מסמך (PDF / Word / תמונה) בטופס למעלה כדי להתחיל לארגן את התיק האישי.</p>
                </div>`;
            return;
        }

        recordsContainer.innerHTML = enriched.map(({ rec: r, files }) => {
            const statusBadge = r.status === 'התקבל פענוח'
                ? '<span class="badge-pill badge-emerald">התקבל פענוח</span>'
                : `<span class="badge-pill badge-amber">${escapeHtml(r.status)}</span>`;
            const discBadge = r.hasDisc
                ? `<span class="badge-pill badge-teal"><i class="fa-solid fa-compact-disc"></i> דיסק פיזי${r.discLocation ? ': ' + escapeHtml(r.discLocation) : ''}</span>`
                : '';
            const filesHtml = files.length > 0 ? `
                <div class="record-files-wrap">
                    ${files.map(f => `
                        <div class="attached-file-row">
                            <div class="attached-file-info">
                                <i class="${getFileIcon(f.name)}" style="color:var(--sky-700);" aria-hidden="true"></i>
                                <span>${escapeHtml(f.name)}</span>
                                <span class="attached-file-size">(${formatBytes(f.size)})</span>
                            </div>
                            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;" class="no-print">
                                ${canPreviewInline(f.type, f.name) ? `<button type="button" class="btn-sm primary" data-preview-file="${escapeHtml(f.id)}"><i class="fa-solid fa-eye"></i> פתיחה</button>` : ''}
                                <button type="button" class="btn-sm" data-download-file="${escapeHtml(f.id)}"><i class="fa-solid fa-download"></i> הורדה</button>
                                <button type="button" class="btn-sm danger" data-delete-file="${escapeHtml(f.id)}"><i class="fa-solid fa-xmark"></i> הסרה</button>
                            </div>
                        </div>
                    `).join('')}
                </div>` : '';

            return `
                <div class="record-card ${r.hasDisc ? 'has-disc' : ''}">
                    <div class="record-head">
                        <span class="record-title">${escapeHtml(r.type)}</span>
                        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">${statusBadge}${discBadge}</div>
                    </div>
                    <div class="record-meta">
                        <span><i class="fa-regular fa-calendar"></i> ${escapeHtml(r.date)}</span>
                        ${r.facility ? `<span><i class="fa-solid fa-hospital"></i> ${escapeHtml(r.facility)}</span>` : ''}
                        ${files.length > 0 ? `<span><i class="fa-solid fa-paperclip"></i> ${files.length} קבצים מצורפים</span>` : ''}
                    </div>
                    ${r.notes ? `<div class="record-notes">${escapeHtml(r.notes)}</div>` : ''}
                    ${filesHtml}
                    <div class="record-actions no-print">
                        <button type="button" class="btn-sm" data-edit-id="${escapeHtml(r.id)}"><i class="fa-solid fa-pen"></i> עריכה / הוספת קובץ</button>
                        <button type="button" class="btn-sm danger" data-delete-id="${escapeHtml(r.id)}"><i class="fa-solid fa-trash"></i> מחיקת רשומה</button>
                    </div>
                </div>`;
        }).join('');
    }

    function resetForm() {
        form.reset();
        recordIdEl.value = '';
        recDateEl.valueAsDate = new Date();
        pendingFiles = [];
        editingExistingFiles = [];
        renderFormFiles();
        formHeadingEl.textContent = 'הוספת בדיקה, הדמיה או סיכום חדש';
        submitBtnTextEl.textContent = 'שמירה בתיק האישי';
        cancelEditBtn.classList.add('hidden');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = recordIdEl.value || String(Date.now());
        await putInStore(STORE_RECORDS, {
            id,
            type: recTypeEl.value,
            date: recDateEl.value,
            facility: recFacilityEl.value.trim(),
            status: recStatusEl.value,
            hasDisc: recHasDiscEl.checked,
            discLocation: recDiscLocationEl.value.trim(),
            notes: recNotesEl.value.trim()
        });

        for (let i = 0; i < pendingFiles.length; i++) {
            const file = pendingFiles[i];
            await putInStore(STORE_FILES, {
                id: `${id}_${Date.now()}_${i}`,
                recordId: id,
                name: file.name,
                type: file.type,
                size: file.size,
                blob: file
            });
        }

        resetForm();
        await loadAndRender();
        if (typeof showToast === 'function') showToast('הרשומה והקבצים נשמרו בתיק האישי');
    });

    cancelEditBtn.addEventListener('click', resetForm);

    recordsContainer.addEventListener('click', async (e) => {
        const previewBtn = e.target.closest('[data-preview-file]');
        if (previewBtn) {
            const fileRec = await getFileById(previewBtn.getAttribute('data-preview-file'));
            if (fileRec && fileRec.blob) window.open(URL.createObjectURL(fileRec.blob), '_blank', 'noopener,noreferrer');
            return;
        }
        const downloadBtn = e.target.closest('[data-download-file]');
        if (downloadBtn) {
            const fileRec = await getFileById(downloadBtn.getAttribute('data-download-file'));
            if (fileRec && fileRec.blob) {
                const url = URL.createObjectURL(fileRec.blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileRec.name;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }
            return;
        }
        const delFileBtn = e.target.closest('[data-delete-file]');
        if (delFileBtn) {
            if (confirm('למחוק את הקובץ המצורף?')) {
                await deleteFromStore(STORE_FILES, delFileBtn.getAttribute('data-delete-file'));
                await loadAndRender();
            }
            return;
        }
        const editBtn = e.target.closest('[data-edit-id]');
        if (editBtn) {
            const rec = records.find(r => r.id === editBtn.getAttribute('data-edit-id'));
            if (!rec) return;
            recordIdEl.value = rec.id;
            recTypeEl.value = rec.type;
            recDateEl.value = rec.date;
            recFacilityEl.value = rec.facility || '';
            recStatusEl.value = rec.status || 'התקבל פענוח';
            recHasDiscEl.checked = !!rec.hasDisc;
            recDiscLocationEl.value = rec.discLocation || '';
            recNotesEl.value = rec.notes || '';
            pendingFiles = [];
            editingExistingFiles = await getFilesByRecordId(rec.id);
            renderFormFiles();
            formHeadingEl.textContent = 'עריכת רשומה / ניהול קבצים מצורפים';
            submitBtnTextEl.textContent = 'עדכון הרשומה';
            cancelEditBtn.classList.remove('hidden');
            form.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        const delBtn = e.target.closest('[data-delete-id]');
        if (delBtn) {
            if (confirm('למחוק את הרשומה ואת כל הקבצים המצורפים אליה מהתיק האישי?')) {
                const delId = delBtn.getAttribute('data-delete-id');
                const files = await getFilesByRecordId(delId);
                for (const f of files) await deleteFromStore(STORE_FILES, f.id);
                await deleteFromStore(STORE_RECORDS, delId);
                await loadAndRender();
            }
        }
    });

    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            loadAndRender();
        });
    });

    document.getElementById('printFolderBtn').addEventListener('click', () => window.print());

    document.getElementById('exportCsvBtn').addEventListener('click', async () => {
        const header = ['סוג', 'תאריך', 'מכון/רופא', 'סטטוס', 'דיסק פיזי', 'מיקום דיסק', 'שמות קבצים', 'הערות'];
        const rows = [];
        for (const r of records) {
            const files = await getFilesByRecordId(r.id);
            const fileNames = files.map(f => f.name).join(' | ');
            rows.push([
                r.type, r.date, r.facility, r.status,
                r.hasDisc ? 'כן' : 'לא', r.discLocation, fileNames, r.notes
            ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));
        }
        const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'csf-medical-folder.csv';
        a.click();
        URL.revokeObjectURL(url);
    });

    const exportZipBtn = document.getElementById('exportZipBtn');
    if (exportZipBtn) {
        exportZipBtn.addEventListener('click', async () => {
            if (typeof JSZip === 'undefined') {
                alert('ספריית ה-ZIP לא נטענה. ודאו שיש חיבור לאינטרנט ונסו שוב.');
                return;
            }
            if (records.length === 0) {
                alert('אין רשומות להורדה כרגע.');
                return;
            }

            const originalText = exportZipBtn.innerHTML;
            exportZipBtn.disabled = true;
            exportZipBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> מכין קובץ ZIP...';

            try {
                const zip = new JSZip();
                const header = ['סוג', 'תאריך', 'מכון/רופא', 'סטטוס', 'דיסק פיזי', 'מיקום דיסק', 'שמות קבצים', 'הערות'];
                const rows = [];

                for (const r of records) {
                    const files = await getFilesByRecordId(r.id);
                    const fileNames = files.map(f => f.name).join(' | ');
                    rows.push([
                        r.type, r.date, r.facility, r.status,
                        r.hasDisc ? 'כן' : 'לא', r.discLocation, fileNames, r.notes
                    ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));

                    if (files.length > 0) {
                        const safeType = (r.type || 'בדיקה').replace(/[\\/:*?"<>|]/g, '-');
                        const safeFolder = `${r.date || 'ללא-תאריך'}_${safeType}`;
                        const folder = zip.folder(safeFolder);
                        const usedNames = {};

                        for (const f of files) {
                            if (!f.blob) continue;
                            let fileName = f.name || 'קובץ';
                            if (usedNames[fileName]) {
                                usedNames[fileName]++;
                                const dotIdx = fileName.lastIndexOf('.');
                                fileName = dotIdx > 0
                                    ? `${fileName.slice(0, dotIdx)}_${usedNames[fileName]}${fileName.slice(dotIdx)}`
                                    : `${fileName}_${usedNames[fileName]}`;
                            } else {
                                usedNames[fileName] = 1;
                            }
                            folder.file(fileName, f.blob);
                        }
                    }
                }

                // הוספת קובץ סיכום CSV עם BOM לעברית תקינה באקסל
                const csvContent = '\uFEFF' + [header.join(','), ...rows].join('\n');
                zip.file('סיכום-תיק-רפואי.csv', csvContent);

                const zipBlob = await zip.generateAsync({ type: 'blob' });
                const url = URL.createObjectURL(zipBlob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `csf-medical-folder-${new Date().toISOString().slice(0, 10)}.zip`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                if (typeof showToast === 'function') showToast('קובץ ה-ZIP ירד בהצלחה!');
            } catch (err) {
                console.error(err);
                alert('אירעה שגיאה ביצירת קובץ ה-ZIP.');
            } finally {
                exportZipBtn.disabled = false;
                exportZipBtn.innerHTML = originalText;
            }
        });
    }

    (async function init() {
        try {
            db = await openDatabase();
            recDateEl.valueAsDate = new Date();
            await loadAndRender();
        } catch (err) {
            recordsContainer.innerHTML = `<div class="callout-box callout-red">הדפדפן אינו תומך בשמירת קבצים מקומית (IndexedDB) או שהאחסון חסום במצב גלישה זה.</div>`;
        }
    })();
}