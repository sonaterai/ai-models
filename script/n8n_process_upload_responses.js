// Nœud 2: Traiter les réponses d'upload et créer le mapping postId -> imageData
// Ce nœud reçoit les réponses d'upload et les formate pour le nœud final

// Récupérer la réponse d'upload actuelle
const uploadResponse = $input.first().json;

// Récupérer les métadonnées de la requête originale depuis le nœud précédent
const originalRequest = $('Loop Over Items').first().json;

// Extraire les données de l'upload
const imageData = {
  id: uploadResponse.id,
  path: uploadResponse.path,
  alt: uploadResponse.alt || null,
  thumbnail: uploadResponse.thumbnail || null,
  thumbnailTimestamp: null
};

// Récupérer les postIds qui utilisent cette vidéo
const usedByPosts = originalRequest.metadata.usedByPosts || [];
const requestId = originalRequest.requestId;

// Créer une sortie pour chaque postId qui utilise cette vidéo
const output = usedByPosts.map(postId => ({
  postId: postId,
  imageData: imageData,
  requestId: requestId,
  videoUrl: originalRequest.file.url
}));

// Retourner les mappings postId -> imageData
return output.map(item => ({ json: item }));