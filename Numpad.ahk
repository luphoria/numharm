; NUMPAD HARMONIZER : AUTOHOTKEY
; Listen for numpad inputs, prevent default NumLock action, send all inputs to HTTP server for NODEJS IPC
; None of the actual controller bindings are defined here, only the numpad itself. 
; luphoria, 2026. 

#NoEnv
#SingleInstance Force
#InstallKeybdHook
#UseHook On
SendMode Input

SetNumLockState, AlwaysOff ; Prevent default

SendApiRequest(endpoint)
{
    http := ComObjCreate("WinHttp.WinHttpRequest.5.1")
    http.Open("GET", "http://localhost:6251/api/" . endpoint, false) ; Update this URL if you're communicating over LAN, etc
    http.Send()
}

*NumLock::
SendApiRequest("NumLock")
return

*NumpadDiv::
SendApiRequest("NumpadDiv")
return

*NumpadMult::
SendApiRequest("NumpadMult")
return

*NumpadHome::
*Numpad7::
SendApiRequest("Numpad7")
return

*NumpadUp::
*Numpad8::
SendApiRequest("Numpad8")
return

*NumpadPgUp::
*Numpad9::
SendApiRequest("Numpad9")
return

*NumpadLeft::
*Numpad4::
SendApiRequest("Numpad4")
return

*NumpadClear::
*Numpad5::
SendApiRequest("Numpad5")
return

*NumpadRight::
*Numpad6::
SendApiRequest("Numpad6")
return

*NumpadEnd::
*Numpad1::
SendApiRequest("Numpad1")
return

*NumpadDown::
*Numpad2::
SendApiRequest("Numpad2")
return

*NumpadPgDn::
*Numpad3::
SendApiRequest("Numpad3")
return