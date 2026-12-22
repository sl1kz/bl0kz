; Zusatzschritte im Installationsprogramm von bl0kz
!include "LogicLib.nsh"
!include "FileFunc.nsh"

; Nach der Installation: Ist WebView2 veraltet, fragen, ob es aktualisiert werden soll.
; (Fehlt es ganz, richtet das Installationsprogramm es vorher selbst ein - ohne läuft bl0kz nicht.)
; Bei Updates aus bl0kz heraus (/UPDATE) und stillen Installationen (/S, /P) wird nicht gefragt.
!macro NSIS_HOOK_POSTINSTALL
  Push $0
  Push $1
  StrCpy $1 "ask"
  ClearErrors
  ${GetOptions} $CMDLINE "/UPDATE" $0
  ${IfNot} ${Errors}
    StrCpy $1 "no"
  ${EndIf}
  ClearErrors
  ${GetOptions} $CMDLINE "/P" $0
  ${IfNot} ${Errors}
    StrCpy $1 "no"
  ${EndIf}
  ${If} ${Silent}
    StrCpy $1 "no"
  ${EndIf}
  ClearErrors
  ${If} $1 == "ask"
    ExecWait '"$INSTDIR\bl0kz.exe" --webview-check' $0
    ${If} $0 == 1
      ${If} $LANGUAGE == 1031
        StrCpy $1 "Der Windows-Baustein WebView2, mit dem bl0kz seine Oberfläche anzeigt, ist auf diesem PC veraltet.$\r$\n$\r$\nMöchtest du ihn jetzt kostenlos von Microsoft aktualisieren? Das dauert ein bis zwei Minuten.$\r$\n$\r$\nBei „Nein“ funktioniert bl0kz trotzdem, manche Farben und Animationen können aber fehlen."
      ${Else}
        StrCpy $1 "The Windows component WebView2, which bl0kz uses to display its interface, is outdated on this PC.$\r$\n$\r$\nWould you like to update it now for free from Microsoft? This takes one to two minutes.$\r$\n$\r$\nIf you choose No, bl0kz still works, but some colors and animations may be missing."
      ${EndIf}
      MessageBox MB_YESNO|MB_ICONQUESTION "$1" IDNO bl0kz_wv_done
      ; bl0kz lädt und installiert WebView2 im Hintergrund und schreibt den Stand in eine kleine Datei.
      ; Hier wird er angezeigt: Balken für das Laden, Text für die einzelnen Schritte.
      Push $2
      Push $3
      Push $4
      Push $5
      Push $6
      InitPluginsDir
      StrCpy $6 "$PLUGINSDIR\bl0kz-wv.txt"
      Delete "$6"
      SetDetailsPrint textonly
      FindWindow $5 "#32770" "" $HWNDPARENT
      GetDlgItem $5 $5 1004
      SendMessage $5 0x0406 0 1000
      SendMessage $5 0x0402 0 0
      StrCpy $0 9001
      StrCpy $4 0
      ClearErrors
      Exec '"$INSTDIR\bl0kz.exe" --webview-update "$6"'
      ${IfNot} ${Errors}
        ; höchstens 35 Minuten warten (7000 x 0,3 Sekunden)
        ${While} $4 < 7000
          IntOp $4 $4 + 1
          Sleep 300
          ClearErrors
          FileOpen $2 "$6" r
          ${IfNot} ${Errors}
            StrCpy $3 ""
            FileRead $2 $3
            StrCpy $0 ""
            FileRead $2 $0
            FileClose $2
            IntOp $3 $3 + 0
            ${If} $3 >= 9000
              StrCpy $0 $3
              ${Break}
            ${ElseIf} $3 == 3000
              SendMessage $5 0x0402 1000 0
              ${If} $LANGUAGE == 1031
                DetailPrint "WebView2 wird installiert (meist unter einer Minute) ..."
              ${Else}
                DetailPrint "Installing WebView2 (usually less than a minute) ..."
              ${EndIf}
            ${ElseIf} $3 == 2000
              SendMessage $5 0x0402 1000 0
              ${If} $LANGUAGE == 1031
                DetailPrint "Bitte die Nachfrage von Windows mit Ja bestätigen ..."
              ${Else}
                DetailPrint "Please confirm the Windows prompt with Yes ..."
              ${EndIf}
            ${Else}
              SendMessage $5 0x0402 $3 0
              IntOp $3 $3 / 10
              ${If} $LANGUAGE == 1031
                DetailPrint "WebView2 wird geladen: $3 % ($0)"
              ${Else}
                DetailPrint "Downloading WebView2: $3 % ($0)"
              ${EndIf}
            ${EndIf}
          ${EndIf}
        ${EndWhile}
      ${EndIf}
      ${If} $0 == 9000
        StrCpy $0 0
      ${Else}
        StrCpy $0 1
      ${EndIf}
      SendMessage $5 0x0406 0 30000
      SendMessage $5 0x0402 30000 0
      SetDetailsPrint both
      Delete "$6"
      Pop $6
      Pop $5
      Pop $4
      Pop $3
      Pop $2
      ${If} $0 != 0
        ${If} $LANGUAGE == 1031
          MessageBox MB_OK|MB_ICONINFORMATION "WebView2 konnte nicht aktualisiert werden. bl0kz ist trotzdem installiert. Du kannst es später in bl0kz bei den Updates noch einmal versuchen."
        ${Else}
          MessageBox MB_OK|MB_ICONINFORMATION "WebView2 could not be updated. bl0kz is installed anyway. You can try again later in the update settings of bl0kz."
        ${EndIf}
      ${EndIf}
      bl0kz_wv_done:
    ${EndIf}
  ${EndIf}
  ClearErrors
  Pop $1
  Pop $0
!macroend
