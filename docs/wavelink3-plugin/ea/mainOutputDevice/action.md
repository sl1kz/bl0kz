# Main Output Device

## Description

Toggles the system's main audio output device between two configured devices, or always sets it to one specific device.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

In "Toggle" mode, pressing the key switches the system's main output between the two configured devices.
In "Set" mode, pressing the key always routes the system's main output to the configured device.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"` (alternates between device 1 and device 2) or `"Set"` (always routes to device 1).
- `outputDeviceId1`/`outputDeviceId2`: ids of the two output device options. Use `getAllOutputDeviceList` (unfiltered — includes third-party devices, unlike `getOutputDeviceList` used by waveControl/outputControl; and unlike `getMixOutputDeviceList` there is no "mainOutput" pseudo-entry here, since this action is what sets the main output). `outputDeviceId2` is only used in "Toggle" mode and must differ from `outputDeviceId1`.
- `outputId1`/`outputId2`: ids of the outputs on the corresponding device. Use `getOutputList` with the matching `outputDeviceId`.
-->
