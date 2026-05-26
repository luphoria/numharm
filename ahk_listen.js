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
    return output.sendMessage([176, 123]); // Stop any previous note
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
    if (input == "NumLock") {
        // Switch current mode 
        CURRENT_MODE = CURRENT_MODE ? 0 : 1;
        console.log(`switched mode to ${CURRENT_MODE}`);
        // Play chord if now in play mode
        if (CURRENT_MODE == 0) {
            console.log(`0 / ${CHORD_TYPES[CURRENT_CHORD]}`);
            return SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], 0);
        }
        // otherwise this is in NC mode
        console.log(`Enter N.C.`);
        StopMidi();
        return 0;
    }
    const INPUTS = ["NumpadDiv", "NumpadMult", "Numpad7", "Numpad8", "Numpad9", "Numpad4", "Numpad5", "Numpad6", "Numpad1", "Numpad2", "Numpad3"];
    if (INPUTS.includes(input)) {
        if (CURRENT_MODE == 0) {
            console.log(`${INPUTS.indexOf(input)} / ${CHORD_TYPES[CURRENT_CHORD]}`);
            return SendMidi(CHORD_BANK[CHORD_TYPES[CURRENT_CHORD]], INPUTS.indexOf(input) + 1);
        }
        CURRENT_CHORD = INPUTS.indexOf(input); // aug
        CURRENT_MODE = 0;
        console.log(`Chord type switched to ${CHORD_TYPES[CURRENT_CHORD]}`);
    }
    return Error("Input not defined in control layout: " + input);
}


const server = http.createServer((req, res) => {
    if (req.method === 'GET') { // this is unsafe to expose!!!!
        let key = req.url.split("/")[2];
        console.log(key);
        return res.end(JSON.stringify(RegisterInput(key)));
    }
    return res.end("404");
});

server.listen(HTTP_PORT, () => {
    console.log(`Server listening on http://localhost:${HTTP_PORT}`);
});