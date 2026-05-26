const http = require('http');
const midi = require('midi');

const MIDI_PORT = 1; // find yours in midi_test.js
const HTTP_PORT = 6251; // DO NOT expose this unless you want all ur midis are belong to us...

// Set up a new output
const output = new midi.Output();
console.log(output.getPortName(MIDI_PORT)); // loopMidi port
console.log(output.openPort(MIDI_PORT));

// Controller layout has two "modes"
// 0 == sends MIDI output
// 1 == select chord type
const CHORD_BANK = { 
    "aug": [0, 12, 16, 20, 24],
    "maj7": [0, 12, 16, 19, 23], 
    "dom7": [0, 12, 16, 19, 22], 
    "maj": [0, 12, 16, 19, 24], 
    "M3": [0, 12, 16],
    "o/7": [12, 15, 18, 22],
    "min": [0, 12, 15, 19, 24],
    "min7": [0, 12, 15, 19, 22], 
    "o7": [12, 15, 18, 21],
    "dim": [0, 12, 15, 18],
    "m3": [0, 12, 15]
};
const CHORD_TYPES = Object.keys(CHORD_BANK);
let CURRENT_MODE = 0;
let CURRENT_CHORD = 1; // current chord type (based on the key)

const StopMidi = () => {
    output.sendMessage([176, 123]); // Stop any previous note
}

const SendMidi = (notes, key) => {
    StopMidi(); // cancel any old midi data
    for (let note in notes) {
        output.sendMessage([144, 48 + notes[note] + key, 90]);
    }
    return [notes];
}

const RegisterInput = (input) => {
    // Controller layout for numpad.
    switch (input) {
        case "NumLock": // NC when switching from play to chordtype, C otherwise, toggle type.
            // Switch current mode 
            CURRENT_MODE = CURRENT_MODE ? 0 : 1;
            console.log(`switched mode to ${CURRENT_MODE}`);
            // Play chord if now in play mode
            if (CURRENT_MODE == 0) {
                console.log(`C${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 0);
                break;
            }
            // otherwise this is in NC mode
            console.log(`Enter N.C.`);
            StopMidi();
            break;
        case "NumpadDiv": // C# : aug
            if (CURRENT_MODE == 0) {
                console.log(`C#${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 1);
                break;
            }
            CURRENT_CHORD = 0; // aug
            CURRENT_MODE = 0; 
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "NumpadMult": // D : maj7
            if (CURRENT_MODE == 0) {
                console.log(`D${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 2);
                break;
            }
            CURRENT_CHORD = 1; // maj7
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad7": // D# : dom7
            if (CURRENT_MODE == 0) {
                console.log(`D#${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 3);
                break;
            }
            CURRENT_CHORD = 2; // dom7
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad8": // E : maj
            if (CURRENT_MODE == 0) {
                console.log(`E${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 4);
                break;
            }
            CURRENT_CHORD = 3; // maj
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad9": // F : M3
            if (CURRENT_MODE == 0) {
                console.log(`F${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 5);
                break;
            }
            CURRENT_CHORD = 4; // m3
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad4": // F# : o/7
            if (CURRENT_MODE == 0) {
                console.log(`F#${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 6);
                break;
            }
            CURRENT_CHORD = 5; // o/7
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad5": // G : min
            if (CURRENT_MODE == 0) {
                console.log(`G${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 7);
                break;
            }
            CURRENT_CHORD = 6; // min
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad6": // G# : min7
            if (CURRENT_MODE == 0) {
                console.log(`G#${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 8);
                break;
            }
            CURRENT_CHORD = 7; // min7
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad1": // A : o7
            if (CURRENT_MODE == 0) {
                console.log(`A${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 9);
                break;
            }
            CURRENT_CHORD = 8; // o7
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad2": // A# : dim
            if (CURRENT_MODE == 0) {
                console.log(`A#${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 10);
                break;
            }
            CURRENT_CHORD = 9; // dim
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        case "Numpad3": // B : m3
            if (CURRENT_MODE == 0) {
                console.log(`B${CHORD_TYPES[CURRENT_CHORD]}`);
                SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 11);
                break;
            }
            CURRENT_CHORD = 10; // m3
            CURRENT_MODE = 0;
            console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
            break;
        default: 
            return Error("Input not defined in control layout: " + input);
    }
}


const server = http.createServer((req, res) => {
    if (req.method === 'GET') { // this is unsafe to expose!!!!
        let key = req.url.split("/")[2];
        console.log(key);
        return res.end(RegisterInput(key));
    }
    return res.end("404");
});

server.listen(HTTP_PORT, () => {
    console.log(`Server listening on http://localhost:${HTTP_PORT}`);
});