
let displayed  = [...scholarships];
let bookmarks  = [];
let activeView = 'cards';


document.addEventListener('DOMContentLoaded', () => {
    buildFilterCheckboxes();
    renderCards();
});


function buildFilterCheckboxes() {
    
    const countryWrap = document.getElementById('countryFilters');
    filterConfig.countries.forEach(({ code, flag }) => {
        countryWrap.appendChild(createCheckbox(`c-${code}`, code, `${flag} ${code}`, 'countryFilters'));
    });

    
    const streamWrap = document.getElementById('streamFilters');
    filterConfig.streams.forEach(({ id, icon }) => {
        streamWrap.appendChild(createCheckbox(`s-${id}`, id, `${icon} ${id}`, 'streamFilters'));
    });

    
    const levelWrap = document.getElementById('levelFilters');
    filterConfig.levels.forEach(({ id, icon }) => {
        levelWrap.appendChild(createCheckbox(`l-${id}`, id, `${icon} ${id}`, 'levelFilters'));
    });
}

function createCheckbox(id, value, labelText, groupId) {
    const wrapper = document.createElement('div');
    wrapper.className = 'filter-item';

    const input = document.createElement('input');
    input.type    = 'checkbox';
    input.id      = id;
    input.value   = value;
    input.checked = true;

    const label = document.createElement('label');
    label.htmlFor   = id;
    label.textContent = labelText;

    wrapper.appendChild(input);
    wrapper.appendChild(label);
    return wrapper;
}


function renderCards() {
    const grid = document.getElementById('cardsGrid');

    grid.innerHTML = displayed.map(s => {
        const isBookmarked = bookmarks.includes(s.id);

        const bodyHTML = s.fullFunding
            ? `<div class="full-funding-badge">Full Funding</div>`
            : `<div class="amount-text">
                <span class="amount-icon">
                    <img src="${s.flag}" class="flag-img-small">
                </span>
                 ${s.amountText}
               </div>`;

        return `
        <div class="card">
            <div class="card-top">
                <div class="card-flag-title">
                    <span class="card-flag">
                      <img src="${s.flag}" alt="${s.country}" class="flag-img">
                    </span>
                    <span class="card-title">${s.title}</span>
                </div>
                <button
                    class="card-bookmark ${isBookmarked ? 'saved' : ''}"
                    onclick="toggleBookmark(${s.id})"
                    title="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}">
                    🛒
                </button>
            </div>
            <div class="card-body">
                ${bodyHTML}
                <div class="deadline-row">
                    <span class="deadline-icon">⊞</span>
                    Deadline: ${s.deadline}
                </div>
            </div>
            <button class="view-details-btn">View Details</button>
        </div>`;
    }).join('');

    updateStats();
}


function updateStats() {
    document.getElementById('totalCount').textContent    = displayed.length;
    document.getElementById('fundingCount').textContent  = displayed.filter(s => s.fullFunding).length;
    document.getElementById('deadlineCount').textContent = Math.max(1, Math.floor(displayed.length / 5));
}


function toggleBookmark(id) {
    const idx = bookmarks.indexOf(id);
    if (idx > -1) {
        bookmarks.splice(idx, 1);
    } else {
        bookmarks.push(id);
    }
    renderCards();
}


function applyFilters() {
    const countries = getCheckedValues('#countryFilters input:checked');
    const streams   = getCheckedValues('#streamFilters input:checked');
    const levels    = getCheckedValues('#levelFilters input:checked');

    displayed = scholarships.filter(s => {
        if (countries.length && !countries.includes(s.country)) return false;
        if (streams.length   && !streams.includes(s.stream))    return false;
        if (levels.length    && !levels.includes(s.level))      return false;
        return true;
    });

    renderCards();
}


function resetFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('deadlineFilter').value = 'all';
    displayed = [...scholarships];
    renderCards();
}


function getCheckedValues(selector) {
    return [...document.querySelectorAll(selector)].map(el => el.value);
}


function sortScholarships(method) {
    switch (method) {
        case 'amount-high':
            displayed.sort((a, b) => b.amount - a.amount);
            break;
        case 'amount-low':
            displayed.sort((a, b) => a.amount - b.amount);
            break;
        case 'deadline':
           
            displayed.sort((a, b) => a.deadline.localeCompare(b.deadline));
            break;
        default:
           
            displayed = scholarships.filter(s => displayed.find(d => d.id === s.id));
            break;
    }
    renderCards();
}



function setView(view, btn) {
    activeView = view;
    document.querySelectorAll('.view-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
   
}