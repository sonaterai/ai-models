// === CONFIGURATION ===
const BUCKET_NAME = 'n8n-aimodel';
const USE_PUBLIC_URL = true; // true = URLs publiques, false = URLs signées

// === RÉCUPÉRATION DES DONNÉES ===
// Accès correct aux données depuis storageObjects
const allBatchFiles = $input.first().json.storageObjects;

// === IDENTIFICATION DU BATCH LE PLUS ANCIEN ===
// Extraire tous les batches uniques et trouver le plus ancien
const batchesInfo = {};

allBatchFiles.forEach(file => {
  const fileName = file.name || '';
  const batchMatch = fileName.match(/aimodel-batch\/naya-batch\/(\d{2}-\d{2}-\d{2}h\d{2})\//);
  
  if (batchMatch) {
    const batchId = batchMatch[1];
    const timeCreated = new Date(file.timeCreated);
    
    if (!batchesInfo[batchId] || timeCreated < batchesInfo[batchId].timeCreated) {
      batchesInfo[batchId] = {
        batchId: batchId,
        timeCreated: timeCreated,
        files: []
      };
    }
  }
});

// Trouver le batch le plus ancien
let oldestBatch = null;
let oldestTime = null;

Object.values(batchesInfo).forEach(batch => {
  if (!oldestTime || batch.timeCreated < oldestTime) {
    oldestTime = batch.timeCreated;
    oldestBatch = batch;
  }
});

if (!oldestBatch) {
  throw new Error('Aucun batch trouvé dans les données');
}

const batchId = oldestBatch.batchId;

// === FILTRAGE DES FICHIERS DU BATCH LE PLUS ANCIEN ===
const batchFiles = allBatchFiles.filter(file => {
  const fileName = file.name || '';
  return fileName.includes(`aimodel-batch/naya-batch/${batchId}/`);
});

// === PARSING DU JSON SOCIAL ===
// Extraire et parser tous les fichiers -social.json du batch sélectionné
let socialData = [];
let socialFiles = [];

// D'abord, identifier tous les fichiers -social.json du batch
batchFiles.forEach(file => {
  const fileName = file.name || '';
  
  if (fileName.endsWith('-social.json')) {
    const fileNameOnly = fileName.split('/').pop();
    const postMatch = fileNameOnly.match(/^(\d+-\d+-\d+)-social\.json$/);
    
    if (postMatch) {
      const postId = postMatch[1];
      socialFiles.push({
        postId: postId,
        fileName: fileName,
        fileData: file
      });
    }
  }
});

// Récupérer le contenu des fichiers -social.json via requêtes HTTP GET
for (const socialFile of socialFiles) {

    // Construire l'URL publique du fichier -social.json
    const socialUrl = `https://storage.googleapis.com/${BUCKET_NAME}/${socialFile.fileName}`;
    
    // Faire une requête GET pour récupérer le contenu avec this.helpers.httpRequest
    const response = await this.helpers.httpRequest({
      method: 'GET',
      url: socialUrl,
      json: true
    });
    
    // Le contenu est un tableau, prendre le premier élément
    const content = Array.isArray(response) ? response[0] : response;
    
    // Extraire uniquement description_soft et description_hot
    socialData.push({
      postIdentifier: socialFile.postId,
      description_soft: content.description_soft || '',
      description_hot: content.description_hot || ''
    });
    
    console.log(`✅ Récupéré social data pour ${socialFile.postId}`);

}

// === PARSING DU JSON PROMPT VIDEO ===
// Récupérer et parser le fichier prompt_video.json du batch sélectionné
let motionData = [];

// Chercher le fichier prompt_video.json dans le batch
const promptVideoFile = batchFiles.find(file => {
  const fileName = file.name || '';
  return fileName.endsWith('prompt_video.json');
});

if (promptVideoFile) {
  try {
    // Construire l'URL publique du fichier prompt_video.json
    const promptVideoUrl = `https://storage.googleapis.com/${BUCKET_NAME}/${promptVideoFile.name}`;
    
    // Faire une requête GET pour récupérer le contenu
    const response = await this.helpers.httpRequest({
      method: 'GET',
      url: promptVideoUrl,
      json: true
    });
    
    // Le contenu est un tableau d'objets avec index, prompt et motion
    motionData = Array.isArray(response) ? response : [];
    
    console.log(`✅ Récupéré motion data: ${motionData.length} entrées`);
  } catch (error) {
    console.warn(`⚠️ Erreur lors de la récupération du prompt_video.json: ${error.message}`);
  }
}

// Si toujours aucune donnée sociale, créer des données par défaut basées sur les fichiers trouvés
if (socialData.length === 0 && socialFiles.length > 0) {
  console.warn('Aucun contenu social trouvé, création de données par défaut');
  socialFiles.forEach(socialFile => {
    socialData.push({
      postIdentifier: socialFile.postId,
      description_hot: `🔥 Contenu captivant pour ${socialFile.postId} #hot #viral`,
      description_soft: `✨ Approche douce et élégante pour ${socialFile.postId} #soft #lifestyle`
    });
  });
}

// Fallback final si aucun fichier social n'est trouvé
if (socialData.length === 0) {
  console.warn('Aucune donnée sociale trouvée du tout, utilisation de données par défaut');
  socialData = [{}]; // Données par défaut vides
}

// === GROUPER LES VIDÉOS PAR POST ===
// Pattern générique : X-YYYYYYYYYYY-ZZ-[hot|soft]-gen-N-final.mp4
// où X-YYYYYYYYYYY-ZZ est l'identifiant unique du post
const videosByPost = {};
const postToSocialIndex = {}; // Mapper les posts aux index du social.json

batchFiles.forEach(file => {
  const fileName = file.name;
  
  // Extraire uniquement les fichiers .mp4
  if (!fileName.endsWith('.mp4')) return;
  
  // Parser le nom du fichier
  const fileNameOnly = fileName.split('/').pop();
  
  // Extraire l'identifiant unique du post (les 3 premiers segments)
  // Format: X-YYYYYYYYYYY-ZZ où X est le numéro de post
  const segments = fileNameOnly.split('-');
  if (segments.length < 3) return;
  
  // L'identifiant unique du post
  const postId = `${segments[0]}-${segments[1]}-${segments[2]}`;
  const postNumber = segments[0]; // Le premier nombre est le numéro de post
  const indexInBatch = segments[2]; // Le troisième segment (02, 03, etc.)
  
  // Mapper le post à ses données sociales
  // Chercher les données sociales correspondant à ce postId
  if (!postToSocialIndex[postId]) {
    const socialIndex = socialData.findIndex(item => 
      item.postIdentifier === postId
    );
    postToSocialIndex[postId] = socialIndex >= 0 ? socialIndex : -1;
  }
  
  if (!videosByPost[postId]) {
    videosByPost[postId] = {
      postNumber: postNumber,
      videos: [],
      indexInBatch: indexInBatch
    };
  }
  
  // Créer l'URL publique ou signée
  let videoUrl;
  if (USE_PUBLIC_URL) {
    // URL publique Google Cloud Storage
    videoUrl = `https://storage.googleapis.com/${BUCKET_NAME}/${fileName}`;
  } else {
    // Pour les URLs signées, vous devrez utiliser un autre node GCS
    videoUrl = `https://storage.googleapis.com/${BUCKET_NAME}/${fileName}`;
  }
  
  // Extraire le type (hot/soft) et le numéro de génération si présents
  let videoType = 'default';
  let genNumber = '1';
  
  // Chercher "hot" ou "soft" dans le nom
  if (fileNameOnly.includes('-hot-')) {
    videoType = 'hot';
  } else if (fileNameOnly.includes('-soft-')) {
    videoType = 'soft';
  }
  
  // Extraire le numéro de génération
  const genMatch = fileNameOnly.match(/gen-(\d+)/);
  if (genMatch) {
    genNumber = genMatch[1];
  }
  
  // Chercher le motion correspondant dans motionData
  let motion = null;
  if (motionData.length > 0) {
    // Le nom de fichier commence par l'index (ex: "0-89747069398689-02")
    // On cherche dans motionData un index qui commence par cette même séquence
    const motionEntry = motionData.find(entry => {
      if (!entry.index) return false;
      // Extraire les 3 premiers segments de l'index du motion data
      const motionIndexParts = entry.index.split('-');
      if (motionIndexParts.length < 3) return false;
      const motionPrefix = `${motionIndexParts[0]}-${motionIndexParts[1]}-${motionIndexParts[2]}`;
      return postId === motionPrefix;
    });
    
    if (motionEntry) {
      motion = motionEntry.motion;
    }
  }
  
  videosByPost[postId].videos.push({
    id: `v${postNumber}_${indexInBatch}_${videoType}_gen${genNumber}`,
    url: videoUrl,
    fileName: fileNameOnly,
    type: videoType,
    generation: genNumber,
    motion: motion
  });
});

// === CONSTRUIRE LA STRUCTURE FINALE ===
const posts = Object.entries(videosByPost).map(([postId, postData]) => {
  const socialIndex = postToSocialIndex[postId];
  const socialItem = socialIndex >= 0 ? socialData[socialIndex] : {}; // Utiliser objet vide si pas trouvé
  
  // Trier les vidéos par type puis par génération
  const sortedVideos = postData.videos.sort((a, b) => {
    // D'abord par type (hot avant soft)
    if (a.type !== b.type) {
      return a.type === 'hot' ? -1 : 1;
    }
    // Ensuite par numéro de génération
    return parseInt(a.generation) - parseInt(b.generation);
  });
  
  // Construire les descriptions basées sur ce qui est disponible dans socialItem
  const descriptions = [];
  
  // Ajouter description hot si elle existe
  if (socialItem.description_hot) {
    descriptions.push({
      id: `d${postData.postNumber}_hot`,
      title: "hot",
      text: socialItem.description_hot
    });
  }
  
  // Ajouter description soft si elle existe
  if (socialItem.description_soft) {
    descriptions.push({
      id: `d${postData.postNumber}_soft`,
      title: "soft",
      text: socialItem.description_soft
    });
  }
  
  // Si aucune description n'est trouvée, ajouter des descriptions par défaut
  if (descriptions.length === 0) {
    descriptions.push(
      {
        id: `d${postData.postNumber}_hot`,
        title: "hot",
        text: "🔥 Contenu captivant #hot #viral"
      },
      {
        id: `d${postData.postNumber}_soft`,
        title: "soft",
        text: "✨ Approche douce et élégante #soft #lifestyle"
      }
    );
  }
  
  // Construire l'objet post
  const post = {
    postId: `post-${postData.postNumber}`,
    postIdentifier: postId, // Garder l'identifiant complet pour référence
    title: `Post ${postData.postNumber}`,
    videos: sortedVideos.map(v => ({
      id: v.id,
      url: v.url,
      type: v.type,
      motion: v.motion
    })),
    descriptions: descriptions
  };
  
  // Ajouter les commentaires s'ils existent
  if (socialItem.comment_hot || socialItem.comment_soft) {
    post.comments = {
      hot: socialItem.comment_hot || "",
      soft: socialItem.comment_soft || ""
    };
  }
  
  return post;
});

// === STRUCTURE FINALE - FORMAT SAMPLE_BATCHES AVEC SOUS-BATCHES ===
// Créer un batch séparé pour chaque post (sous-batch)
const SAMPLE_BATCHES = [];
let globalVideoCounter = 1;
let globalDescCounter = 1;

posts.forEach((post, postIndex) => {
  // Construire les vidéos pour ce post spécifique
  const postVideos = post.videos.map(video => ({
    id: `v${globalVideoCounter++}`,
    url: video.url,
    title: `Vidéo ${globalVideoCounter - 1}`,
    motion: video.motion
  }));

  // Construire les descriptions pour ce post spécifique
  const postDescriptions = post.descriptions.map(desc => ({
    id: `d${globalDescCounter++}`,
    title: desc.title === 'hot' ? 'Hot' : desc.title === 'soft' ? 'Soft' : desc.title,
    text: desc.text
  }));

  // Si pas de descriptions pour ce post, ajouter des descriptions par défaut
  if (postDescriptions.length === 0) {
    postDescriptions.push(
      {
        id: `d${globalDescCounter++}`,
        title: "Hot",
        text: "🔥 Contenu sensuel et captivant qui attire l'attention ! Cette transformation va vous surprendre 💫 #hot #viral"
      },
      {
        id: `d${globalDescCounter++}`,
        title: "Soft",
        text: "✨ Découvrez cette technique douce mais efficace. Parfait pour une approche subtile et élégante 🌸 #soft #lifestyle"
      }
    );
  }

  // Créer un batch pour ce post
  const batch = {
    batchId: `${post.postIdentifier}`,
    title: `Batch ${post.postIdentifier}`,
    videos: postVideos,
    descriptions: postDescriptions
  };

  SAMPLE_BATCHES.push(batch);
});

// Si aucun post trouvé, créer un batch par défaut
if (SAMPLE_BATCHES.length === 0) {
  SAMPLE_BATCHES.push({
    batchId: `${batchId}`,
    title: `Batch ${batchId}`,
    videos: [
      { id: "v1", url: "https://storage.googleapis.com/1019uploads/dba91c1d-4568-46a8-a5c4-270ae6f98e2b.mp4", title: "Vidéo 1" }
    ],
    descriptions: [
      {
        id: "d1",
        title: "Hot",
        text: "🔥 Contenu sensuel et captivant qui attire l'attention ! Cette transformation va vous surprendre 💫 #hot #viral"
      },
      {
        id: "d2",
        title: "Soft",
        text: "✨ Découvrez cette technique douce mais efficace. Parfait pour une approche subtile et élégante 🌸 #soft #lifestyle"
      }
    ]
  });
}

// Retourner le résultat au format demandé
return {
  SAMPLE_BATCHES: SAMPLE_BATCHES,
  mainBatchId: batchId
};