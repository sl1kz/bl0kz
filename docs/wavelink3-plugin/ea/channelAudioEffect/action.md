# Channel Audio Effect

## Description

Enables or disables an audio effect on a mixer channel (an application like Discord, or a hardware
input's channel strip).

This is **not** for an effect on a Wave hardware device's input directly - use Audio Effect for that.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key toggles the selected effect on or off.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"` only (unlike audioEffect, this action has no "Hold" mode).
- `channelId`: id of the mixer channel. Use `getChannelList` to look up available channels.
- `effectId`: id of the audio effect to toggle on that channel. Use `getChannelEffectList` with the chosen `channelId`. Channel effects have no Hardware/Software split (unlike input effects).
-->
