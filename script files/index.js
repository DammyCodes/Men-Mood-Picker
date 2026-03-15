import { menData } from "./data.js";

const emotionsContainer = document.querySelector('.js-emotion-container');
const gifOnlyOption = document.querySelector('input[type="checkbox"');
const imageBtn = document.getElementById('img-btn');
const modalCard = document.querySelector('.js-modal')
const modalInner = document.querySelector('.modal-inner');
const modalBtn = document.querySelector('.modal-btn');


/* EVENTS */
renderEmotionHTML();

emotionsContainer.addEventListener('change', highlightCheckedOption);

modalBtn.addEventListener('click', () => {
    modalCard.style.display = 'none'
})

imageBtn.addEventListener('click', getImage);

/* FUNCTIONS */

function getImage() {
    const object = getSingleObject();
    let imageHTML = ``
    imageHTML += `
         <img src="images/${object.image}" alt="${object.alt}}">
    `
   modalInner.innerHTML = imageHTML;
   modalCard.style.display = 'flex'
}


function getSingleObject() {
    const objectArray = getMatchingArray()
       if (objectArray.length === 1) {
            return objectArray[0]
        } 
        else {
            const randomPosition = Math.floor(Math.random() * objectArray.length);
            return objectArray[randomPosition]
        }
}


function getMatchingArray() {
    if (document.querySelector('input[type="radio"]:checked')) {
        const selectedEmotion = document.querySelector('input[type="radio"]:checked').value;
        const isGif = gifOnlyOption.checked;

        const matchingArray = menData.filter((man) => {

            if (isGif) {
                return man.emotionTags.includes(selectedEmotion) && man.isGif 
            }
            else if (!isGif) {
                return man.emotionTags.includes(selectedEmotion) && !man.isGif 
            }
        })
        return matchingArray;
    } 
}


function renderEmotionHTML() {
    const emotions = getEmotionsArray();
    let emotionsHTML = ``
    for (let emotion of emotions) {
        emotionsHTML +=  `

            <p class="emotion">
                <label for="${emotion}">${emotion}</label>
                <input type="radio"
                    id="${emotion}" 
                    value="${emotion}"
                    name="emotion-radio">
            </p>
        
        `
    }
    emotionsContainer.innerHTML = emotionsHTML;
}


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


function highlightCheckedOption(e) {
    const emotionOption = document.getElementById(e.target.id).parentElement;

    const allEmotionOptions = document.getElementsByClassName('emotion');

    for (let emotionOption of allEmotionOptions) {
        emotionOption.classList.remove('highlight');
    }
    
    emotionOption.classList.add('highlight'); 
}












