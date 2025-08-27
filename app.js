//array with links to the guitar chord pictures
const chordList = [
  // Major chords
  { name: "A", image: chrome.runtime.getURL("images/a_chord.jpg") },
  { name: "Bb", image: chrome.runtime.getURL("images/bb_chord.jpg") },
  { name: "B", image: chrome.runtime.getURL("images/b_chord.jpg") },
  { name: "C", image: chrome.runtime.getURL("images/c_chord.jpg") },
  { name: "D", image: chrome.runtime.getURL("images/d_chord.jpg") },
  { name: "E", image: chrome.runtime.getURL("images/e_chord.jpg") },
  { name: "F", image: chrome.runtime.getURL("images/f_chord.jpg") },
  { name: "G", image: chrome.runtime.getURL("images/g_chord.jpg") },

  // Minor chords (include Bm, Dm)
  { name: "Am", image: chrome.runtime.getURL("images/am_chord.jpg") },
  { name: "Em", image: chrome.runtime.getURL("images/em_chord.jpg") }
  //needs Dm
];

//--------------Define Global Variables
//create the divs for the ChordViewer
const currentChordImg = document.createElement("img");
const currentChordDiv = document.createElement("div");
const currentChordText = document.createElement("span");
let interval = null;

createToggleSwitch(); // <-- run on initial load

//Well... this is how to solve a bug with my code not loading initially:
// let lastUrl = location.href;
// new MutationObserver(() => {
//   const url = location.href;
//   if (url !== lastUrl) {
//     lastUrl = url;
//     createToggleSwitch();
//   }
// }).observe(document, { subtree: true, childList: true });


//add the listener for the chordCue event (which is broadcast when the chord changes)
window.addEventListener("chordCue", function (e) {
  //console.log("Chord cue received!");
  //clear past formatting
  currentChordDiv.classList.remove("boom");
  currentChordDiv.classList.remove("chuck");

  //go into the chordCell details and get the letter
  const chordCell = e.detail.chordCell;
  if (!chordCell) return;
  const getLetter = chordCell.querySelector("._rootLetter");
  if (!getLetter) return;
  let getCurrentChord = getLetter.innerHTML.trim();
  //grab sharps, flats, minors
  if (chordCell.querySelector("._flat")) {
    getCurrentChord += "b";
  } else if (chordCell.querySelector("._sharp")) {
    getCurrentChord += "#";
  }
  if (chordCell.querySelector("._m")) {
    getCurrentChord += "m";
  }



  //add boom/chuck classes
  const isOffbeat = e.detail.isOffbeat;
  if (!isOffbeat) {
    currentChordDiv.classList.add("boom");
    //console.log("boom");
  } else {
    currentChordDiv.classList.add("chuck");
    //console.log("chuck");
  }

  //match the image showing with the current chord letter
  let found = false;
  for (let chord of chordList) {
    if (chord.name === getCurrentChord) {
      currentChordText.style.display = "none";
      currentChordImg.style.display = "block";
      currentChordImg.src = chord.image;
      found = true;
      break;
    }
  }
  if (!found) {
    currentChordImg.style.display = "none";
    currentChordText.style.display = "block";
    currentChordText.textContent = getCurrentChord;
    //currentChordImg.src = "https://static9.depositphotos.com/1229718/1127/i/450/depositphotos_11274662-stock-photo-business-mistakes.jpg";
  }
});

function createToggleSwitch() {
  //check that the toggleswitch doesn't already exists
  if (document.querySelector(".toggleSwitch")) return true;



  //create the toggle div
  const toggleDiv = document.createElement("div");
  toggleDiv.id = "toggleDiv";

  //create the toggle switch
  const toggleSwitch = document.createElement("input");
  toggleSwitch.type = "checkbox";
  toggleSwitch.id = "toggleSwitch";

  const chordCamText = document.createElement("span");
  chordCamText.id = "chordCamText"
  chordCamText.innerText = "ChordCam";



  //add a listener for the toggleswitch, use interval to check that everything is loaded before running the code
  let interval = null;
  toggleSwitch.addEventListener("click", function () {
    clearInterval(interval);

    if (toggleSwitch.checked) {
      startChordViewer();
    } else {
      clearChordViewer();
      interval = null;
    }
  });

  //add the toggleSwitch between the elements in the header
  function tryAppend() {
    const mainHeader = document.querySelector(".musicPageHeader-main");
    const leftNav = document.querySelector(".musicPageHeader-leftNav");
    if (leftNav) {
      mainHeader.insertBefore(toggleDiv, leftNav.nextSibling);
      toggleDiv.append(toggleSwitch);
      toggleDiv.append(chordCamText);

    } else {
      setTimeout(tryAppend, 200);
    }
  }
  tryAppend();


}

function createChordViewer() {
  //These are the divs used to create/hide the chordViewer
  const smChordDiv = document.getElementsByClassName("songProgression")[0];
  const hideSMChords = document.getElementsByClassName("js-global-songSections")[0];
  //const hideSMChords = document.getElementsByClassName("songProgression-sections")[0];

  if (!smChordDiv || !hideSMChords) {
    return false;
  }

  const myWindowDiv = document.createElement("div");
  myWindowDiv.id = "myWindowDiv";

  //append my window as a child of the Strum Machine div (this div is the parent of the hidden div)
  smChordDiv.style.position = "relative";
  smChordDiv.style.height = "300px";
  smChordDiv.appendChild(myWindowDiv);

  //Hide the SM chord progression window
  //think about using if(other sections exist), hit them with display: none to get rid of them altogether
  //OR set the height of that middle section before the footer to be equal no matter the song
  hideSMChords.style.visibility = "hidden";

  currentChordDiv.className = "chordViewer";
  currentChordDiv.id = "currentChordDiv";
  myWindowDiv.appendChild(currentChordDiv);

  currentChordText.className = "chordText";
  currentChordDiv.appendChild(currentChordText);

  currentChordImg.className = "chordImg";
  currentChordDiv.appendChild(currentChordImg);

  return true;
};


function startChordViewer() {
  currentChordImg.style.display = "none"; // Hide the image initially
  // currentChordImg.src = "";
  interval = setInterval(function () {
    if (createChordViewer() && createMutationObserver()) {
      clearInterval(interval);
      interval = null;
    }
  }, 250);
};


function clearChordViewer() {
  //remove the myWindowDiv parent, which also removes the children (chordDiv/chordImg)
  const removeMyWindowDiv = document.querySelector("#myWindowDiv");
  if (removeMyWindowDiv) {
    removeMyWindowDiv.remove();
  }

  //make the Strum Machine chord section visible again
  const showSMChords = document.getElementsByClassName("js-global-songSections")[0];
  if (showSMChords){
    showSMChords.style.visibility = "visible";
  } else {
    console.log("showSMChords not loaded")
  }
  

  const smChordDiv = document.getElementsByClassName("songProgression")[0];
  if (smChordDiv) {
    smChordDiv.style.position = "";
    smChordDiv.style.height = "";
  }
};

// Created with heavy use of AI (Github copilot)
function createMutationObserver() {
  let lastCurrent = null;
  let lastIsOffbeat = null;
  // const chartContainers = document.querySelectorAll('.sectionChords');
  const chartContainers = document.querySelectorAll('[aria-roledescription="chord chart"]');

  const mutationObserver = new MutationObserver((mutationsList) => {
    for (const mutation of mutationsList) {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "class" &&
        mutation.target.classList.contains("ChartCell")
      ) {
        // Only proceed if this cell is now the current one
        if (mutation.target.classList.contains("current")) {
          console.log("Current chord detected!");
          const isOffbeat = mutation.target.classList.contains("off-beat");
          if (mutation.target !== lastCurrent || isOffbeat !== lastIsOffbeat) {
            lastCurrent = mutation.target;
            lastIsOffbeat = isOffbeat;
            const chordCue = new CustomEvent("chordCue", { detail: { chordCell: mutation.target, isOffbeat } });
            window.dispatchEvent(chordCue);
          }
        }
      }
    }
  });

  chartContainers.forEach(container => {
    mutationObserver.observe(container, { attributes: true, childList: true, subtree: true });
  });
  return true;
}