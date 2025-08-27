# 'ChordCam' Extension for Strum Machine
#### Video Demo:  (https://www.youtube.com/watch?v=XChGj5UcUfY)
#### Description:


## Features
- Replaces the view of the full chord chart with a single box displaying the current chord
- Displays chord-hand images for major and minor open-position guitar chords
- Encourages ear training and visual chord recognition
- Lightweight Chrome extension toggled directly on Strum Machine pages

## Usage
- Navigate to any song on [Strum Machine](https://www.strummachine.com)
- Use the toggle button in the navigation bar at the top-right labeled "ChordCam" to enable/disable the chord viewer
- Press play, and the chord chart will be replaced with a single box displaying a picture of the current chord as commonly fingered on a guitar.

## Installation/Setup Instructions
Soon, this will be available in the Chrome Store. However, for the time being: 
1. Download or clone this repository.
2. In Chrome, navigate to `chrome://extensions/`
3. Enable **Developer Mode** (toggle in top right)
4. Click **"Load unpacked"** and select the project folder
5. Navigate to a Strum Machine song page and toggle ChordCam on

## Context/Background:
Strum Machine is an application made to help acoustic musicians (think bluegrass, old-time, folk, and americana music) practice. There is a database of songs each with an interactive chord chart. In any given song, just press play and Strum Machine provides the audio of a full band playing the chords to the song, as well as a visualization of the rhythm of the chords as they are played. The user can adjust the tempo, key, and even the instruments in the band.
I teach bluegrass banjo and guitar lessons, and this tool as been invaluable in helping me and my students learn. I have noticed, however, that when a student learns the chords of a song by looking at a chord chart (this is not a problem specific to Strum Machine), they tend to turn off their ears, and begin to sight-read the music mindlessly. This doesn't serve students who want to eventually learn how to jam with others. In a jam, if you're following along the chords to a song you haven't learned/memorized, you look at the chord-hand of the nearest/most-visible/most-proficient guitar player to learn the chords on-the-fly.
Chordcam helps the learner in two ways:
1 - It takes away the user's view of the entire chord chart and replaces it with the current chord being played, forcing them to keep track their place in the song using their ear
2 - It replaces the symbols of the chords with pictures of the chord-hand of a guitar, allowing the students to learn to recognize these by sight

## About The Code
- First, we remove the chord chart and add a toggle switch to the navbar at the top of the window. This required heavy use of the "interval"/retry logic in javascript to ensure the Strum Machine elements were loaded before inserting the new elements.
- The toggle switch is created from a dynamically-created html input element, styled with css (credit to this [Treehouse Tutorial](https://youtu.be/0QJP5-Hyndw?si=zYMGkdwalNUAYPaK))
- When the toggle switch is toggled on, we create a chord viewer div in the previous location of the chord chart.
- When the play button is pressed, we have a "mutation observer" object watch for the changes in the Strum Machine html as it plays so we can queue/include our own events. We're listening to the "booms" (aka beats) to display the correct photo of the guitar fingering that corresponds to the current chord in the chart, and "chucks" (aka off-beats) to change the styling as to provide a visual queue to the user. (I leaned heavily on Copilot for creating the Mutation Observer)
- When the photo of the current chord is not available, the chord symbol is shown.
- When the toggle switch is toggled off, we return the chord chart to its previous state.

## Structure
- app.js - all of the javascript that drives the functionality of the app is contained here. I have structured it so the main body of code is up front, and the functions are defined at the end
- manifest.json - This is a file required for any chrome extension that includes metadata about this extension - essentially telling the browser how to handle the code.
- style.css - This file styles all the elements created in the code.
- images folder - This folder contains all the photos of the guitar chords.

## Known bugs:
Though the core functionality of the extension works, there are known bugs and limitations.
- ChordCam toggle not appearing: When first navigating to a song on Strum Machine, the ChordCam toggle switch often won't appear. A simple page refresh fixes this every time.
- Random glitches in loading/unloading the chord viewer: I have seen some pretty funky things happen when turning the toggle off and on multiple times, especially when done quickly. All of these things are fixed by a simple page refresh.

## Known limitations:
Not all chords have pictures - If a song contains a chord that is not commonly found in bluegrass music, you will see the chord displayed as the symbol/letter instead of the picture. This is intentional. In practice, if a rare chord occurs in a jam, that chord would certainly be explained before the song begins. A, Bb, B, C, D, E, F, G, Am, Bm, Dm, Em all have pictures. Other chord will be displayed as their symbols
The chord pictures only include one variation: There are lots of ways to finger each chord on the guitar. One limitation of this extension is that it one has one version of each chord.
Nothing happens during the count-in: Currently, the user only sees a white box during the count-in. It is my plan to add boom/chuck animations to the countdown.
Only works in the web app: This is a major limitation, because most of my students use the Strum Machine mobile app. I hope to address this in the future


<!-- 
//SUBMISSION TODO:
//upload code to Github
//write comprehensive readme (750+ words)
//record 3 min video
//include AI citations in the code

//DISTRIBUTION TODO:
//Figure out how to distribute/publish to chrome store

//TODO:
// Add the boom/chuck animations for the countdown
// the toggle switch doesn't load on first page load, only on refresh

//Update history:
// SOLVED: fix toggle position
// ~MADE: My own guitar chord pictures
// SOLVED: For less-common chords, show the letter name
// SOLVED: flat/sharp/minor chords are read/displayed as naturals
// SOLVED: when dis-engaging the toggle, the footer text is too high
// Limitations: doesn't include different chord shapes for a single chord
// SOLVED: chuck animation
// SOLVED: refresh page when turning off toggle
// SOLVED: once the chords go into another section of the song, they stop working
// SOLVED: figure out how to make the local images work
-->
