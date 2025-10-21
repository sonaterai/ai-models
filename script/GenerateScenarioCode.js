// Nombre de générations par scène
const NUM_GENERATIONS = 5;

// Créer un array pour stocker les objets de génération
const generationItems = [];

let seed = 0;
let index = 0;
let pre_prompt = "";
let full_prompt = "";
let dynamic_dir_name = "";

for (const item of $input.first().json.output.scenes) {

  pre_prompt = "A skinny teen girl with four breasts very huge overflowing which spill out of. with a tiny, snatched waist and an ultra-flat, toned abdomen—athletic hourglass proportions with thick sculpted thighs with big thick thigh, and a big rouded butt. Wink face, pretty eyes.She has long brunette hair, middle part, blunt ends. With a perfect smooth and tanned skin. close-up view, torso focus;";
  
  // Déterminer le pré-prompt selon présence de selfie
  if (item.selfie) {
    pre_prompt += "{__naya-positions/mirroir-selfie__ | __naya-positions/self-selfie__}";
  } else {
    pre_prompt += "{ __naya-positions/standing__ |__naya-positions/arms-behind-back__}";
  }

  if($('When Executed by Another Workflow').first().json.softMode == false){
    pre_prompt = pre_prompt + " { |__naya-main-prompt/clothes-sexy__} "
  }else{
    pre_prompt = pre_prompt + " __naya-main-prompt/clothes-insta__ ."
  }

  full_prompt = pre_prompt + item.prompt_1st_frame;

  // Générer plusieurs variantes pour chaque scène avec different seed
  for (let i = 0; i < NUM_GENERATIONS; i++) {

    seed = Math.floor(Math.random() * 100000000000000);

    
    dynamic_dir_name = $('When Executed by Another Workflow').first().json.batchId;
    dynamic_dir_name += '/'+index+'-'+seed;
    generationItems.push({
      imageIndex: index,
      variationIndex: i,
      seed: seed,
      talk: $('When Executed by Another Workflow').first().json.talkOnly,
      prompt: full_prompt,
      filename: '/images/output/done/'+index+'-'+seed+'-01-base.png',
      filenameFinal: '/images/output/final/'+dynamic_dir_name+'-02-final.png'
    });
  }

  index++;
  
}

return { generationItems };
