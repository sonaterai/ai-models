// Liste de descriptions aléatoires pour Facebook, Instagram et Twitter
const RANDOM_DESCRIPTIONS_FB_INSTA = [
    "Feeling a little lonely tonight… maybe you should say hi in my bio 🤍",
    "Ever met someone who feels just like you? Maybe it's me… bio 💫",
    "Sometimes I just want someone to talk to… find me in my bio 💋",
    "Not looking for much… just someone real. You'll find me in my bio 🤍",
    "It gets quiet sometimes… come keep me company in my bio 🌙",
    "I'm not sure what I'm looking for… but maybe it's you. Tap my bio 🖤",
    "It's one of those nights where I wish someone understood… bio 💭",
    "I don't need perfect, just real. Come talk to me — bio 🤫",
    "Feeling a little lost in this world… maybe you are too. Bio 💌",
    "If you've ever felt alone too… maybe we should talk. Bio 💞",
    "Feeling lonely? Come see me properly — click my bio 🤫",
    "Can't stop looking? There's way more waiting in my bio 💋",
    "You like what you see? Unlock the rest — tap my bio 🖤",
    "Just imagine what's waiting… then click my bio 😈",
    "Don't just scroll… go deeper — bio's got it 😉",
    "Caught your attention? Keep going — bio's next 🔥",
    "The real thing's waiting — right here in my bio 💋",
    "Want a closer look? It's all unlocked in my bio 🤭",
    "Too hot for here… find the rest in my bio 😏",
    "You've only seen the preview — click bio for the full thing 👀",
    "You weren't supposed to see this… now check my bio 🤫",
    "Don't get too curious… unless you're ready to tap my bio 😈",
    "I wasn't going to share this, but… it's in my bio now 👀",
    "Once you look, you won't stop. Bio's your next step 💋",
    "They said I should keep it private… I didn't. Check my bio 😏",
    "You're already thinking about it. Go see my bio 🖤",
    "I only show this side to the ones who dare — bio 🔥",
    "Careful — what's in my bio might stay on your mind 🤭",
    "You'll never guess what I left for you — click my bio 👁️‍🗨️",
    "This isn't even the best part… bio's got what you really want 😌",
    "Think you've seen everything? You haven't. Bio 🤫",
    "Something about me doesn't fit the rules… find out in my bio 👀",
    "Not everything about me is… normal. See for yourself in my bio 💋",
    "They said I was different — they were right. Check my bio 😈",
    "What makes me unique can't be shown here… but my bio knows 🖤",
    "There's a reason people can't stop talking about me — see why in my bio 😏",
    "I'm not like the others — you'll understand why in my bio 🔥",
    "Too unreal to explain… too real to ignore. Click bio 🤭",
    "One look and you'll get it… bio 👁️",
    "If you think I'm different now… wait till you see my bio 😉"
];

// Hashtags spécifiques pour Twitter
const TWITTER_HASHTAGS = "#TooHotToPost #LinkInBio #WhatYouMissed #SecretContent #LateNightDrop";

// Configuration des comptes avec noms conviviaux et catégories
const PLATFORM_ACCOUNTS = {
    insta: [
        { id: "cmf1890f300phqg0yz50inb4m", name: "Luna - Principal", color: "insta" },
        { id: "cmf1hlyle011kqg0y1vfvg4cj", name: "Luna - Backup", color: "insta" }
    ],
    twitter: [
        { id: "cmfbl88le01nmqg0yqy4iuysq", name: "Twitter Principal", color: "twitter" }
    ],
    facebook: [
        { id: "cmfce1kif00f3qg0yfv4cda1u", name: "Facebook Principal", color: "facebook" }
    ],
    tiktok: [
        { id: "cmf195nna00qbqg0y4nnbev7c", name: "TikTok Principal", color: "tiktok" }
    ],
    youtube: [
        { id: "cmf189odc00pkqg0y7pbp9ir1", name: "YouTube Principal", color: "youtube" }
    ]
};

// Catégories de plateformes
const PLATFORM_CATEGORIES = {
    HOT: {
        label: '🔥 HOT',
        color: 'bg-red-600 hover:bg-red-700',
        platforms: ['insta', 'twitter']
    },
    SOFT: {
        label: '💫 SOFT', 
        color: 'bg-purple-600 hover:bg-purple-700',
        platforms: ['facebook', 'tiktok']
    },
    SAFE: {
        label: '✅ SAFE',
        color: 'bg-green-600 hover:bg-green-700', 
        platforms: ['youtube']
    }
};

// Configuration des plateformes (pour compatibilité)
const PLATFORMS = {
    insta: { label: 'Instagram', icon: 'IG', color: 'insta' },
    tiktok: { label: 'TikTok', icon: 'TT', color: 'tiktok' },
    youtube: { label: 'YouTube', icon: 'YT', color: 'youtube' },
    twitter: { label: 'Twitter/X', icon: 'X', color: 'twitter' },
    facebook: { label: 'Facebook', icon: 'FB', color: 'facebook' }
};

// Configuration
// Test url 'https://aiexotic.app.n8n.cloud/webhook-test/4d587022-3c80-4844-a678-e216c764f1e7'
const CONFIG = {
    url_webhook: 'https://aiexotic.app.n8n.cloud/webhook/4d587022-3c80-4844-a678-e216c764f1e7'
};

const testVideos = "https://storage.googleapis.com/1019uploads/dba91c1d-4568-46a8-a5c4-270ae6f98e2b.mp4";

// Batch main name basé sur la date et heure actuelles
const now = new Date();
// 08-31-18h47
const BATCH_MAIN_NAME = "{{ $('setJsonBatch').item.json.mainBatchId }}";

// Posts existants à charger automatiquement (null si aucun)
// null
const EXISTING_POSTS = {{ JSON.stringify($json.posts) }}; //  - Remplacez par votre array de posts JSON

// Données de test (à remplacer par vos vraies données)
// 
/*
[
    {
        batchId: "batch_1",
        title: "Batch Lifestyle",
        videos: [
            { id: "v1", url: testVideos, title: "Vidéo 1" },
            { id: "v2", url: testVideos, title: "Vidéo 2" },
            { id: "v3", url: testVideos, title: "Vidéo 3" },
            { id: "v4", url: testVideos, title: "Vidéo 4" }
        ],
        descriptions: [
            { id: "d1", title: "Hot", text: "🔥 Contenu sensuel et captivant qui attire l'attention ! Cette transformation va vous surprendre 💫 #hot #viral" },
            { id: "d2", title: "Soft", text: "✨ Découvrez cette technique douce mais efficace. Parfait pour une approche subtile et élégante 🌸 #soft #lifestyle" }
        ]
    },
    {
        batchId: "batch_2",
        title: "Batch Fitness",
        videos: [
            { id: "v5", url: testVideos, title: "Vidéo 5" },
            { id: "v6", url: testVideos, title: "Vidéo 6" }
        ],
        descriptions: [
            { id: "d4", title: "Workout", text: "💪 Séance d'entraînement intense pour sculpter votre corps ! Suivez ces exercices pour des résultats rapides 🏋️‍♂️ #fitness #workout" },
            { id: "d5", title: "Nutrition", text: "🥗 Les secrets d'une alimentation équilibrée pour atteindre vos objectifs fitness ! #nutrition #healthy" }
        ]
    },
    {
        batchId: "batch_3",
        title: "Batch Mode",
        videos: [
            { id: "v7", url: testVideos, title: "Vidéo 7" },
            { id: "v8", url: testVideos, title: "Vidéo 8" },
            { id: "v9", url: testVideos, title: "Vidéo 9" }
        ],
        descriptions: [
            { id: "d6", title: "Tendance", text: "👗 Les dernières tendances mode qui vont faire sensation ! Découvrez le style qui vous correspond #mode #fashion" },
            { id: "d7", title: "Style", text: "✨ Comment créer un look parfait en quelques étapes simples ? Tous mes conseils style ! #style #outfit" }
        ]
    }
];
*/
const SAMPLE_BATCHES = {{ JSON.stringify($('setJsonBatch').item.json.SAMPLE_BATCHES) }}; // 

// Variables globales
let currentDate = new Date();
let selectedSlot = null;
let selectedVideoId = null;
let selectedDescriptionId = null;
let customDescriptionText = '';
let currentBatchIndex = 0;
let scheduledPosts = {};
let availableBatches = [];
let usedBatches = {}; // { "dateKey-timeSlot": ["batchId1", "batchId2"] }
let selectedAccounts = []; // Comptes sélectionnés dans la modal (format: {platformId, accountId, accountName})
let timeSlotCache = {}; // Cache pour les heures aléatoires par date et timeSlot
let postUUIDs = {}; // Cache pour les UUID des posts par dateKey-timeSlot-platformId

// Nouvelles variables pour l'état du calendrier
let calendarState = {
    currentDate: new Date(),
    lastPostDate: null,
    existingPosts: {},
    isLoaded: false
};
let existingPosts = {}; // Posts déjà publiés ou en queue

// Utilitaires
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Fonction pour générer un UUID v4
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Trim a description to a maximum length without cutting the last word (used for YouTube)
function trimDescriptionForYouTube(text, maxLength = 100) {
    if (!text) return text;
    if (text.length <= maxLength) return text;
    let trimmed = text.slice(0, maxLength);
    const lastSpace = trimmed.lastIndexOf(' ');
    if (lastSpace > 0) {
        trimmed = trimmed.slice(0, lastSpace);
    }
    return trimmed.trim();
}

function formatDate(date) {
    return date.toLocaleDateString('fr-FR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function getDateKey(date) {
    // Utiliser la date locale pour éviter les décalages de timezone
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Initialisation du calendrier
function initCalendar() {
    const today = new Date();
    $('#todayDate').textContent = formatDate(today);
    renderTodaySlots();
    renderCalendar();
}

// Fonction pour charger les posts existants depuis le JSON
function loadExistingPosts(postsData) {
    if (!Array.isArray(postsData)) {
        console.warn('Format de données invalide pour les posts existants');
        return;
    }
    
    existingPosts = {};
    let latestDate = null;
    
    postsData.forEach(post => {
        if (!post.publishDate) return;
        
        // Créer la date en utilisant le timezone local
        const publishDate = new Date(post.publishDate);
        const localDate = new Date(publishDate.getTime() + publishDate.getTimezoneOffset() * 60000);
        const dateKey = getDateKey(localDate);
        
        // Déterminer le créneau basé sur l'heure locale
        const hour = localDate.getHours();
        let timeSlot;
        if (hour >= 0 && hour < 8) timeSlot = 'matin';
        else if (hour >= 8 && hour < 16) timeSlot = 'midi';
        else timeSlot = 'soir';
        
        // Déterminer la plateforme basée sur l'intégration
        let platformId = 'insta'; // par défaut
        if (post.integration?.providerIdentifier) {
            if (post.integration.providerIdentifier.includes('tiktok')) platformId = 'tiktok';
            else if (post.integration.providerIdentifier.includes('youtube')) platformId = 'youtube';
            else if (post.integration.providerIdentifier === 'facebook') platformId = 'facebook';
            else if (post.integration.providerIdentifier === 'x') platformId = 'twitter';
        }
        
        // Initialiser la structure si nécessaire
        if (!existingPosts[dateKey]) existingPosts[dateKey] = {};
        if (!existingPosts[dateKey][timeSlot]) existingPosts[dateKey][timeSlot] = {};
        
        // Stocker le post avec son état
        existingPosts[dateKey][timeSlot][platformId] = {
            id: post.id,
            content: post.content,
            publishDate: post.publishDate,
            state: post.state, // 'PUBLISHED' ou 'QUEUE'
            integration: post.integration,
            group: post.group,
            isExisting: true,
            isModifiable: post.state === 'QUEUE' // Seuls les posts en QUEUE sont modifiables
        };
        
        // Suivre la date la plus récente
        if (!latestDate || localDate > latestDate) {
            latestDate = localDate;
        }
    });
    
    // Mettre à jour l'état du calendrier
    calendarState.lastPostDate = latestDate;
    calendarState.currentDate = latestDate || new Date();
    calendarState.existingPosts = existingPosts;
    calendarState.isLoaded = true;
    
    // Mettre à jour currentDate pour l'affichage
    if (latestDate) {
        currentDate = new Date(latestDate);
    }
    
    // Re-rendre le calendrier avec les nouvelles données
    renderTodaySlots();
    renderCalendar();
    
    showToast(`${postsData.length} posts existants chargés. Date actuelle: ${formatDate(calendarState.currentDate)}`);
}

function renderTodaySlots() {
    const today = calendarState.currentDate || new Date();
    const dateKey = getDateKey(today);
    const todaySlots = $('#todaySlots');
    
    const timeSlots = ['matin', 'midi', 'soir'];
    const slotLabels = { matin: '🌅 Matin', midi: '☀️ Midi', soir: '🌙 Soir' };
    
    todaySlots.innerHTML = timeSlots.map(slot => {
        const platforms = Object.keys(PLATFORMS).map(platformId => {
            // Vérifier tous les comptes de cette plateforme
            const accounts = PLATFORM_ACCOUNTS[platformId] || [];
            let hasScheduled = false;
            let hasExisting = false;
            let existingState = null;
            
            accounts.forEach(account => {
                const accountKey = `${platformId}_${account.id}`;
                if (scheduledPosts[dateKey]?.[slot]?.[accountKey]) {
                    hasScheduled = true;
                }
                if (existingPosts[dateKey]?.[slot]?.[accountKey]) {
                    hasExisting = true;
                    existingState = existingPosts[dateKey][slot][accountKey].state;
                }
            });
            
            let classes = `platform-icon ${PLATFORMS[platformId].color}`;
            let clickHandler = `openVideoModal('${dateKey}', '${slot}', '${platformId}')`;
            let title = PLATFORMS[platformId].label;
            
            if (hasExisting) {
                if (existingState === 'PUBLISHED') {
                    classes += ' published';
                    clickHandler = `showPostDetails('${dateKey}', '${slot}', '${platformId}')`;
                    title += ' - PUBLIÉ ✅';
                } else if (existingState === 'QUEUE') {
                    classes += ' queued';
                    title += ' - EN ATTENTE ⏳';
                }
            } else if (hasScheduled) {
                classes += ' scheduled';
                title += ' - PROGRAMMÉ ✓';
            }
            
            return `<div class="${classes}" 
                         data-platform="${platformId}" 
                         onclick="${clickHandler}"
                         title="${title}">
                        ${PLATFORMS[platformId].icon}
                    </div>`;
        }).join('');
        
        return `
            <div class="time-slot ${slot}">
                <div class="slot-label">${slotLabels[slot]}</div>
                <div class="platforms">${platforms}</div>
            </div>
        `;
    }).join('');
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    $('#monthYear').textContent = new Date(year, month).toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric'
    });

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const grid = $('#calendarGrid');
    const dayHeaders = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    
    grid.innerHTML = dayHeaders.map(day => 
        `<div class="day-header">${day}</div>`
    ).join('');

    const today = new Date();
    const todayKey = getDateKey(today);

    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        const dateKey = getDateKey(date);
        const isCurrentMonth = date.getMonth() === month;
        const isToday = dateKey === todayKey;
        
        const timeSlots = ['matin', 'midi', 'soir'].map(slot => {
            const platforms = Object.keys(PLATFORMS).map(platformId => {
                // Vérifier s'il y a des comptes programmés pour cette plateforme
                const hasScheduledAccounts = Object.keys(scheduledPosts[dateKey]?.[slot] || {}).some(accountKey => 
                    accountKey.startsWith(platformId + '_')
                );
                const existingPost = existingPosts[dateKey]?.[slot]?.[platformId];
                
                // Vérifier si c'est un jour passé
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const targetDate = new Date(date);
                targetDate.setHours(0, 0, 0, 0);
                const isPastDay = targetDate < today;
                
                let classes = `platform-icon ${PLATFORMS[platformId].color}`;
                let clickHandler = '';
                let title = PLATFORMS[platformId].label;
                
                if (isPastDay) {
                    // Jour passé : pas de clic possible
                    classes += ' disabled';
                    title += ' - Jour passé';
                } else if (existingPost) {
                    if (existingPost.state === 'PUBLISHED') {
                        classes += ' published';
                        clickHandler = `showPostDetails('${dateKey}', '${slot}', '${platformId}')`;
                        title += ' - PUBLIÉ';
                    } else if (existingPost.state === 'QUEUE') {
                        classes += ' queued';
                        title += ' - EN ATTENTE';
                    }
                } else if (hasScheduledAccounts) {
                    classes += ' scheduled';
                    clickHandler = `openVideoModal('${dateKey}', '${slot}', '${platformId}')`;
                } else {
                    clickHandler = `openVideoModal('${dateKey}', '${slot}', '${platformId}')`;
                }
                
                const onclickAttr = clickHandler ? `onclick="${clickHandler}"` : '';
                
                return `<div class="${classes}" 
                             data-platform="${platformId}" 
                             ${onclickAttr}
                             title="${title}">
                            ${PLATFORMS[platformId].icon}
                        </div>`;
            }).join('');
            
            return `
                <div class="time-slot ${slot}">
                    <div class="slot-label">${slot.charAt(0).toUpperCase()}</div>
                    <div class="platforms">${platforms}</div>
                </div>
            `;
        }).join('');

        // Calculer le nombre de posts pour ce jour
        const totalPosts = getTotalPostsForDay(dateKey);
        const dayStatus = getDayStatus(date, totalPosts);
        
        const dayCell = `
            <div class="day-cell ${!isCurrentMonth ? 'other-month' : ''} ${dayStatus.class}"
                 data-date="${dateKey}">
                <div class="day-number">${date.getDate()}</div>
                <div class="time-slots">${timeSlots}</div>
            </div>
        `;
        
        grid.innerHTML += dayCell;
    }
}

function getTotalPostsForDay(dateKey) {
    let totalPosts = 0;
    
    // Compter les posts existants
    if (existingPosts[dateKey]) {
        Object.values(existingPosts[dateKey]).forEach(timeSlotData => {
            totalPosts += Object.keys(timeSlotData).length;
        });
    }
    
    // Compter les posts programmés
    if (scheduledPosts[dateKey]) {
        Object.values(scheduledPosts[dateKey]).forEach(timeSlotData => {
            totalPosts += Object.keys(timeSlotData).length;
        });
    }
    
    return totalPosts;
}

function getDayStatus(date, totalPosts) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    
    // Jour passé
    if (targetDate < today) {
        return { class: 'day-past' };
    }
    
    // Aujourd'hui
    if (targetDate.getTime() === today.getTime()) {
        return { class: 'day-today' };
    }
    
    // Jours futurs (à partir d'aujourd'hui inclus)
    if (totalPosts <= 2) {
        return { class: 'day-no-posts' };
    } else if (totalPosts >= 3 && totalPosts <= 5) {
        return { class: 'day-few-posts' };
    } else {
        return { class: 'day-many-posts' };
    }
}

// Nouvelle fonction pour afficher les détails d'un post publié
function showPostDetails(dateKey, timeSlot, platformId) {
    const existingPost = existingPosts[dateKey]?.[timeSlot]?.[platformId];
    if (!existingPost) return;
    
    const platform = PLATFORMS[platformId];
    const date = new Date(dateKey);
    const slotLabel = { matin: 'Matin', midi: 'Midi', soir: 'Soir' }[timeSlot];
    
    let message = `📅 ${formatDate(date)} - ${slotLabel}\n`;
    message += `📱 ${platform.label}\n`;
    message += `📝 ${existingPost.content || 'Pas de contenu'}\n`;
    message += `⏰ ${new Date(existingPost.publishDate).toLocaleString('fr-FR')}\n`;
    message += `📊 État: ${existingPost.state === 'PUBLISHED' ? '✅ PUBLIÉ' : '⏳ EN ATTENTE'}`;
    
    if (existingPost.state === 'PUBLISHED') {
        message += '\n\n🔒 Ce post est déjà publié et ne peut pas être modifié.';
    } else if (existingPost.state === 'QUEUE') {
        message += '\n\n⏳ Ce post est en attente de publication et ne peut pas être modifié.';
    }
    
    alert(message);
}

// Gestion de la modal
function openVideoModal(dateKey, timeSlot, platformId) {
    // Vérifier si c'est un post existant
    const existingPost = existingPosts[dateKey]?.[timeSlot]?.[platformId];
    
    // Si c'est un post existant (PUBLISHED ou QUEUE), afficher les détails seulement
    if (existingPost) {
        showPostDetails(dateKey, timeSlot, platformId);
        return;
    }
    
    // Seulement pour les nouveaux créneaux vides, ouvrir la modal
    
    selectedSlot = { dateKey, timeSlot }; // Supprimer platformId car on sélectionne plusieurs plateformes
    
    // Initialiser les comptes sélectionnés (aucun par défaut)
    selectedAccounts = [];
    
    // Reset des sélections
    selectedVideoId = null;
    selectedDescriptionId = null;
    customDescriptionText = '';
    
    const date = new Date(dateKey);
    const platformLabel = PLATFORMS[platformId].label;
    const slotLabel = { matin: 'Matin', midi: 'Midi', soir: 'Soir' }[timeSlot];
    
    // Mettre à jour l'affichage de la date et du créneau
    const dateFormatted = date.toLocaleDateString('fr-FR', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
    });
    $('#modalDateSlot').textContent = `${dateFormatted} ${slotLabel}`;
    
    // Filtrer les batchs disponibles pour ce créneau
    availableBatches = getAvailableBatches(dateKey, timeSlot);
    currentBatchIndex = 0;
    
    // Reset du textarea
    $('#customDescription').value = customDescriptionText;
    
    renderPlatformSelector();
    renderVideoGrid();
    renderDescriptionGrid();
    updateBatchNavigation();
    
    $('#videoModal').classList.remove('hidden');
    
    // Plus d'autoplay automatique
}

function renderPlatformSelector() {
    const selector = $('#platformSelector');
    
    // Boutons de catégories
    const categoryButtons = Object.keys(PLATFORM_CATEGORIES).map(categoryKey => {
        const category = PLATFORM_CATEGORIES[categoryKey];
        return `
            <button class="category-btn ${category.color} text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    onclick="selectCategory('${categoryKey}')">
                ${category.label}
            </button>
        `;
    }).join('');
    
    // Comptes individuels organisés par plateforme
    const accountsHtml = Object.keys(PLATFORM_ACCOUNTS).map(platformId => {
        const platform = PLATFORMS[platformId];
        const accounts = PLATFORM_ACCOUNTS[platformId];
        
        const accountsButtons = accounts.map(account => {
            const hasExistingPost = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${account.id}`];
            const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${account.id}`];
            const isSelected = selectedAccounts.some(acc => acc.platformId === platformId && acc.accountId === account.id);
            
            // Désactiver si déjà programmé ou existant
            const isDisabled = hasExistingPost || isScheduled;
            
            return `
                <div class="account-toggle ${isSelected ? 'selected' : ''} ${isDisabled ? 'configured' : ''}" 
                     data-platform="${platformId}"
                     onclick="${isDisabled ? '' : `toggleAccount('${platformId}', '${account.id}', '${account.name}')`}">
                    <div class="platform-icon ${platform.color}">${platform.icon}</div>
                    <span class="text-sm">${account.name}</span>
                </div>
            `;
        }).join('');
        
        return `
            <div class="platform-group">
                <div class="accounts-grid">
                    ${accountsButtons}
                </div>
            </div>
        `;
    }).join('');
    
    selector.innerHTML = `
        <div class="selection-section">
            <div class="section-title">Sélection rapide par catégorie</div>
            <div class="category-buttons">
                ${categoryButtons}
            </div>
        </div>
        <div class="selection-section">
            <div class="platforms-grid">
                ${accountsHtml}
            </div>
        </div>
    `;
}

// Nouvelle fonction pour sélectionner une catégorie
function selectCategory(categoryKey) {
    const category = PLATFORM_CATEGORIES[categoryKey];
    
    // Désélectionner tous les comptes actuels
    selectedAccounts = [];
    
    // Sélectionner tous les comptes des plateformes de cette catégorie
    category.platforms.forEach(platformId => {
        const accounts = PLATFORM_ACCOUNTS[platformId];
        accounts.forEach(account => {
            const hasExistingPost = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${account.id}`];
            const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${account.id}`];
            
            // Ajouter seulement si pas déjà programmé
            if (!hasExistingPost && !isScheduled) {
                selectedAccounts.push({
                    platformId: platformId,
                    accountId: account.id,
                    accountName: account.name
                });
            }
        });
    });
    
    renderPlatformSelector();
    updateSelectionInfo();
    showToast(`Catégorie ${category.label} sélectionnée`);
}

// Nouvelle fonction pour toggle un compte individuel
function toggleAccount(platformId, accountId, accountName) {
    const hasExistingPost = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${accountId}`];
    const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[`${platformId}_${accountId}`];
    
    // Ne pas permettre de toggle les comptes avec posts existants ou programmés
    if (hasExistingPost || isScheduled) {
        return;
    }
    
    const index = selectedAccounts.findIndex(acc => acc.platformId === platformId && acc.accountId === accountId);
    if (index === -1) {
        selectedAccounts.push({
            platformId: platformId,
            accountId: accountId,
            accountName: accountName
        });
    } else {
        selectedAccounts.splice(index, 1);
    }
    
    renderPlatformSelector();
    updateSelectionInfo();
}

function updateModalTitle() {
    // Modal title removed from HTML, no longer needed
}

function renderVideoGrid() {
    if (availableBatches.length === 0) {
        const grid = $('#videoGrid');
        grid.innerHTML = '<div class="col-span-4 text-center text-dark-muted py-8">Aucun batch disponible pour ce créneau</div>';
        return;
    }
    
    const batch = availableBatches[currentBatchIndex];
    const grid = $('#videoGrid');
    
    grid.innerHTML = batch.videos.map(video => {
        const isSelected = selectedVideoId === video.id;
        const motionDisplay = video.motion ? `<div class="absolute top-1 left-1 bg-purple-600 text-white text-xs px-2 py-1 rounded-md font-semibold">${video.motion}</div>` : '';
        
        // Vérifier si cette vidéo est déjà utilisée pour les comptes sélectionnés
        const isVideoUsedForSelectedAccounts = selectedAccounts.some(account => {
            return isVideoUsedForAccount(video.id, account.platformId, account.accountId);
        });
        
        const isDisabled = isVideoUsedForSelectedAccounts;
        
        return `
            <div class="bg-gray-800 border border-gray-600 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-primary flex flex-col video-card ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}" data-video-id="${video.id}" style="height: calc(100% - 16px); flex-shrink: 0; aspect-ratio: 9/16;">
                <div class="relative bg-black overflow-hidden flex-1">
                    <video class="w-full h-full object-contain" controls preload="metadata">
                        <source src="${video.url}" type="video/mp4" />
                    </video>
                    ${motionDisplay}
                    ${isDisabled ? '<div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"><span class="text-red-400 font-bold">UTILISÉE</span></div>' : ''}
                </div>
                <div class="p-0" style="height: 32px;">
                    <button class="w-full h-full ${isDisabled ? 'bg-gray-600 cursor-not-allowed' : 'bg-primary hover:bg-primary-600'} text-white text-xs font-medium select-btn ${isSelected ? 'selected' : ''}" 
                            onclick="${isDisabled ? '' : `selectVideo('${video.id}')`}">
                        ${isSelected ? '✓ Sélectionnée' : (isDisabled ? 'Déjà utilisée' : 'Sélectionner')}
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    updateSelectionInfo();
}

function renderDescriptionGrid() {
    if (availableBatches.length === 0) {
        const grid = $('#descriptionGrid');
        grid.innerHTML = '<div class="col-span-3 text-center text-dark-muted py-4">Aucune description disponible</div>';
        return;
    }
    
    const batch = availableBatches[currentBatchIndex];
    const grid = $('#descriptionGrid');
    
    grid.innerHTML = batch.descriptions.map(description => {
        const isSelected = selectedDescriptionId === description.id;
        
        return `
            <div class="bg-gray-800 border border-gray-600 rounded-lg p-3 cursor-pointer transition-all duration-200 hover:border-primary hover:-translate-y-1 description-card ${isSelected ? 'selected' : ''}" 
                 data-description-id="${description.id}"
                 onclick="selectDescription('${description.id}')">
                <div class="font-semibold text-sm mb-2 text-dark-text description-title">${description.title}</div>
                <div class="text-dark-muted leading-relaxed text-xs description-text">${description.text}</div>
            </div>
        `;
    }).join('');
}

function selectVideo(videoId) {
    // Vérifier si cette vidéo est déjà utilisée pour les comptes sélectionnés
    const isVideoUsedForSelectedAccounts = selectedAccounts.some(account => {
        return isVideoUsedForAccount(videoId, account.platformId, account.accountId);
    });
    
    if (isVideoUsedForSelectedAccounts) {
        showToast('Cette vidéo est déjà utilisée pour un des comptes sélectionnés', 'error');
        return;
    }
    
    selectedVideoId = videoId;
    renderVideoGrid();
    updateSelectionInfo();
    showToast('Vidéo sélectionnée');
}

function selectDescription(descriptionId) {
    selectedDescriptionId = descriptionId;
    renderDescriptionGrid();
    updateSelectionInfo();
    showToast('Description sélectionnée');
}

function updateSelectionInfo() {
    const info = $('#selectionInfo');
    if (!selectedVideoId) {
        info.textContent = 'Aucune vidéo sélectionnée';
        return;
    }
    
    const batch = availableBatches[currentBatchIndex];
    const video = batch?.videos.find(v => v.id === selectedVideoId);
    const accountCount = selectedAccounts.length;
    
    if (video && accountCount > 0) {
        const accountNames = selectedAccounts.map(acc => acc.accountName).join(', ');
        info.textContent = `${video.title} → ${accountCount} compte(s): ${accountNames}`;
    } else {
        info.textContent = `${video?.title || 'Vidéo'} sélectionnée`;
    }
    
    // Vérifier si on peut valider automatiquement
    checkAutoValidation();
}

function checkAutoValidation() {
    // Vérifier si on a tout ce qu'il faut pour valider automatiquement
    const hasVideo = !!selectedVideoId;
    const hasAccount = selectedAccounts.length > 0;
    const customDesc = $('#customDescription').value.trim();
    const hasDescription = !!selectedDescriptionId || !!customDesc;
    
    if (hasVideo && hasAccount && hasDescription) {
        // Délai court pour éviter les validations trop rapides
        setTimeout(() => {
            const confirmBtn = $('#confirmSelection');
            if (confirmBtn && !confirmBtn.disabled) {
                confirmBtn.click();
            }
        }, 500);
    }
}

function updateBatchNavigation() {
    if (availableBatches.length === 0) {
        $('#currentBatch').textContent = '0';
        $('#totalBatches').textContent = '0';
        $('#batchVideos').textContent = '0';
        $('#prevBatch').disabled = true;
        $('#nextBatch').disabled = true;
        return;
    }
    
    $('#currentBatch').textContent = currentBatchIndex + 1;
    $('#totalBatches').textContent = availableBatches.length;
    $('#batchVideos').textContent = availableBatches[currentBatchIndex].videos.length;
    
    $('#prevBatch').disabled = currentBatchIndex === 0;
    $('#nextBatch').disabled = currentBatchIndex === availableBatches.length - 1;
}

function changeBatch(direction) {
    if (availableBatches.length === 0) return;
    
    currentBatchIndex += direction;
    if (currentBatchIndex < 0) currentBatchIndex = availableBatches.length - 1;
    if (currentBatchIndex >= availableBatches.length) currentBatchIndex = 0;
    
    renderVideoGrid();
    renderDescriptionGrid();
    updateBatchNavigation();
    
    // Plus d'autoplay après changement de batch
}

function closeModal() {
    $('#videoModal').classList.add('hidden');
    renderTodaySlots();
    renderCalendar();
}

// Event listeners
$('#prevMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

$('#nextMonth').addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

$('#closeModal').addEventListener('click', closeModal);

$('#prevBatch').addEventListener('click', () => changeBatch(-1));
$('#nextBatch').addEventListener('click', () => changeBatch(1));

$('#confirmSelection').addEventListener('click', () => {
    if (!selectedVideoId) {
        showToast('Veuillez sélectionner une vidéo');
        return;
    }
    
    if (selectedAccounts.length === 0) {
        showToast('Veuillez sélectionner au moins un compte');
        return;
    }
    
    // Vérifier si on a une description (prédéfinie ou personnalisée)
    const customDesc = $('#customDescription').value.trim();
    if (!customDesc && !selectedDescriptionId) {
        showToast('Veuillez sélectionner une description ou écrire une description personnalisée');
        return;
    }
    
    if (availableBatches.length === 0) {
        showToast('Aucun batch disponible');
        return;
    }
    
    const batch = availableBatches[currentBatchIndex];
    const video = batch.videos.find(v => v.id === selectedVideoId);
    
    if (!video) {
        showToast('Erreur: vidéo introuvable');
        return;
    }
    
    // Déterminer quelle description utiliser
    let finalDescriptionText, finalDescriptionTitle;
    if (customDesc) {
        finalDescriptionText = customDesc;
        finalDescriptionTitle = 'Description personnalisée';
    } else {
        const description = batch.descriptions.find(d => d.id === selectedDescriptionId);
        if (!description) {
            showToast('Erreur: description introuvable');
            return;
        }
        finalDescriptionText = description.text;
        finalDescriptionTitle = description.title;
    }
    
    // Sauvegarder pour tous les comptes sélectionnés
    if (!scheduledPosts[selectedSlot.dateKey]) {
        scheduledPosts[selectedSlot.dateKey] = {};
    }
    if (!scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot]) {
        scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot] = {};
    }
    
    selectedAccounts.forEach(account => {
        const accountKey = `${account.platformId}_${account.accountId}`;
        // Appliquer la contrainte YouTube: description <= 100 caractères, en respectant les mots
        const descForThisAccount = account.platformId === 'youtube'
            ? trimDescriptionForYouTube(finalDescriptionText, 100)
            : finalDescriptionText;
        scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot][accountKey] = {
            platformId: account.platformId,
            accountId: account.accountId,
            accountName: account.accountName,
            videoId: selectedVideoId,
            videoUrl: video.url,
            batchId: batch.batchId,
            videoTitle: video.title,
            videoMotion: video.motion,
            descriptionId: selectedDescriptionId,
            descriptionTitle: finalDescriptionTitle,
            descriptionText: descForThisAccount,
            customDescription: customDesc
        };
    });
    
    const accountNames = selectedAccounts.map(acc => acc.accountName).join(', ');
    showToast(`Post programmé pour ${accountNames} !`);
    
    // Mettre à jour le bouton de validation
    updateValidateButton();
    
    // Vérifier s'il reste des comptes disponibles pour ce créneau
    const remainingAccounts = [];
    Object.keys(PLATFORM_ACCOUNTS).forEach(platformId => {
        PLATFORM_ACCOUNTS[platformId].forEach(account => {
            const accountKey = `${platformId}_${account.id}`;
            const hasExisting = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[accountKey];
            const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[accountKey];
            
            if (!hasExisting && !isScheduled) {
                remainingAccounts.push({
                    platformId: platformId,
                    accountId: account.id,
                    accountName: account.name
                });
            }
        });
    });
    
    if (remainingAccounts.length > 0) {
        // Reset des sélections pour le prochain round
        selectedAccounts = [];
        selectedVideoId = null;
        selectedDescriptionId = null;
        customDescriptionText = '';
        $('#customDescription').value = '';
        
        // Re-render pour montrer les comptes disponibles
        renderPlatformSelector();
        renderVideoGrid();
        renderDescriptionGrid();
        updateSelectionInfo();
        
        showToast(`${remainingAccounts.length} compte(s) restant(s) disponible(s)`);
    } else {
        // Tous les comptes sont programmés pour ce créneau
        // Passer au créneau suivant
        closeModal();
        goToNextSlot();
    }
});

function getAvailableBatches(dateKey, timeSlot) {
    // Tous les batches sont toujours disponibles - plus d'épuisement par batch
    return SAMPLE_BATCHES || [];
}

function checkIfAllBatchesExhausted() {
    // Plus d'épuisement automatique des batches - toujours disponibles
    return false;
}

// Fonction pour vérifier si une vidéo est déjà utilisée pour un compte spécifique
function isVideoUsedForAccount(videoId, platformId, accountId) {
    // Parcourir tous les posts programmés
    for (const dateKey in scheduledPosts) {
        for (const timeSlot in scheduledPosts[dateKey]) {
            const platformKey = `${platformId}_${accountId}`;
            const post = scheduledPosts[dateKey][timeSlot][platformKey];
            
            if (post && post.videoId === videoId) {
                return true;
            }
        }
    }
    
    return false;
}

function goToNextSlot() {
    const timeSlots = ['matin', 'midi', 'soir'];
    const currentSlotIndex = timeSlots.indexOf(selectedSlot.timeSlot);
    
    let nextDate = new Date(selectedSlot.dateKey);
    let nextSlot;
    
    if (currentSlotIndex < timeSlots.length - 1) {
        // Créneau suivant le même jour
        nextSlot = timeSlots[currentSlotIndex + 1];
    } else {
        // Premier créneau du jour suivant
        nextDate.setDate(nextDate.getDate() + 1);
        nextSlot = 'matin';
    }
    
    const nextDateKey = getDateKey(nextDate);
    
    // Mettre à jour la date courante si on change de jour
    if (nextDate.getDate() !== new Date(selectedSlot.dateKey).getDate()) {
        currentDate = new Date(nextDate);
        calendarState.currentDate = new Date(nextDate);
        renderCalendar();
        renderTodaySlots();
    }
    
    // Ouvrir automatiquement le créneau suivant
    setTimeout(() => {
        // Trouver la première plateforme libre du créneau suivant
        const firstAvailablePlatform = Object.keys(PLATFORMS).find(pId => {
            const hasExisting = existingPosts[nextDateKey]?.[nextSlot]?.[pId];
            const isScheduled = scheduledPosts[nextDateKey]?.[nextSlot]?.[pId];
            return !hasExisting && !isScheduled;
        });
        
        if (firstAvailablePlatform) {
            openVideoModal(nextDateKey, nextSlot, firstAvailablePlatform);
        } else {
            showToast('Aucun créneau libre trouvé pour le créneau suivant');
        }
    }, 300);
}

function markBatchAsUsed(dateKey, timeSlot, batchId) {
    // Cette fonction n'est plus nécessaire car on utilise directement scheduledPosts
    // pour déterminer les batchs utilisés
}

// Cette fonction n'est plus nécessaire avec le nouveau système de sélection multiple
// function findNextUnconfiguredPlatform() { ... }

// Fermer la modal en cliquant à l'extérieur
$('#videoModal').addEventListener('click', (e) => {
    if (e.target === $('#videoModal')) {
        closeModal();
    }
});

// Fonctions pour le récapitulatif
function updateValidateButton() {
    const hasScheduledPosts = Object.keys(scheduledPosts).some(dateKey => 
        Object.keys(scheduledPosts[dateKey]).some(timeSlot => 
            Object.keys(scheduledPosts[dateKey][timeSlot]).length > 0
        )
    );
    
    const validateSection = $('#validateSection');
    if (hasScheduledPosts) {
        validateSection.classList.remove('hidden');
    } else {
        validateSection.classList.add('hidden');
    }
}

function openSummaryModal() {
    renderScheduledPosts();
    renderUnusedBatches();
    $('#summaryModal').classList.remove('hidden');
}

function renderScheduledPosts() {
    const container = $('#scheduledPostsList');
    let html = '';
    
    // Organiser les posts par date
    const postsByDate = {};
    
    Object.keys(scheduledPosts).forEach(dateKey => {
        if (!postsByDate[dateKey]) {
            postsByDate[dateKey] = {};
        }
        
        Object.keys(scheduledPosts[dateKey]).forEach(timeSlot => {
            if (!postsByDate[dateKey][timeSlot]) {
                postsByDate[dateKey][timeSlot] = [];
            }
            
            Object.keys(scheduledPosts[dateKey][timeSlot]).forEach(accountKey => {
                const post = scheduledPosts[dateKey][timeSlot][accountKey];
                // accountKey format: "insta_cmf1890f300phqg0yz50inb4m"
                const platformId = post.platformId; // Utiliser le platformId du post (ex: "insta")
                const platform = PLATFORMS[platformId];
                const batch = SAMPLE_BATCHES ? SAMPLE_BATCHES.find(b => b.batchId === post.batchId) : null;
                const video = batch?.videos.find(v => v.id === post.videoId);
                
                postsByDate[dateKey][timeSlot].push({
                    post,
                    platform,
                    batch,
                    video,
                    platformId: accountKey // Garder la clé complète pour l'UUID
                });
            });
        });
    });
    
    // Générer le HTML par jour
    Object.keys(postsByDate).forEach(dateKey => {
        const date = new Date(dateKey);
        const dateStr = date.toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        html += `
            <div class="bg-gray-800 border border-gray-600 rounded-lg p-4 mb-4">
                <div class="font-semibold text-dark-text mb-3 text-lg">${dateStr}</div>
                
                <div class="space-y-3">`;
        
        // Pour chaque créneau de ce jour
        ['matin', 'midi', 'soir'].forEach(timeSlot => {
            if (postsByDate[dateKey][timeSlot] && postsByDate[dateKey][timeSlot].length > 0) {
                const slotLabel = { matin: 'Matin', midi: 'Midi', soir: 'Soir' }[timeSlot];
                const posts = postsByDate[dateKey][timeSlot];
                
                html += `
                    <div class="flex items-center gap-4 p-3 bg-gray-700 rounded-lg">
                        <div class="flex-shrink-0 w-16 text-center">
                            <div class="text-sm font-medium text-dark-text">${slotLabel}</div>
                        </div>
                        
                        <div class="flex gap-3 flex-wrap">`;
                
                posts.forEach(({ post, platform, batch, video, platformId }) => {
                    // Vérifier que platform existe
                    if (!platform) {
                        console.error('Platform undefined for platformId:', platformId);
                        return;
                    }
                    // Récupérer ou générer l'UUID pour ce post spécifique
                    const postKey = `${dateKey}-${timeSlot}-${platformId}`;
                    if (!postUUIDs[postKey]) {
                        postUUIDs[postKey] = generateUUID();
                    }
                    const postUUID = postUUIDs[postKey];
                    
                    html += `
                        <div class="flex items-center gap-2 bg-gray-600 rounded-lg p-2">
                            <!-- Vidéo miniature avec infos overlay -->
                            <div class="flex-shrink-0">
                                <div class="relative bg-black overflow-hidden rounded" style="width: 200px; aspect-ratio: 9/16;">
                                    ${video ? `<video class="w-full h-full object-cover" preload="metadata">
                                        <source src="${video.url}" type="video/mp4" />
                                    </video>` : '<div class="w-full h-full bg-gray-700 flex items-center justify-center text-xs">❌</div>'}
                                    
                                    <!-- Overlay avec les informations -->
                                    <div class="absolute top-2 left-2 flex flex-col gap-1">
                                        <div class="flex items-center gap-1">
                                            <div class="platform-icon ${platform.color} text-xs">${platform.icon}</div>
                                            <span class="text-xs text-white bg-black bg-opacity-50 px-1 rounded">${platform.label}</span>
                                        </div>
                                        <div class="px-1 py-0.5 bg-primary text-white text-xs rounded">${post.batchId}</div>
                                        <div class="px-1 py-0.5 bg-gray-500 text-white text-xs rounded font-mono" title="UUID: ${postUUID}">
                                            ${postUUID}
                                        </div>
                                    </div>
                                    
                                    <!-- Bouton supprimer -->
                                    <div class="absolute top-2 right-2">
                                        <button class="bg-red-600 hover:bg-red-700 text-white text-xs px-2 py-1 rounded transition-colors"
                                                onclick="removeScheduledPost('${dateKey}', '${timeSlot}', '${platformId}')"
                                                title="Supprimer ce post">
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>`;
                });
                
                html += `
                        </div>
                    </div>`;
            }
        });
        
        html += `
                </div>
            </div>`;
    });
    
    container.innerHTML = html || '<div class="text-center text-dark-muted py-4">Aucun post programmé</div>';
}

// Fonction pour supprimer un post programmé depuis le récapitulatif
function removeScheduledPost(dateKey, timeSlot, accountKey) {
    if (!scheduledPosts[dateKey] || !scheduledPosts[dateKey][timeSlot] || !scheduledPosts[dateKey][timeSlot][accountKey]) {
        showToast('Post introuvable', 'error');
        return;
    }
    
    const post = scheduledPosts[dateKey][timeSlot][accountKey];
    const platformName = PLATFORMS[post.platformId]?.label || 'Plateforme inconnue';
    
    if (confirm(`Êtes-vous sûr de vouloir supprimer ce post pour ${platformName} ?`)) {
        // Supprimer le post
        delete scheduledPosts[dateKey][timeSlot][accountKey];
        
        // Nettoyer les objets vides
        if (Object.keys(scheduledPosts[dateKey][timeSlot]).length === 0) {
            delete scheduledPosts[dateKey][timeSlot];
        }
        if (Object.keys(scheduledPosts[dateKey]).length === 0) {
            delete scheduledPosts[dateKey];
        }
        
        // Supprimer l'UUID associé
        const postKey = `${dateKey}-${timeSlot}-${accountKey}`;
        if (postUUIDs[postKey]) {
            delete postUUIDs[postKey];
        }
        
        // Mettre à jour l'affichage
        renderScheduledPosts();
        renderUnusedBatches();
        updateValidateButton();
        renderTodaySlots();
        renderCalendar();
        
        showToast(`Post supprimé pour ${platformName}`);
    }
}

function renderUnusedBatches() {
    const container = $('#unusedBatchesList');
    const usedBatchIds = new Set();
    
    // Récupérer tous les batchs utilisés
    Object.values(scheduledPosts).forEach(daySchedule => {
        Object.values(daySchedule).forEach(timeSlotData => {
            Object.values(timeSlotData).forEach(platformData => {
                usedBatchIds.add(platformData.batchId);
            });
        });
    });
    
    const unusedBatches = SAMPLE_BATCHES ? SAMPLE_BATCHES.filter(batch => !usedBatchIds.has(batch.batchId)) : [];
    
    let html = '';
    unusedBatches.forEach(batch => {
        html += `
            <div class="bg-gray-800 border border-orange-500 rounded-lg p-3">
                <div class="flex gap-3">
                    <!-- Vidéos miniatures -->
                    <div class="flex gap-1 flex-wrap">
                        ${batch.videos.slice(0, 2).map(video => `
                            <div class="relative bg-black overflow-hidden rounded" style="width: 40px; aspect-ratio: 9/16;">
                                <video class="w-full h-full object-cover" preload="metadata">
                                    <source src="${video.url}" type="video/mp4" />
                                </video>
                            </div>
                        `).join('')}
                        ${batch.videos.length > 2 ? `
                            <div class="relative bg-gray-700 overflow-hidden rounded flex items-center justify-center" style="width: 40px; aspect-ratio: 9/16;">
                                <span class="text-xs text-white">+${batch.videos.length - 2}</span>
                            </div>
                        ` : ''}
                    </div>
                    
                    <!-- Informations -->
                    <div class="flex-1">
                        <div class="font-semibold text-orange-400 mb-1">${batch.batchId}</div>
                        <div class="text-sm text-dark-muted">${batch.title}</div>
                        <div class="text-xs text-orange-300 mt-1">${batch.videos.length} vidéos</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html || '<div class="text-center text-dark-muted py-4">Tous les batchs ont été utilisés ✅</div>';
}

function generateRandomTimeForSlot(dateKey, timeSlot) {
    // Créer une clé unique pour ce créneau
    const cacheKey = `${dateKey}-${timeSlot}`;
    
    // Si on a déjà généré une heure pour ce créneau, la réutiliser
    if (timeSlotCache[cacheKey]) {
        const cachedTime = timeSlotCache[cacheKey];
        const date = new Date(dateKey);
        date.setHours(cachedTime.hour, cachedTime.minute, 0, 0);
        return date.toISOString();
    }
    
    const date = new Date(dateKey);
    let minHour, maxHour;
    
    // Définir les nouveaux créneaux horaires (heure Paris)
    switch(timeSlot) {
        case 'matin':
            minHour = 9;
            maxHour = 12;
            break;
        case 'midi':
            minHour = 13;
            maxHour = 17;
            break;
        case 'soir':
            minHour = 18;
            maxHour = 22;
            break;
        default:
            minHour = 13;
            maxHour = 17;
    }
    
    // Générer heure et minute aléatoires
    const randomHour = Math.floor(Math.random() * (maxHour - minHour)) + minHour;
    const randomMinute = Math.floor(Math.random() * 60);
    
    // Sauvegarder dans le cache
    timeSlotCache[cacheKey] = {
        hour: randomHour,
        minute: randomMinute
    };
    
    // Créer la date avec l'heure générée
    date.setHours(randomHour, randomMinute, 0, 0);
    
    return date.toISOString();
}

async function submitFinalSchedule() {
    try {
        // Convertir scheduledPosts en tableau unique
        const posts = [];
        
        Object.keys(scheduledPosts).forEach(dateKey => {
            Object.keys(scheduledPosts[dateKey]).forEach(timeSlot => {
                Object.keys(scheduledPosts[dateKey][timeSlot]).forEach(accountKey => {
                    const post = scheduledPosts[dateKey][timeSlot][accountKey];
                    
                    // Générer ou récupérer l'UUID pour ce post spécifique
                    const postKey = `${dateKey}-${timeSlot}-${accountKey}`;
                    if (!postUUIDs[postKey]) {
                        postUUIDs[postKey] = generateUUID();
                    }
                    
                    // Déterminer la description finale selon la plateforme
                    let finalDescription = post.descriptionText;
                    
                    // Pour Facebook, Instagram et Twitter, utiliser une description aléatoire de la liste
                    if (post.platformId === 'facebook' || post.platformId === 'insta' || post.platformId === 'twitter') {
                        const randomIndex = Math.floor(Math.random() * RANDOM_DESCRIPTIONS_FB_INSTA.length);
                        finalDescription = RANDOM_DESCRIPTIONS_FB_INSTA[randomIndex];
                        
                        // Pour Twitter, ajouter les hashtags spécifiques
                        if (post.platformId === 'twitter') {
                            finalDescription = finalDescription + '\n\n' + TWITTER_HASHTAGS;
                        }
                    }
                    
                    posts.push({
                        postId: postUUIDs[postKey],
                        scheduled_at: generateRandomTimeForSlot(dateKey, timeSlot),
                        platform: post.platformId,
                        accountId: post.accountId,
                        accountName: post.accountName,
                        date: dateKey,
                        timeSlot: timeSlot,
                        videoId: post.videoId,
                        videoUrl: post.videoUrl,
                        videoTitle: post.videoTitle,
                        videoMotion: post.videoMotion,
                        batchId: post.batchId,
                        descriptionId: post.descriptionId,
                        descriptionTitle: post.descriptionTitle,
                        descriptionText: finalDescription
                    });
                });
            });
        });
        
        const payload = {
            batchMainName: BATCH_MAIN_NAME,
            posts: posts,
            timestamp: new Date().toISOString(),
            totalPosts: posts.length
        };
        
        showToast('Envoi en cours...');
        
        const response = await fetch(CONFIG.url_webhook, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        // Avec mode no-cors, on ne peut pas vérifier response.ok
        // On assume que l'envoi s'est bien passé
        showToast('✅ Programmation envoyée avec succès !');
        
        // Bloquer la modal en mode "envoyé"
        $('#confirmFinalSubmission').disabled = true;
        $('#confirmFinalSubmission').textContent = '✅ Envoyé';
        $('#confirmFinalSubmission').classList.add('bg-green-600');
        $('#cancelSummary').disabled = true;
        $('#closeSummaryModal').disabled = true;
        
        // Afficher un message de confirmation dans la modal
        const summaryHeader = $('#summaryModal').querySelector('h2');
        if (summaryHeader) {
            summaryHeader.textContent = '✅ Programmation envoyée avec succès';
            summaryHeader.classList.add('text-green-400');
        }
        
        // Ajouter un bouton pour fermer et réinitialiser
        const modalFooter = $('#summaryModal').querySelector('.flex.justify-end');
        if (modalFooter && !modalFooter.querySelector('#resetButton')) {
            modalFooter.innerHTML += `
                <button id="resetButton" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg ml-2">
                    Nouvelle programmation
                </button>
            `;
            
            // Ajouter l'event listener pour le reset
            $('#resetButton').addEventListener('click', () => {
                // Réinitialiser les données
                scheduledPosts = {};
                timeSlotCache = {};
                postUUIDs = {};
                
                // Fermer la modal
                $('#summaryModal').classList.add('hidden');
                
                // Réinitialiser les boutons
                $('#confirmFinalSubmission').disabled = false;
                $('#confirmFinalSubmission').textContent = 'Confirmer l\'envoi';
                $('#confirmFinalSubmission').classList.remove('bg-green-600');
                $('#cancelSummary').disabled = false;
                $('#closeSummaryModal').disabled = false;
                
                // Réinitialiser le titre
                if (summaryHeader) {
                    summaryHeader.textContent = 'Récapitulatif de la programmation';
                    summaryHeader.classList.remove('text-green-400');
                }
                
                // Supprimer le bouton reset
                const resetBtn = $('#resetButton');
                if (resetBtn) resetBtn.remove();
                
                updateValidateButton();
                renderCalendar();
                renderTodaySlots();
            });
        }
    } catch (error) {
        console.error('Erreur lors de l\'envoi:', error);
        showToast('❌ Erreur lors de l\'envoi. Vérifiez la console.');
    }
}

// Event listeners pour les nouvelles fonctionnalités
$('#validateSchedule').addEventListener('click', openSummaryModal);
$('#closeSummaryModal').addEventListener('click', () => $('#summaryModal').classList.add('hidden'));
$('#cancelSummary').addEventListener('click', () => $('#summaryModal').classList.add('hidden'));
$('#confirmFinalSubmission').addEventListener('click', submitFinalSchedule);
$('#toggleCustomDescription').addEventListener('click', () => {
    const section = $('#customDescriptionSection');
    const button = $('#toggleCustomDescription');
    
    if (section.classList.contains('hidden')) {
        section.classList.remove('hidden');
        button.style.backgroundColor = '#f59e0b'; // orange-500 active
        button.textContent = '✏️';
    } else {
        section.classList.add('hidden');
        button.style.backgroundColor = '#ea580c'; // orange-600
        button.textContent = '✏️';
    }
});

// Fermer la modal summary en cliquant à l'extérieur
$('#summaryModal').addEventListener('click', (e) => {
    if (e.target === $('#summaryModal')) {
        $('#summaryModal').classList.add('hidden');
    }
});

// Fonction d'exemple pour tester le chargement des posts
function loadExamplePosts() {
    const examplePosts = [
        {
            "id": "cmewqxbxj026qnx0yk041hsqn1",
            "content": "<p>Post déjà publié sur Instagram</p>",
            "publishDate": "2025-08-30T14:00:00.000Z",
            "state": "PUBLISHED",
            "integration": {
                "id": "cmewqxbxj026qnx0yk041hsqn",
                "providerIdentifier": "instagram-standalone",
                "name": "Tressa Sky"
            }
        },
        {
            "id": "cmezknsfc01e3nx0y15283o4b",
            "content": "<p>This is a test</p>",
            "publishDate": "2025-08-31T17:00:00.000Z",
            "state": "QUEUE",
            "integration": {
                "id": "cmewqxbxj026qnx0yk041hsqn",
                "providerIdentifier": "instagram-standalone",
                "name": "Tressa Sky"
            }
        },
        {
            "id": "tiktok123",
            "content": "<p>Post TikTok en attente</p>",
            "publishDate": "2025-08-31T20:00:00.000Z",
            "state": "QUEUE",
            "integration": {
                "id": "tiktok456",
                "providerIdentifier": "tiktok-standalone",
                "name": "Tressa Sky TikTok"
            }
        }
    ];
    
    loadExistingPosts(examplePosts);
    showToast('Posts d\'exemple chargés !');
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    initCalendar();
    
    // Charger automatiquement les posts existants si définis
    if (EXISTING_POSTS && Array.isArray(EXISTING_POSTS)) {
        loadExistingPosts(EXISTING_POSTS);
    }
    
    // Ajouter un bouton pour tester le chargement des posts
    const testButton = document.createElement('button');
    testButton.textContent = '🧪 Charger posts d\'exemple';
    testButton.className = 'bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded text-sm ml-4';
    testButton.onclick = loadExamplePosts;
    
    const monthYearDiv = document.getElementById('monthYear');
    if (monthYearDiv && monthYearDiv.parentNode) {
        monthYearDiv.parentNode.appendChild(testButton);
    }
});

// Gestion de l'autoplay des vidéos
let autoplayEnabled = true;

function playAllVideos() {
    if (!autoplayEnabled) return;
    
    const videos = $$('#videoGrid video');
    videos.forEach(video => {
        video.currentTime = 0;
        video.play().catch(e => {
            console.log('Autoplay prevented for video:', e);
        });
    });
}

function stopAllVideos() {
    const videos = $$('#videoGrid video');
    videos.forEach(video => {
        video.pause();
        video.currentTime = 0;
    });
}

$('#playAllVideos').addEventListener('click', () => {
    const playBtn = $('#playAllVideos');
    
    autoplayEnabled = !autoplayEnabled;
    
    if (autoplayEnabled) {
        playBtn.textContent = '🔊 Autoplay ON';
        playBtn.classList.add('bg-green-600');
        playBtn.classList.remove('bg-red-600');
        playAllVideos();
        showToast('Autoplay activé');
    } else {
        playBtn.textContent = '🔇 Autoplay OFF';
        playBtn.classList.add('bg-red-600');
        playBtn.classList.remove('bg-green-600');
        stopAllVideos();
        showToast('Autoplay désactivé');
    }
});

// Réinitialiser le bouton quand les vidéos se terminent
document.addEventListener('ended', (e) => {
    if (e.target.tagName === 'VIDEO') {
        const videos = $$('#videoGrid video');
        const allEnded = Array.from(videos).every(v => v.ended || v.paused);
        
        if (allEnded && isPlayingAll) {
            const playBtn = $('#playAllVideos');
            playBtn.textContent = '▶️ Lire toutes les vidéos';
            playBtn.classList.remove('playing');
            isPlayingAll = false;
        }
    }
}, true);

// Fonctions globales pour les événements onclick
window.openVideoModal = openVideoModal;
window.selectVideo = selectVideo;
