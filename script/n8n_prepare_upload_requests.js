// Nœud 1: Préparer les requêtes d'upload pour les fichiers uniques
// Récupérer toutes les entrées
const items = $input.all();

// Récupération et traitement des posts (même logique que le script principal)
let allPosts = [];

items.forEach(item => {
  // Essaye d'abord la structure avec response
  if (item?.json?.response?.[0]?.body?.posts) {
    allPosts.push(...item.json.response[0].body.posts);
  }
  // Sinon essaye la structure directe
  else if (item?.json?.posts?.posts) {
    allPosts.push(...item.json.posts.posts);
  }
  // Ou encore plus simple
  else if (item?.json?.posts && Array.isArray(item.json.posts)) {
    allPosts.push(...item.json.posts);
  }
});

// Extraire les videoUrl uniques avec leurs métadonnées
const uniqueVideos = new Map();

allPosts.forEach((post, index) => {
  if (post.videoUrl) {
    // Utiliser le postId UUID unique
    const postId = post.postId || `fallback_${index}`;
    
    // Si cette videoUrl n'existe pas encore, l'ajouter
    if (!uniqueVideos.has(post.videoUrl)) {
      uniqueVideos.set(post.videoUrl, {
        videoUrl: post.videoUrl,
        videoId: post.videoId || `video_${index}`,
        videoTitle: post.videoTitle || `Video ${index}`,
        // Ajouter d'autres métadonnées utiles pour l'upload
        originalPost: {
          postId: post.postId,
          batchId: post.batchId,
          platform: post.platform,
          scheduled_at: post.scheduled_at
        },
        // Compteur pour savoir combien de posts utilisent cette vidéo
        usageCount: 1,
        // Liste des posts qui utilisent cette vidéo (UUID uniques)
        usedByPosts: [postId]
      });
    } else {
      // Si elle existe déjà, incrémenter le compteur
      const existing = uniqueVideos.get(post.videoUrl);
      existing.usageCount++;
      existing.usedByPosts.push(postId);
    }
  }
});

// Convertir en tableau pour les requêtes d'upload
const uploadRequests = Array.from(uniqueVideos.values()).map((video, requestIndex) => ({
  // ID unique pour cette requête
  requestId: `upload_${requestIndex}_${Date.now()}`,
  
  // Informations du fichier à uploader
  file: {
    url: video.videoUrl,
    originalName: video.videoTitle || `video_${requestIndex}`,
    type: "video" // ou déterminer automatiquement selon l'extension
  },
  
  // Métadonnées pour référence
  metadata: {
    videoId: video.videoId,
    videoTitle: video.videoTitle,
    usageCount: video.usageCount,
    usedByPosts: video.usedByPosts,
    originalPost: video.originalPost
  },
  
  // Paramètres pour l'API d'upload (à adapter selon votre API)
  uploadParams: {
    // Exemple de paramètres - à adapter selon votre API
    generateThumbnail: true,
    quality: "high",
    // Ajouter d'autres paramètres nécessaires
  }
}));

// Statistiques pour debug
const stats = {
  totalPosts: allPosts.length,
  postsWithVideo: allPosts.filter(p => p.videoUrl).length,
  uniqueVideos: uniqueVideos.size,
  uploadRequestsGenerated: uploadRequests.length
};

// Retourner les requêtes d'upload
return uploadRequests.map((request, index) => ({
  json: {
    ...request,
    // Ajouter les stats seulement au premier élément pour debug
    ...(index === 0 ? { stats } : {})
  }
}));
