/* ========================================
   MeetingTimeSync — Core Application Logic
   ======================================== */

// ---- Timezone Database ----
const ALL_TIMEZONES = [
    { id: 'Europe/Berlin', city: 'Berlin', country: 'Germany', region: '欧洲', flag: '🇪🇺', color: 'var(--tz-europe)' },
    { id: 'Europe/Brussels', city: 'Brussels', country: 'Belgium', region: '欧洲', flag: '🇧🇪', color: 'var(--tz-europe)' },
    { id: 'Europe/London', city: 'London', country: 'United Kingdom', region: '欧洲', flag: '🇬🇧', color: 'var(--tz-uk)' },
    { id: 'Europe/Paris', city: 'Paris', country: 'France', region: '欧洲', flag: '🇫🇷', color: 'var(--tz-europe)' },
    { id: 'Europe/Moscow', city: 'Moscow', country: 'Russia', region: '欧洲', flag: '🇷🇺', color: 'var(--tz-europe)' },
    { id: 'Europe/Istanbul', city: 'Istanbul', country: 'Turkey', region: '欧洲', flag: '🇹🇷', color: 'var(--tz-europe)' },
    { id: 'Asia/Shanghai', city: 'Beijing', country: 'China – Beijing Municipality', region: '亚洲', flag: '🇨🇳', color: 'var(--tz-china)' },
    { id: 'Asia/Taipei', city: 'Taipei', country: 'Taiwan', region: '亚洲', flag: '🇹🇼', color: 'var(--tz-taiwan)' },
    { id: 'Asia/Tokyo', city: 'Tokyo', country: 'Japan', region: '亚洲', flag: '🇯🇵', color: 'var(--tz-japan)' },
    { id: 'Asia/Seoul', city: 'Seoul', country: 'South Korea', region: '亚洲', flag: '🇰🇷', color: 'var(--tz-korea)' },
    { id: 'Asia/Kolkata', city: 'Mumbai', country: 'India', region: '亚洲', flag: '🇮🇳', color: 'var(--tz-india)' },
    { id: 'Asia/Singapore', city: 'Singapore', country: 'Singapore', region: '亚洲', flag: '🇸🇬', color: 'var(--tz-taiwan)' },
    { id: 'Asia/Dubai', city: 'Dubai', country: 'UAE', region: '亚洲', flag: '🇦🇪', color: 'var(--tz-india)' },
    { id: 'Asia/Hong_Kong', city: 'Hong Kong', country: 'Hong Kong', region: '亚洲', flag: '🇭🇰', color: 'var(--tz-china)' },
    { id: 'America/Edmonton', city: 'Edmonton', country: 'Canada – Alberta', region: '北美', flag: '🇨🇦', color: 'var(--tz-canada)' },
    { id: 'America/New_York', city: 'New York', country: 'USA – New York', region: '北美', flag: '🇺🇸', color: 'var(--tz-usa)' },
    { id: 'America/Chicago', city: 'Chicago', country: 'USA – Illinois', region: '北美', flag: '🇺🇸', color: 'var(--tz-usa)' },
    { id: 'America/Denver', city: 'Denver', country: 'USA – Colorado', region: '北美', flag: '🇺🇸', color: 'var(--tz-usa)' },
    { id: 'America/Los_Angeles', city: 'Los Angeles', country: 'USA – California', region: '北美', flag: '🇺🇸', color: 'var(--tz-usa)' },
    { id: 'America/Toronto', city: 'Toronto', country: 'Canada – Ontario', region: '北美', flag: '🇨🇦', color: 'var(--tz-canada)' },
    { id: 'America/Vancouver', city: 'Vancouver', country: 'Canada – BC', region: '北美', flag: '🇨🇦', color: 'var(--tz-canada)' },
    { id: 'America/Sao_Paulo', city: 'São Paulo', country: 'Brazil', region: '南美', flag: '🇧🇷', color: 'var(--tz-usa)' },
    { id: 'Australia/Sydney', city: 'Sydney', country: 'Australia', region: '大洋洲', flag: '🇦🇺', color: 'var(--tz-australia)' },
    { id: 'Pacific/Auckland', city: 'Auckland', country: 'New Zealand', region: '大洋洲', flag: '🇳🇿', color: 'var(--tz-newzealand)' },
    { id: 'Africa/Cairo', city: 'Cairo', country: 'Egypt', region: '非洲', flag: '🇪🇬', color: 'var(--tz-india)' },
    { id: 'Africa/Lagos', city: 'Lagos', country: 'Nigeria', region: '非洲', flag: '🇳🇬', color: 'var(--tz-india)' },
    { id: 'UTC', city: 'UTC', country: 'Coordinated Universal Time', region: '全球', flag: '🌐', color: 'var(--tz-utc)' },
];

const DEFAULT_TIMEZONE_IDS = [
    'Europe/Berlin',
    'Asia/Shanghai',
    'Asia/Taipei',
    'America/Edmonton',
];

const STORAGE_KEY_TZ = 'meetingTimeSync_timezones';
const STORAGE_KEY_THEME = 'meetingTimeSync_theme';

// ---- State ----
let activeTimezones = []; // Array of { id, label }

// ---- DOM Elements ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const meetingLink = $('#meetingLink');
const meetingDate = $('#meetingDate');
const meetingTime = $('#meetingTime');
const sourceTimezone = $('#sourceTimezone');
const meetingTitle = $('#meetingTitle');
const resultsSection = $('#resultsSection');
const timeResults = $('#timeResults');
const meetingInfo = $('#meetingInfo');
const meetingTitleDisplay = $('#meetingTitleDisplay');
const meetingLinkDisplay = $('#meetingLinkDisplay');
const copyBtn = $('#copyBtn');
const shareLinkBtn = $('#shareLinkBtn');
const formatSelect = $('#formatSelect');
const themeToggle = $('#themeToggle');
const settingsToggle = $('#settingsToggle');
const settingsContent = $('#settingsContent');
const settingsArrow = $('#settingsArrow');
const activeTimezonesEl = $('#activeTimezones');
const tzSearch = $('#tzSearch');
const tzList = $('#tzList');
const resetTzBtn = $('#resetTz');
const smartParseInput = $('#smartParseInput');
const smartParseBtn = $('#smartParseBtn');
const generateBtn = $('#generateBtn');
const toast = $('#toast');

// ---- Initialization ----
function init() {
    // Load saved theme
    loadTheme();

    // Load saved timezones
    loadTimezones();

    // Render timezone settings
    renderActiveTimezones();
    renderTimezoneList();

    // Event listeners
    copyBtn.addEventListener('click', copyResults);
    shareLinkBtn.addEventListener('click', generateShareLink);
    themeToggle.addEventListener('click', toggleTheme);
    settingsToggle.addEventListener('click', toggleSettings);
    tzSearch.addEventListener('input', renderTimezoneList);
    resetTzBtn.addEventListener('click', resetTimezones);
    smartParseBtn.addEventListener('click', smartParse);
    generateBtn.addEventListener('click', generateTimes);

    // Re-generate live when the user adjusts the manual fields
    [meetingDate, meetingTime, sourceTimezone].forEach((el) =>
        el.addEventListener('change', () => {
            if (meetingDate.value && meetingTime.value) generateTimes();
        })
    );

    // Allow Enter key (Ctrl+Enter) in textarea to trigger parse
    smartParseInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) smartParse();
    });

    // Check URL for shared parameters and auto-generate
    loadFromUrl();
}

// ---- Theme ----
function loadTheme() {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        $('.theme-icon').textContent = '☀️';
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        $('.theme-icon').textContent = '🌙';
        localStorage.setItem(STORAGE_KEY_THEME, 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        $('.theme-icon').textContent = '☀️';
        localStorage.setItem(STORAGE_KEY_THEME, 'dark');
    }
}

// ---- Timezone Management ----
function loadTimezones() {
    const saved = localStorage.getItem(STORAGE_KEY_TZ);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            // Migration: old format was string[], new format is {id, label}[]
            if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
                activeTimezones = parsed.map(id => ({ id, label: '' }));
            } else {
                activeTimezones = parsed;
            }
        } catch {
            activeTimezones = DEFAULT_TIMEZONE_IDS.map(id => ({ id, label: '' }));
        }
    } else {
        activeTimezones = DEFAULT_TIMEZONE_IDS.map(id => ({ id, label: '' }));
    }
}

function saveTimezones() {
    localStorage.setItem(STORAGE_KEY_TZ, JSON.stringify(activeTimezones));
}

function addTimezone(tzId, label = '') {
    if (!activeTimezones.find(t => t.id === tzId)) {
        activeTimezones.push({ id: tzId, label });
        saveTimezones();
        renderActiveTimezones();
        renderTimezoneList();
        // Re-generate if results are visible
        if (resultsSection.style.display !== 'none') {
            generateTimes();
        }
    }
}

function removeTimezone(tzId) {
    activeTimezones = activeTimezones.filter(t => t.id !== tzId);
    saveTimezones();
    renderActiveTimezones();
    renderTimezoneList();
    if (resultsSection.style.display !== 'none') {
        generateTimes();
    }
}

function updateTimezoneLabel(tzId, label) {
    const tz = activeTimezones.find(t => t.id === tzId);
    if (tz) {
        tz.label = label;
        saveTimezones();
        if (resultsSection.style.display !== 'none') {
            generateTimes();
        }
    }
}

function resetTimezones() {
    activeTimezones = DEFAULT_TIMEZONE_IDS.map(id => ({ id, label: '' }));
    saveTimezones();
    renderActiveTimezones();
    renderTimezoneList();
    showToast('已恢复默认时区 ✓');
    if (resultsSection.style.display !== 'none') {
        generateTimes();
    }
}

function renderActiveTimezones() {
    activeTimezonesEl.innerHTML = activeTimezones.map(tzObj => {
        const tz = ALL_TIMEZONES.find(t => t.id === tzObj.id);
        if (!tz) return '';
        return `
            <div class="tz-chip-row">
                <span class="tz-chip">
                    ${tz.flag} ${tz.city}
                    <button class="remove-tz" onclick="removeTimezone('${tzObj.id}')" title="移除">✕</button>
                </span>
                <input type="text" class="tz-label-input" 
                    placeholder="备注(如姓名)" 
                    value="${escapeHtml(tzObj.label)}" 
                    onchange="updateTimezoneLabel('${tzObj.id}', this.value)">
            </div>
        `;
    }).join('');
}

function renderTimezoneList() {
    const query = tzSearch.value.toLowerCase().trim();
    const filtered = ALL_TIMEZONES.filter(tz => {
        if (!query) return true;
        return (
            tz.city.toLowerCase().includes(query) ||
            tz.country.toLowerCase().includes(query) ||
            tz.id.toLowerCase().includes(query) ||
            tz.region.includes(query)
        );
    });

    tzList.innerHTML = filtered.map(tz => {
        const isActive = activeTimezones.find(t => t.id === tz.id);
        return `
            <div class="tz-option ${isActive ? 'active' : ''}" onclick="${isActive ? `removeTimezone('${tz.id}')` : `addTimezone('${tz.id}')`}">
                <span>${tz.flag}</span>
                <span>${tz.city} (${tz.country})</span>
                <span style="margin-left:auto; font-size:0.7rem; color:var(--text-muted)">${tz.id}</span>
                ${isActive ? '<span class="tz-option-check">✓</span>' : ''}
            </div>
        `;
    }).join('');
}

function toggleSettings() {
    settingsContent.classList.toggle('open');
    settingsArrow.classList.toggle('open');
}

// ---- Time Generation ----
function generateTimes() {
    const dateVal = meetingDate.value;
    const timeVal = meetingTime.value;

    if (!dateVal || !timeVal) {
        showToast('⚠️ 请先粘贴会议通知并点击「自动识别并填充」');
        return;
    }

    const srcTz = sourceTimezone.value;

    // Build a date in the source timezone
    // We construct an ISO-like string and use Intl to determine the offset
    const [year, month, day] = dateVal.split('-').map(Number);
    const [hour, minute] = timeVal.split(':').map(Number);

    // Create a date object in the source timezone
    const sourceDate = createDateInTimezone(year, month, day, hour, minute, srcTz);

    if (!sourceDate) {
        showToast('⚠️ 无法解析时间，请检查输入');
        return;
    }

    // Show meeting info
    const title = meetingTitle.value.trim();
    const link = meetingLink.value.trim();

    if (title || link) {
        meetingInfo.style.display = 'block';
        meetingTitleDisplay.textContent = title || '会议';
        meetingLinkDisplay.innerHTML = link ? `🔗 <a href="${escapeHtml(link)}" target="_blank">${escapeHtml(link)}</a>` : '';
    } else {
        meetingInfo.style.display = 'none';
    }

    // Generate timezone conversions
    const allZones = [...activeTimezones];
    // Always include UTC at the end if not already present
    if (!allZones.find(t => t.id === 'UTC')) {
        allZones.push({ id: 'UTC', label: '' });
    }

    const entries = allZones.map((tzObj, index) => {
        const tz = ALL_TIMEZONES.find(t => t.id === tzObj.id) || {
            id: tzObj.id, city: tzObj.id, country: '', flag: '🌐', color: 'var(--tz-utc)'
        };
        const converted = convertToTimezone(sourceDate, tzObj.id);
        return { ...tz, ...converted, label: tzObj.label, delay: index * 0.08 };
    });

    // Render
    timeResults.innerHTML = entries.map(entry => `
        <div class="time-entry" style="animation-delay: ${entry.delay}s">
            <div class="tz-flag" style="background: ${hexFromVar(entry.color)}15">${entry.flag}</div>
            <div class="tz-details">
                <div class="tz-city">
                    ${entry.label ? `<span class="participant-label">${escapeHtml(entry.label)}</span>` : ''}
                    ${entry.city}
                    <span class="tz-region">(${entry.country})</span>
                </div>
                <div class="tz-time" style="color: ${entry.color}">${entry.formattedDate}</div>
                <div class="tz-meta">
                    <span class="tz-abbr" style="background: ${hexFromVar(entry.color)}15; color: ${entry.color}">${entry.abbr}</span>
                    <span>${entry.utcOffset}</span>
                </div>
            </div>
        </div>
    `).join('');

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function createDateInTimezone(year, month, day, hour, minute, timezone) {
    // Strategy: create a UTC date, then adjust for timezone offset
    // Use Intl.DateTimeFormat to find the exact UTC offset for the given timezone + datetime
    try {
        // Create a rough UTC estimate first
        const rough = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));

        // Get the offset of this timezone at this approximate time
        const offset = getTimezoneOffsetMinutes(rough, timezone);

        // Now create the correct UTC time by subtracting the offset
        // If timezone is UTC+8, we need to subtract 8 hours to get UTC
        const utcMs = Date.UTC(year, month - 1, day, hour, minute, 0) - offset * 60 * 1000;
        return new Date(utcMs);
    } catch (e) {
        console.error('Date creation error:', e);
        return null;
    }
}

function getTimezoneOffsetMinutes(date, timezone) {
    // Get the offset by comparing UTC parts with timezone parts
    const utcStr = date.toLocaleString('en-US', { timeZone: 'UTC' });
    const tzStr = date.toLocaleString('en-US', { timeZone: timezone });
    const utcDate = new Date(utcStr);
    const tzDate = new Date(tzStr);
    return (tzDate - utcDate) / (60 * 1000);
}

function convertToTimezone(utcDate, timezone) {
    const options = {
        timeZone: timezone,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    };

    const formatted = utcDate.toLocaleString('en-US', options);

    // Get timezone abbreviation
    const abbrOptions = { timeZone: timezone, timeZoneName: 'short' };
    const abbrStr = utcDate.toLocaleString('en-US', abbrOptions);
    const abbr = abbrStr.split(' ').pop();

    // Get UTC offset
    const offset = getTimezoneOffsetMinutes(utcDate, timezone);
    const offsetHours = Math.floor(Math.abs(offset) / 60);
    const offsetMinutes = Math.abs(offset) % 60;
    const offsetSign = offset >= 0 ? '+' : '-';
    const utcOffset = `UTC${offsetSign}${offsetHours}${offsetMinutes ? ':' + String(offsetMinutes).padStart(2, '0') : ''} hours`;

    return {
        formattedDate: formatted,
        abbr,
        utcOffset,
        rawDate: utcDate,
    };
}

// ---- Copy ----
function copyResults() {
    const format = formatSelect.value;
    const text = generateCopyText(format);

    navigator.clipboard.writeText(text).then(() => {
        copyBtn.classList.add('copied');
        const copyText = copyBtn.querySelector('.copy-text');
        const copyIcon = copyBtn.querySelector('.copy-icon');
        copyIcon.textContent = '✓';
        copyText.textContent = '已复制';
        showToast('已复制到剪贴板 ✓');

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyIcon.textContent = '📋';
            copyText.textContent = '复制文本';
        }, 2000);
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('已复制到剪贴板 ✓');
    });
}

function generateCopyText(format) {
    const title = meetingTitle.value.trim();
    const link = meetingLink.value.trim();
    const dateVal = meetingDate.value;
    const timeVal = meetingTime.value;
    const srcTz = sourceTimezone.value;

    const [year, month, day] = dateVal.split('-').map(Number);
    const [hour, minute] = timeVal.split(':').map(Number);
    const sourceDate = createDateInTimezone(year, month, day, hour, minute, srcTz);
    if (!sourceDate) return '';

    const allZones = [...activeTimezones];
    if (!allZones.find(t => t.id === 'UTC')) {
        allZones.push({ id: 'UTC', label: '' });
    }

    const lines = [];

    if (title) {
        if (format === 'markdown') {
            lines.push(`**${title}**`);
        } else {
            lines.push(title);
        }
    }

    if (link) {
        lines.push(`🔗 ${link}`);
        lines.push('');
    } else if (title) {
        lines.push('');
    }

    allZones.forEach(tzObj => {
        const tz = ALL_TIMEZONES.find(t => t.id === tzObj.id) || { city: tzObj.id, country: '', flag: '🌐' };
        const converted = convertToTimezone(sourceDate, tzObj.id);
        const namePart = tzObj.label ? `${tzObj.label} (${tz.city})` : tz.city;

        if (format === 'markdown') {
            lines.push(`${tz.flag} **${namePart}** (${tz.country}) ${converted.formattedDate} ${converted.abbr} ${converted.utcOffset}`);
        } else {
            lines.push(`${tz.flag} ${namePart} (${tz.country}) ${converted.formattedDate} ${converted.abbr} ${converted.utcOffset}`);
        }
    });

    return lines.join('\n');
}

// ---- Utilities ----
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function hexFromVar(cssVar) {
    // Just return the var for inline style usage
    return cssVar;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ---- Share Link ----
function generateShareLink() {
    const dateVal = meetingDate.value;
    const timeVal = meetingTime.value;

    if (!dateVal || !timeVal) {
        showToast('⚠️ 请先粘贴会议通知并自动识别');
        return;
    }

    const params = new URLSearchParams();
    params.set('d', dateVal);
    params.set('t', timeVal);
    params.set('tz', sourceTimezone.value);
    
    // zones format: id|label (pipe separator, labels are URI-encoded)
    params.set('zones', activeTimezones.map(t => `${t.id}|${encodeURIComponent(t.label)}`).join(','));

    const title = meetingTitle.value.trim();
    if (title) params.set('title', title);

    const link = meetingLink.value.trim();
    if (link) params.set('link', link);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;

    navigator.clipboard.writeText(shareUrl).then(() => {
        shareLinkBtn.classList.add('copied');
        const shareText = shareLinkBtn.querySelector('.share-text');
        const shareIcon = shareLinkBtn.querySelector('.share-icon');
        shareIcon.textContent = '✓';
        shareText.textContent = '已复制';
        showToast('分享链接已复制到剪贴板 ✓');

        setTimeout(() => {
            shareLinkBtn.classList.remove('copied');
            shareIcon.textContent = '🔗';
            shareText.textContent = '复制链接';
        }, 2000);
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('分享链接已复制到剪贴板 ✓');
    });
}

function loadFromUrl() {
    const params = new URLSearchParams(window.location.search);

    if (!params.has('d') || !params.has('t')) return;

    // Populate form from URL params
    meetingDate.value = params.get('d');
    meetingTime.value = params.get('t');

    if (params.has('tz')) {
        sourceTimezone.value = params.get('tz');
    }

    if (params.has('title')) {
        meetingTitle.value = params.get('title');
    }

    if (params.has('link')) {
        meetingLink.value = params.get('link');
    }

    // Override active timezones if specified in URL
    if (params.has('zones')) {
        const zones = params.get('zones').split(',').filter(z => z).map(z => {
            // Support both new format (id|label) and old format (id:label)
            const pipeIdx = z.indexOf('|');
            if (pipeIdx !== -1) {
                return { id: z.slice(0, pipeIdx), label: decodeURIComponent(z.slice(pipeIdx + 1)) };
            }
            const colonIdx = z.indexOf(':');
            if (colonIdx !== -1) {
                return { id: z.slice(0, colonIdx), label: z.slice(colonIdx + 1) };
            }
            return { id: z, label: '' };
        });
        if (zones.length > 0) {
            activeTimezones = zones;
            renderActiveTimezones();
            renderTimezoneList();
        }
    }

    // Auto-generate results
    generateTimes();
}

// ---- Smart Parse ----
function smartParse() {
    const input = smartParseInput.value.trim();
    if (!input) {
        showToast('⚠️ 请输入需要解析的文字');
        return;
    }

    let foundTitle = '';
    let foundDate = '';
    let foundTime = '';
    let foundTz = '';
    let foundLink = '';

    const lines = input.split('\n').map(l => l.trim()).filter(l => l);

    // 1. Link parsing
    const linkRegex = /(https?:\/\/[^\s]+)/i;
    const linkMatch = input.match(linkRegex);
    if (linkMatch) foundLink = linkMatch[1];

    // 2. Timezone parsing
    const tzRegex = /Time zone:\s*([^\n\r·]+)/i;
    const tzMatch = input.match(tzRegex);
    if (tzMatch) {
        const rawTz = tzMatch[1].trim();
        // Try exact ID match first (e.g. "Europe/Brussels")
        let match = ALL_TIMEZONES.find(t => t.id.toLowerCase() === rawTz.toLowerCase());
        // Then try partial ID match
        if (!match) match = ALL_TIMEZONES.find(t => t.id.toLowerCase().includes(rawTz.toLowerCase()));
        // Then try city name match
        if (!match) match = ALL_TIMEZONES.find(t => rawTz.toLowerCase().includes(t.city.toLowerCase()));
        if (match) foundTz = match.id;
    }

    // 3. Date and Time parsing (looking for patterns like "Saturday, 28 March · 2:00 – 3:30pm")
    // Capture full time range so we can inherit am/pm from end
    const dateTimeRegex = /([A-Za-z]+,\s*\d+\s*[A-Za-z]+)\s*·\s*(\d+:\d+(?:\s*(?:am|pm))?(?:\s*[–\-]\s*\d+:\d+(?:\s*(?:am|pm))?)?)/i;
    const dateTimeMatch = input.match(dateTimeRegex);
    if (dateTimeMatch) {
        const rawDate = dateTimeMatch[1];
        const rawTime = dateTimeMatch[2];

        // Parse date "Saturday, 28 March" (day-first European format)
        // Use manual parsing — new Date(string) is unreliable for this format
        const parsedDate = parseMeetingDate(rawDate);
        if (parsedDate) foundDate = parsedDate;

        // Parse time "2:00pm"
        foundTime = convertTo24Hour(rawTime);
    }

    // 4. Title parsing (first line that isn't a date/time/link/timezone line)
    if (lines.length > 0) {
        const firstLine = lines[0];
        if (!firstLine.includes('http') && !firstLine.includes('·') && !/^Time zone:/i.test(firstLine) && !/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),/i.test(firstLine)) {
            foundTitle = firstLine;
        }
    }

    // Update fields
    let updatedCount = 0;
    if (foundTitle) { meetingTitle.value = foundTitle; updatedCount++; }
    if (foundDate) { meetingDate.value = foundDate; updatedCount++; }
    if (foundTime) { meetingTime.value = foundTime; updatedCount++; }
    if (foundTz) { sourceTimezone.value = foundTz; updatedCount++; }
    if (foundLink && meetingLink) { meetingLink.value = foundLink; updatedCount++; }

    const haveDateTime = meetingDate.value && meetingTime.value;

    if (updatedCount > 0 && haveDateTime) {
        // Full notice parsed — show results right away.
        showToast(`✅ 已成功解析并填充 ${updatedCount} 项信息`);
        generateTimes();
    } else if (updatedCount > 0) {
        // We picked up a link/title but the text has no date or time
        // (e.g. only a bare Google Meet link was pasted). Guide the user to
        // fill the time manually instead of throwing a contradictory error.
        showToast('🔗 已识别链接，但通知里没有日期/时间，请在下方「会议时间」手动填写');
        meetingDate.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (!meetingTime.value) meetingTime.focus();
    } else {
        showToast('❌ 未能识别出会议信息，请检查格式，或在下方「会议时间」手动填写');
    }
}

function convertTo24Hour(timeStr) {
    timeStr = timeStr.trim();

    // Handle time range like "2:00 – 3:30pm" or "2:00 - 3:30pm"
    // Extract start time and pick up am/pm from either start or end of range
    const rangeMatch = timeStr.match(
        /^(\d+:\d+)\s*(am|pm)?\s*[–\-]\s*\d+:\d+\s*(am|pm)?/i
    );
    if (rangeMatch) {
        const startPart   = rangeMatch[1];
        const startMeridiem = rangeMatch[2]; // am/pm right after start time
        const endMeridiem   = rangeMatch[3]; // am/pm at end of range
        const meridiem = (startMeridiem || endMeridiem || '').toLowerCase();
        const [h, m] = startPart.split(':').map(Number);
        let hours = h;
        if (meridiem === 'pm' && hours < 12) hours += 12;
        if (meridiem === 'am' && hours === 12) hours = 0;
        return `${String(hours).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    // Single time like "2:00pm" or "14:00"
    const match = timeStr.match(/(\d+):(\d+)\s*(am|pm)?/i);
    if (!match) return timeStr;

    let [_, hours, minutes, modifier] = match;
    hours = parseInt(hours);

    if (modifier) {
        modifier = modifier.toLowerCase();
        if (modifier === 'pm' && hours < 12) hours += 12;
        if (modifier === 'am' && hours === 12) hours = 0;
    }

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// ---- Parse Meeting Date ----
// Handles "Saturday, 28 March" or "28 March" (day-first European Google Calendar format)
function parseMeetingDate(rawDate) {
    const MONTHS = {
        january: 0, february: 1, march: 2, april: 3,
        may: 4, june: 5, july: 6, august: 7,
        september: 8, october: 9, november: 10, december: 11
    };

    // Match "28 March" or "Saturday, 28 March"
    const match = rawDate.match(/(\d+)\s+([A-Za-z]+)/);
    if (!match) return null;

    const day = parseInt(match[1], 10);
    const monthName = match[2].toLowerCase();
    const monthIndex = MONTHS[monthName];
    if (monthIndex === undefined || isNaN(day)) return null;

    // Determine year: if the parsed date is in the past (by more than 1 day),
    // assume next year (handles year-boundary edge cases)
    const now = new Date();
    let year = now.getFullYear();
    const candidate = new Date(year, monthIndex, day);
    // If more than 1 day in the past, try next year
    if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)) {
        year += 1;
    }

    const result = new Date(year, monthIndex, day);
    // Return YYYY-MM-DD
    return `${result.getFullYear()}-${String(result.getMonth() + 1).padStart(2, '0')}-${String(result.getDate()).padStart(2, '0')}`;
}

// ---- Start ----
document.addEventListener('DOMContentLoaded', init);
