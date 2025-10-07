// function play(){
//     const homeSection = document.getElementById('home-screen');
//     const playGroundSection = document.getElementById('play-ground');

//     homeSection.classList.add('hidden');
//     playGroundSection.classList.remove('hidden');
// }


function play(){
    hideElementById('home-screen');
    hideElementById('score');
    showElementById('play-ground');

    // reset score and life
    setTextElementValueById('current-life', 5);
    setTextElementValueById('current-score', 0);


    continueGame();
}

function continueGame(){
    // step-1: generate a random alphabet
    const alphabet = getRandomAlphabet();
    // console.log("your random alphabet ", alphabet);

    // set randomly generated alphabet to the screen 
    const currentAlphabetElement = document.getElementById('current-alphabet');
    currentAlphabetElement.innerText = alphabet;

    // set background color
    setBackgroundColorById(alphabet);   
}

function handleKeyboardButtonPress(event){
    const playerPressed = event.key;
    // console.log('player pressed', playerPressed);

    // stop the game if pressed 'Esc'
    if(playerPressed === 'Escape'){
        gameOver();
    }

    // get the expected to press
    const currentAlphabetElement = document.getElementById('current-alphabet');
    const currentAlphabet = currentAlphabetElement.innerText;
    const expectedAlphabet = currentAlphabet.toLocaleLowerCase();
    console.log(playerPressed, expectedAlphabet);
    
    // check matched or not
    if(playerPressed === expectedAlphabet){
        // console.log('You get a point');
        const currentScore = getTextElementValueById('current-score');
        const updatedScore = currentScore + 1;
        setTextElementValueById('current-score', updatedScore);

        removeBackgroundColorById(expectedAlphabet);
        continueGame();
    }
    else {
        // console.log('You missed');
        // 1. get the current life number
        // const currentLifeElement = document.getElementById('current-life');
        // const currentLife = parseInt(currentLifeElement.innerText);

        // // 2. reduce the life count
        // const newLife = currentLife - 1;

        // // 3. display the updated life count
        // currentLifeElement.innerText = newLife; 

        const currentLife = getTextElementValueById('current-life');
        const updatedLife = currentLife - 1;
        setTextElementValueById('current-life', updatedLife);

        if(updatedLife === 0){
            gameOver();
        }
    }
}

// capture handleKeyboardButtonPress
document.addEventListener('keyup', handleKeyboardButtonPress);

function gameOver(){
    hideElementById('play-ground');
    showElementById('score');

    const finalScore = getTextElementValueById('current-score');
    // console.log(finalScore);
    setTextElementValueById('final-score', finalScore);

    // clear the last selected alphabet highlight
    const currentAlphabet = getElementTextById('current-alphabet');
    removeBackgroundColorById(currentAlphabet);
}




/** Note This Project:
 * javascript event handler for keyboard button press
 https://developer.mozilla.org/en-US/docs/Web/API/Element/keypress_event
 * 
 * 
 * 
 * 07:00am - 10:00am
 * 
 * */ 