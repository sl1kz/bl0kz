# Wave Link – Schnittstelle (Notizen)

Zwei Versionen: **Wave Link 2** (unten, Abschnitt „Wave Link 2“) und **Wave Link 3** (ganz unten). Beide sprechen JSON-RPC 2.0 über einen WebSocket auf 127.0.0.1, aber mit anderen Ports und Befehlen.

# Wave Link 2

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


# Wave Link 3

Quelle: Stream-Deck-Plugin `com.elgato.wave-link.sdPlugin` (für Wave Link 3.5.0), von Kevin am 02.12.2026. Code (minifiziert) und Elgatos Aktions-Beschreibungen in `docs/wavelink3-plugin/`.

## Verbindung
- Port steht in `%LOCALAPPDATA%\Packages\Elgato.WaveLink_g54w8ztgkx496\LocalState\ws-info.json` (`{"port": …}`); fehlt die Datei: Ports **1884 … 1893** durchprobieren.
- WebSocket `ws://127.0.0.1:<port>` – das Plugin setzt den Header **`Origin: streamdeck://`** (vermutlich prüft Wave Link das → Verbindung aus bl0kz über Rust, nicht aus der WebView).
- JSON-RPC 2.0. Zuerst `getApplicationInfo` → `appID` muss **`EWL`** sein; liefert `name`, `version`, `interfaceRevision`. Danach `setPluginInfo` { `connectedDevices`: […] } (optional).

## Abfragen
`getInputDevices`, `getOutputDevices`, `getChannels`, `getMixes`, `getRemoteMixers`, `getSounds`, `getSoundCategories`

## Befehle
- Kanal (App oder Eingang im Mixer): `setChannel` { `id`, `level` (0–1) | `isMuted` | `mixes`: [{ `id`: mixId, `level` | `isMuted` }] | `effects`: [{ `id`, `isEnabled` }] }
  - ohne `mixes` = alle Mixe zusammen; Lautstärke 0–1 (Plugin rechnet %/100, auf 2 Stellen gerundet)
- Mix (Stream-Mix, Monitor-Mix …): `setMix` { `id`, `level` (0–1) | `isMuted` }
- Ausgabegerät: `setOutputDevice` { `outputDevice`: { `id`, `outputs`: [{ `id`, `level` | `isMuted` }] } } (Ausgabe eines Mixes: auch „mainOutput“ = folgt dem Haupt-Ausgabegerät)
- Wave-Gerät/Mikrofon: `setInputDevice` { `id`, `inputs`: [{ `id`, `isMuted` | `gain`: { `value` 0–1 } | micPcMix … }] }
- Fokussierte App in einen Kanal: `addToChannel` { `appId`, `channelId` }
- Soundboard: `triggerSound` { `id` }, `triggerRandomSound` { … } → `id`
- Meldungen abonnieren: `setSubscription` { `focusedAppChanged` | `levelMeterChanged`: { `isEnabled`, `type`, `id`, `subId`? } }

## Meldungen (für Trigger)
`inputDevicesChanged`, `inputDeviceChanged`, `outputDevicesChanged`, `outputDeviceChanged`, `mainOutputDeviceChanged`, `channelsChanged`, `channelChanged`, `mixesChanged`, `mixChanged`, `remoteMixersChanged`, `soundsChanged`, `soundChanged`, `soundCategoriesChanged`, `levelMeterChanged` (Pegel, nur nach Abo), `focusedAppChanged`, `createProfileRequested`
