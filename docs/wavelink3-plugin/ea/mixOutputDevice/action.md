# Mix Output Device

## Description

Routes a physical output device between two mixes ("Toggle" mode), or adds/removes it from a single mix ("Set" mode).

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

In "Toggle" mode, pressing the key switches the output device between its two configured mixes.
In "Set" mode, pressing the key routes the output device to the configured mix, and pressing again reverts it to its previous mix.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"` (alternates between `mixId1`/`mixId2`) or `"Set"` (routes to `mixId1`, reverts on second press).
- `outputDeviceId`: id of the output device, or the special value `"mainOutput"` meaning "always follow the current main output device" instead of a fixed device. Use `getMixOutputDeviceList` to look up available devices (includes all output devices known to Wave Link, not just Wave-branded ones — broader than `getOutputDeviceList` used by waveControl/outputControl).
- `outputId`: id of the output on the chosen `outputDeviceId`. Use `getOutputList` with that `outputDeviceId`. If `outputDeviceId` is `"mainOutput"`, set this to `"mainOutput"` as well instead of calling `getOutputList`.
- `mixId1`/`mixId2`: ids of the mixes to route between (top-level Wave Link mixes, e.g. "Stream", "Monitor"). Use `getMixList` (same method as mixLevel). `mixId2` is only used in "Toggle" mode and must differ from `mixId1`.
-->
