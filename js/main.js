// function play(){
//     const homeSection = document.getElementById('home-screen');
//     const playGroundSection = document.getElementById('play-ground');

//     homeSection.classList.add('hidden');
//     playGroundSection.classList.remove('hidden');
// }


function play(){
    hideElementById('home-screen');
    showElementById('play-ground');

    continueGame();
}

function continueGame(){
    // step-1: generate a random alphabet
    const alphabet = getRandomAlphabet();
    console.log("your random alphabet ", alphabet);

    // set randomly generated alphabet to the screen 
    const currentAlphabetElement = document.getElementById('current-alphabet');
    currentAlphabetElement.innerText = alphabet;

    // set background color
    setBackgroundColorById(alphabet);
    
}