function playLowC() {
    const selectEl = document.querySelector("select");
    const folderName = selectEl.value;
    console.log(folderName);

    //create a variable called "audio" and put the element matching the selector into the variable:
    const audio = document.querySelector("audio");
    //assign the src attribute the the file located 
    audioEl.src = "scales/" + folderName + "C_low.mp3";
    //actually play the audio
    audioEl.play();
}

function playD() {
    const audio = document.querySelector("audio");
    audio.src = "scales/scale4/D.mp3";
    audio.play();
}

function playE() {
    const audio = document.querySelector("audio");
    audio.src = "scales/scale4/E.mp3";
    audio.play();
}

function playF() {
    const audio = document.querySelector("audio");
    audio.src = "scales/scale4/F.mp3";
    audio.play();
}

function playG() {
    const audio = document.querySelector("audio");
    audio.src = "scales/scale4/G.mp3";
    audio.play();
}

function playG() {
    const audio = document.querySelector("audio");
    audio.src = "scales/scale4/A.mp3";
    audio.play();
}