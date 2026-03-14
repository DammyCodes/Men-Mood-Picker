import { menData } from "./data.js";

const emotionsContainer = document.querySelector('.js-emotion-container');

function getEmotionsArray() {
    let emotionArray = [];
    menData.forEach((man) => {
        for (let emotion of man.emotionTags) {
            if (!emotionArray.includes(emotion)) {
                emotionArray.push(emotion);
            }
        }
        
    })
   return emotionArray
}

function createEmotionHTML() {
    const emotions = getEmotionsArray();
    for (let emotion of emotions) {
        emotionsContainer.innerHTML +=  `
            <p class="emotion">
                <label for="${emotion}">${emotion}</label>
                <input type="radio"
                    id="${emotion}" 
                    name="emotion-radio">
            </p>
        
        `
    } 
}

createEmotionHTML();


