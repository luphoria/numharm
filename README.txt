=== NUMHARM ===
creates a midi harmonizer from a standard numpad. 
chains together numpad => autohotkey => nodejs http server => virtual midi port.
bring your own VST harmonizer and virtual midi loopback (i use loopmidi on windows).

- the autohotkey script overrides the numpad, and treats it as a 3x4 button layout (starting from the numlock row). 
- when a key is pressed, autohotkey will send a message over http to the local nodejs server.
  * because of the nature of the IPC, your controller can be totally independent from the server/midi processor, as long as it's connected to LAN!
- the nodejs server handles the input handling, controller layout, and midi outputs.
- it sends the midi data over a virtual midi port (create one via loopmidi), which can then be fed into a live harmonizer.

=== LAYOUT ===
the current default layout is: 
- Mode 0 
[C/Mode1] [C#  ] [ D  ]
[   D#  ] [ E  ] [ F  ]
[   F#  ] [ G  ] [ G# ]
[   A   ] [ A# ] [ B  ]
- Mode 1 (chord type)
[ N.C.] [ aug ] [ MM7 ]
[  D7 ] [ maj ] [  M3 ]
[ o/7 ] [ min ] [ mm7 ]
[  o7 ] [ dim ] [  m3 ]

if you can come up with a better layout idea or concept, PLEASE suggest them!!

luphoria -- 2026
inspired by Ed Hogben