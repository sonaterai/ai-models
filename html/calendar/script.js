// Configuration des plateformes
const PLATFORMS = {
    insta: { label: 'Instagram', icon: 'IG', color: 'insta' },
    tiktok: { label: 'TikTok', icon: 'TT', color: 'tiktok' },
    youtube: { label: 'YouTube', icon: 'YT', color: 'youtube' }
};

// Configuration
const CONFIG = {
    url_webhook: 'https://aiexotic.app.n8n.cloud/webhook-test/4d587022-3c80-4844-a678-e216c764f1e7'
};

const testVideos = "https://storage.googleapis.com/1019uploads/dba91c1d-4568-46a8-a5c4-270ae6f98e2b.mp4";

// Batch main name basé sur la date et heure actuelles
const now = new Date();
// {{ $('setJsonBatch').item.json.mainBatchId }}
const BATCH_MAIN_NAME = "08-31-18h47";

// Posts existants à charger automatiquement (null si aucun)
// {{ JSON.stringify($json.posts) }}
const EXISTING_POSTS = null; // Remplacez par votre array de posts JSON

// Données de test (à remplacer par vos vraies données)
// {{ JSON.stringify($('setJsonBatch').item.json.SAMPLE_BATCHES) }}
const SAMPLE_BATCHES = [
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
let selectedPlatforms = []; // Plateformes sélectionnées dans la modal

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

function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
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
            const isScheduled = scheduledPosts[dateKey]?.[slot]?.[platformId];
            const existingPost = existingPosts[dateKey]?.[slot]?.[platformId];
            
            let classes = `platform-icon ${PLATFORMS[platformId].color}`;
            let clickHandler = `openVideoModal('${dateKey}', '${slot}', '${platformId}')`;
            let title = PLATFORMS[platformId].label;
            
            if (existingPost) {
                if (existingPost.state === 'PUBLISHED') {
                    classes += ' published';
                    clickHandler = `showPostDetails('${dateKey}', '${slot}', '${platformId}')`;
                    title += ' - PUBLIÉ (non modifiable)';
                } else if (existingPost.state === 'QUEUE') {
                    classes += ' queued';
                    title += ' - EN ATTENTE (modifiable)';
                }
            } else if (isScheduled) {
                classes += ' scheduled';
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
                const isScheduled = scheduledPosts[dateKey]?.[slot]?.[platformId];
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
                } else if (isScheduled) {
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
    
    // Initialiser les plateformes sélectionnées (toutes les plateformes libres par défaut)
    selectedPlatforms = Object.keys(PLATFORMS).filter(pId => {
        const hasExisting = existingPosts[dateKey]?.[timeSlot]?.[pId];
        const isScheduled = scheduledPosts[dateKey]?.[timeSlot]?.[pId];
        return !hasExisting && !isScheduled; // Seulement les plateformes libres
    });
    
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
    
    // Démarrer l'autoplay après un court délai
    setTimeout(() => {
        playAllVideos();
    }, 300);
}

function renderPlatformSelector() {
    const selector = $('#platformSelector');
    selector.innerHTML = Object.keys(PLATFORMS).map(platformId => {
        const platform = PLATFORMS[platformId];
        const hasExistingPost = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[platformId];
        const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[platformId];
        const isSelected = selectedPlatforms.includes(platformId);
        
        // Désactiver si déjà programmé ou existant
        const isDisabled = hasExistingPost || isScheduled;
        
        return `
            <div class="platform-toggle ${isSelected ? 'selected' : ''} ${isDisabled ? 'configured' : ''}" 
                 onclick="${isDisabled ? '' : `togglePlatform('${platformId}')`}">
                <div class="platform-icon ${platform.color}">${platform.icon}</div>
                <span>${platform.label}</span>
            </div>
        `;
    }).join('');
}

function togglePlatform(platformId) {
    const hasExistingPost = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[platformId];
    const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[platformId];
    
    // Ne pas permettre de toggle les plateformes avec posts existants ou programmés
    if (hasExistingPost || isScheduled) {
        return;
    }
    
    const index = selectedPlatforms.indexOf(platformId);
    if (index === -1) {
        selectedPlatforms.push(platformId);
    } else {
        selectedPlatforms.splice(index, 1);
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
        
        return `
            <div class="bg-gray-800 border border-gray-600 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-primary flex flex-col video-card ${isSelected ? 'selected' : ''}" data-video-id="${video.id}" style="height: calc(100% - 16px); flex-shrink: 0; aspect-ratio: 9/16;">
                <div class="relative bg-black overflow-hidden flex-1">
                    <video class="w-full h-full object-contain" controls preload="metadata">
                        <source src="${video.url}" type="video/mp4" />
                    </video>
                </div>
                <div class="p-0" style="height: 32px;">
                    <button class="w-full h-full bg-primary hover:bg-primary-600 text-white text-xs font-medium select-btn ${isSelected ? 'selected' : ''}" 
                            onclick="selectVideo('${video.id}')">
                        ${isSelected ? '✓ Sélectionnée' : 'Sélectionner'}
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
    const platformCount = selectedPlatforms.length;
    
    if (video && platformCount > 0) {
        info.textContent = `${video.title} → ${platformCount} plateforme(s)`;
    } else {
        info.textContent = `${video?.title || 'Vidéo'} sélectionnée`;
    }
    
    // Vérifier si on peut valider automatiquement
    checkAutoValidation();
}

function checkAutoValidation() {
    // Vérifier si on a tout ce qu'il faut pour valider automatiquement
    const hasVideo = !!selectedVideoId;
    const hasPlatform = selectedPlatforms.length > 0;
    const customDesc = $('#customDescription').value.trim();
    const hasDescription = !!selectedDescriptionId || !!customDesc;
    
    if (hasVideo && hasPlatform && hasDescription) {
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
    
    // Relancer l'autoplay après changement de batch
    setTimeout(() => {
        playAllVideos();
    }, 200);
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
    
    if (selectedPlatforms.length === 0) {
        showToast('Veuillez sélectionner au moins une plateforme');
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
    
    // Sauvegarder pour toutes les plateformes sélectionnées
    if (!scheduledPosts[selectedSlot.dateKey]) {
        scheduledPosts[selectedSlot.dateKey] = {};
    }
    if (!scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot]) {
        scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot] = {};
    }
    
    selectedPlatforms.forEach(platformId => {
        scheduledPosts[selectedSlot.dateKey][selectedSlot.timeSlot][platformId] = {
            videoId: selectedVideoId,
            videoUrl: video.url,
            batchId: batch.batchId,
            videoTitle: video.title,
            descriptionId: selectedDescriptionId,
            descriptionTitle: finalDescriptionTitle,
            descriptionText: finalDescriptionText,
            customDescription: customDesc
        };
    });
    
    const platformNames = selectedPlatforms.map(id => PLATFORMS[id].label).join(', ');
    showToast(`Post programmé pour ${platformNames} !`);
    
    // Vérifier si tous les batches sont maintenant épuisés
    checkIfAllBatchesExhausted();
    
    // Mettre à jour le bouton de validation
    updateValidateButton();
    
    // Vérifier s'il reste des plateformes disponibles
    const remainingPlatforms = Object.keys(PLATFORMS).filter(pId => {
        const hasExisting = existingPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[pId];
        const isScheduled = scheduledPosts[selectedSlot.dateKey]?.[selectedSlot.timeSlot]?.[pId];
        return !hasExisting && !isScheduled;
    });
    
    if (remainingPlatforms.length > 0) {
        // Auto-sélectionner les plateformes restantes
        selectedPlatforms = remainingPlatforms;
        
        // Reset des sélections pour le prochain round
        selectedVideoId = null;
        selectedDescriptionId = null;
        customDescriptionText = '';
        $('#customDescription').value = '';
        
        // Re-render pour montrer les plateformes disponibles
        renderPlatformSelector();
        renderVideoGrid();
        renderDescriptionGrid();
        updateSelectionInfo();
        
        showToast(`${remainingPlatforms.length} plateforme(s) restante(s) disponible(s)`);
    } else {
        // Toutes les plateformes sont programmées, passer au créneau suivant
        closeModal();
        goToNextSlot();
    }
});

function getAvailableBatches(dateKey, timeSlot) {
    // Récupérer les batchs utilisés dans TOUS les créneaux de TOUTES les dates
    const usedBatchIds = [];
    
    // Parcourir toutes les dates et tous les créneaux
    Object.keys(scheduledPosts).forEach(date => {
        Object.keys(scheduledPosts[date]).forEach(slot => {
            // Ignorer le créneau actuel - on peut réutiliser les batchs du même créneau
            if (!(date === dateKey && slot === timeSlot)) {
                Object.values(scheduledPosts[date][slot]).forEach(platformData => {
                    if (platformData.batchId && !usedBatchIds.includes(platformData.batchId)) {
                        usedBatchIds.push(platformData.batchId);
                    }
                });
            }
        });
    });
    
    return SAMPLE_BATCHES.filter(batch => !usedBatchIds.includes(batch.batchId));
}

function checkIfAllBatchesExhausted() {
    // Vérifier si tous les batches sont épuisés globalement
    const usedBatchIds = [];
    
    Object.keys(scheduledPosts).forEach(date => {
        Object.keys(scheduledPosts[date]).forEach(slot => {
            Object.values(scheduledPosts[date][slot]).forEach(platformData => {
                if (platformData.batchId && !usedBatchIds.includes(platformData.batchId)) {
                    usedBatchIds.push(platformData.batchId);
                }
            });
        });
    });
    
    // Si tous les batches sont utilisés, déclencher la modal de récap
    if (usedBatchIds.length === SAMPLE_BATCHES.length) {
        setTimeout(() => {
            closeModal(); // Fermer la modal vidéo si ouverte
            openSummaryModal(); // Ouvrir la modal de récap
        }, 500);
        return true;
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
            
            Object.keys(scheduledPosts[dateKey][timeSlot]).forEach(platformId => {
                const post = scheduledPosts[dateKey][timeSlot][platformId];
                const platform = PLATFORMS[platformId];
                const batch = SAMPLE_BATCHES.find(b => b.batchId === post.batchId);
                const video = batch?.videos.find(v => v.id === post.videoId);
                
                postsByDate[dateKey][timeSlot].push({
                    post,
                    platform,
                    batch,
                    video,
                    platformId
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
                
                posts.forEach(({ post, platform, batch, video }) => {
                    html += `
                        <div class="flex items-center gap-2 bg-gray-600 rounded-lg p-2">
                            <!-- Vidéo miniature -->
                            <div class="flex-shrink-0">
                                <div class="relative bg-black overflow-hidden rounded" style="width: 200px; aspect-ratio: 9/16;">
                                    ${video ? `<video class="w-full h-full object-cover" preload="metadata">
                                        <source src="${video.url}" type="video/mp4" />
                                    </video>` : '<div class="w-full h-full bg-gray-700 flex items-center justify-center text-xs">❌</div>'}
                                </div>
                            </div>
                            
                            <!-- Platform et batch -->
                            <div class="flex flex-col gap-1">
                                <div class="flex items-center gap-1">
                                    <div class="platform-icon ${platform.color} text-xs">${platform.icon}</div>
                                    <span class="text-xs text-dark-text">${platform.label}</span>
                                </div>
                                <div class="px-1 py-0.5 bg-primary text-white text-xs rounded">${post.batchId}</div>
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
    
    const unusedBatches = SAMPLE_BATCHES.filter(batch => !usedBatchIds.has(batch.batchId));
    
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
    const date = new Date(dateKey);
    let minHour, maxHour;
    
    // Définir les créneaux horaires
    switch(timeSlot) {
        case 'matin':
            minHour = 0;
            maxHour = 8;
            break;
        case 'midi':
            minHour = 8;
            maxHour = 16;
            break;
        case 'soir':
            minHour = 16;
            maxHour = 24;
            break;
        default:
            minHour = 8;
            maxHour = 16;
    }
    
    // Générer heure et minute aléatoires
    const randomHour = Math.floor(Math.random() * (maxHour - minHour)) + minHour;
    const randomMinute = Math.floor(Math.random() * 60);
    
    // Appliquer le décalage de -2h
    const adjustedHour = randomHour - 2;
    
    // Créer la date avec l'heure ajustée
    date.setHours(adjustedHour, randomMinute, 0, 0);
    
    return date.toISOString();
}

async function submitFinalSchedule() {
    try {
        // Convertir scheduledPosts en tableau unique
        const posts = [];
        
        Object.keys(scheduledPosts).forEach(dateKey => {
            Object.keys(scheduledPosts[dateKey]).forEach(timeSlot => {
                Object.keys(scheduledPosts[dateKey][timeSlot]).forEach(platformId => {
                    const post = scheduledPosts[dateKey][timeSlot][platformId];
                    
                    posts.push({
                        scheduled_at: generateRandomTimeForSlot(dateKey, timeSlot),
                        platform: platformId,
                        date: dateKey,
                        timeSlot: timeSlot,
                        videoId: post.videoId,
                        videoUrl: post.videoUrl,
                        videoTitle: post.videoTitle,
                        batchId: post.batchId,
                        descriptionId: post.descriptionId,
                        descriptionTitle: post.descriptionTitle,
                        descriptionText: post.descriptionText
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
        $('#summaryModal').classList.add('hidden');
        // Optionnel: réinitialiser les données
        // scheduledPosts = {};
        // updateValidateButton();
        // renderCalendar();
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
