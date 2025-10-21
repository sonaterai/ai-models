// Nœud 3: Préparer les posts avec les données images uploadées
// Ce nœud combine les posts originaux avec les données images reçues

// Récupérer les données avec les bonnes variables n8n
const uploadImageDatas = $input.first().json.uploadImageDatas;
const allPosts = $('set posts raw').first().json.posts.posts;

// Créer un Map pour un accès rapide aux imageData par postId
const imageDataByPostId = new Map();
uploadImageDatas.forEach(upload => {
  imageDataByPostId.set(upload.postId, upload.imageData);
});

// Les IDs des comptes sont maintenant récupérés directement depuis les posts
// Plus besoin de configuration hardcodée ici

// Regrouper les posts par date
const postsByDate = {};

allPosts.forEach(post => {
  const dateKey = post.scheduled_at || post.date;
  
  if (!postsByDate[dateKey]) {
    postsByDate[dateKey] = [];
  }
  
  postsByDate[dateKey].push(post);
});

// Formater la sortie avec les bonnes données images
const output = [];

Object.entries(postsByDate).forEach(([date, posts]) => {
  const groupId = `group_${date.replace(/[^0-9]/g, '_')}_${Date.now()}`;
  
  // Détermine le type basé sur la date
  const postDate = new Date(date);
  const now = new Date();
  const diffHours = (postDate - now) / (1000 * 60 * 60);
  
  let type = "schedule";

  /*
  if (diffHours < 0) {
    type = "draft";
  } else if (diffHours < 1) {
    type = "now";
  }
  */
  
  const dateGroup = {
    type: type,
    date: date,
    shortLink: false,
    tags: [],
    posts: posts.map(post => {
      // Utiliser directement l'accountId du post (nouveau système)
      const accountId = post.accountId;
      
      if (!accountId) {
        console.warn('Post sans accountId:', post);
        return null;
      }
      
      // Construire l'objet image avec les vraies données basées sur postId
      let imageArray = [];
      
      if (post.postId && imageDataByPostId.has(post.postId)) {
        // Récupérer les données image depuis le map par postId
        const imageData = imageDataByPostId.get(post.postId);
        
        imageArray = [{
          id: imageData.id,
          path: imageData.path
        }];
      } else if (post.videoUrl) {
        // Fallback si pas de données d'upload pour ce postId
        imageArray = [{
          id: `fallback_${post.videoId || Date.now()}`,
          path: post.videoUrl
        }];
      }
      
      return {
        integration: {
          id: accountId
        },
        value: [
          {
            content: post.descriptionText || "",
            ...(imageArray.length > 0 ? { image: imageArray } : {})
          }
        ],
        group: groupId,
        shortLink: false,
        ...(post.platform === 'insta' ? {
          settings: {
            post_type: "post",
            collaborators: []
          }
        } : {}),
        ...(post.platform === 'tiktok' ? {
          settings: {
            privacy_level: "PUBLIC_TO_EVERYONE",
            content_posting_method: "DIRECT_POST",
            autoAddMusic: "no",
            comment: true,
            duet: true,
            stitch: true,
            video_made_with_ai: false,
            disclose: false,
            brand_organic_toggle: false,
            brand_content_toggle: false
          }
        } : {}),
        ...(post.platform === 'youtube' ? {
          settings: {
            title: post.descriptionText || "",
            type: "public"
          }
        } : {}),
        ...(post.platform === 'twitter' ? {
          settings: {
            who_can_reply_post: "everyone",
            community: "",
            active_thread_finisher: false,
            thread_finisher: ""
          }
        } : {}),
        ...(post.platform === 'facebook' ? {
          settings: {}
        } : {})
      };
    }).filter(post => post !== null)
  };
  
  output.push(dateGroup);
});

// Retourner le résultat formaté
return output.map(item => ({ json: item }));
