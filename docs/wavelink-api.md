# Wave Link – Schnittstelle (Notizen)

Quelle: Elgato-Stream-Deck-Plugin `com.elgato.wavelink.sdPlugin` **Version 2.0.3** (für Wave Link 1/2), von Kevin am 02.12.2026 geschickt.
Kevin nutzt **Wave Link 3.5.0 (5259)** – ob Wave Link 3 dieselbe Schnittstelle anbietet, ist **noch nicht geprüft**.

## Verbindung
- WebSocket `ws://127.0.0.1:<port>`, Port **1824**, bei Fehlschlag 1825 … 1833 durchprobieren.
- JSON-RPC 2.0 (`{"jsonrpc":"2.0","id":1,"method":"…","params":{…}}`), Benachrichtigungen kommen als Methoden ohne id.
- Zuerst `getApplicationInfo` → `appID` = `egwl`, `appName` = `Elgato Wave Link`, `interfaceRevision` (Mindestwert prüfen).

## Abfragen
- `getInputConfigs` → Kanäle: `identifier`, `name`, `inputType`, `isAvailable`, `bgColor`, `iconData`, Lautstärke/Stumm je Mix, `filters` (`filterID`, `name`, `isActive`, `pluginID`)
- `getOutputConfig` → `localMixer` [stumm, lautstärke], `streamMixer` [stumm, lautstärke]
- `getOutputs` → `outputs`, `selectedOutput` (Monitor-Ausgabegeräte)
- `getSwitchState` → `value` (welcher Mix gerade abgehört wird)
- `getMicrophoneConfig` → Mikrofone (Gain, Output-Volume, Balance, LowCut, ClipGuard, Mute …)

## Befehle
- `setInputConfig` { `property`: "Volume" | "Mute", `identifier`, `mixerID`, `value`, `forceLink` }
- `setOutputConfig` { `property`: "Output Level" | "Output Mute", `mixerID`, `value`, `forceLink` }
- `setSelectedOutput` { `identifier`, `name` }
- `switchOutput` {} (Monitor ↔ Stream abhören)
- `setFilterBypass` { `identifier`, `mixerID`, `value` } (ganze Effektkette)
- `setFilter` { `identifier`, `filterID`, `value` } (einzelner Effekt)
- `setMicrophoneConfig` { `identifier`, `property`, `value`/`boolValue` }; Eigenschaften: "Microphone Gain", "Microphone Output Volume", "Microphone DirectMonitor Volume", "Microphone Mute", "Microphone LowCut", "Microphone ClipGuard", "Microphone GainLock"
- Mix-IDs: `com.elgato.mix.local` (Monitor), `com.elgato.mix.stream` (Stream), `com.elgato.mix.all` (beide, mit `forceLink: true`)
- Lautstärke 0–100. Relatives Ändern rechnet das Plugin selbst (aktueller Wert ± Schritt).

## Benachrichtigungen (für Trigger)
`inputMuteChanged`, `inputVolumeChanged`, `inputNameChanged`, `inputEnabled`, `inputDisabled`, `inputsChanged`, `inputLevelChanged` (Pegel, sehr häufig),
`outputMuteChanged`, `outputVolumeChanged`, `outputSwitched`, `selectedOutputChanged`, `outputLevelChanged`,
`filterBypassStateChanged`, `filterChanged`, `filterAdded`, `filterRemoved`, `microphoneConfigChanged`, `realTimeChanges`
