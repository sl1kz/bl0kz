# Audio Effect

## Description

Enables or disables a hardware (DSP) or software audio effect on a Wave hardware device's input (e.g.
Microphone, Line In). Alternatively this action can be configured to "hold", which enables the effect
until the key is released.

This is **not** for an effect on a mixer channel (an app or channel strip) - use Channel Audio Effect
for that.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key toggles the selected effect on or off.
Holding the key down enables the effect until the key is released again.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"` or `"Hold"`.
- `inputDeviceId`: id of the Wave input device. Use `getInputDeviceList` to look up available devices.
- `inputId`: id of the input on that device (e.g. Microphone, Line In). Use `getInputList` with the chosen `inputDeviceId`.
- `effectId`: id of the hardware or software effect to toggle on that input. Use `getInputEffectList` with the chosen `inputDeviceId`/`inputId`; each result is tagged `type: "Hardware"` or `"Software"`.
-->