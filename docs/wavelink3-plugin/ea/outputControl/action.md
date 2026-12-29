# Output Control

## Description

Controls the volume of any output device known to Wave Link, including third-party (non-Wave) devices -
i.e. the speaker/headphone output volume a user would otherwise adjust via their OS's own system/master
volume control. Can mute/unmute, set the volume directly, or adjust it by an amount - as a key, or as a
dial (Stream Deck+ encoder).

This is **not** for a mixer channel's volume - use Channel Level for that. It is **not** for a top-level
Wave Link mix (e.g. Stream Mix, Monitor Mix) - use Mix Level for that; a top-level mix is a separate,
Wave Link-specific bus, not the same as the system/output device volume. For a Wave-branded device
specifically, Wave Control's `"OutputVolume"` actionType does the same thing but is limited to Wave
devices.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key:
- Toggle: Toggles the mute state of the output
- Set: Applies the configured setValue to the output
- Adjust: Increases / decreases the volume of the output by the configured amount

Holding (keys, Adjust only): Increments or decrements in an interval.

On a dial (Stream Deck+ encoder), `actionSubtype` has no effect, so use `"Adjust"`:
- Pushing the dial or tapping the touch strip: Toggles the mute state of the output
- Rotating the dial: Increments or decrements the volume of the output by the configured amount

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"`, `"Set"` or `"Adjust"`.
- `outputDeviceId`/`outputId`: id of the output device (Wave or third-party) / output. Use `getAllOutputDeviceList`/`getOutputList`.

### Optional settings fields
- `setValue`: value of volume the output should be set to
- `fadeInterval`: 0 for off or value in ms for the time the volume adjust to
- `adjustValue`: value of volume the output should be incremented/decremented by. On a key, negative
  steps are stored offset by one: -4 = -5%, 0 = -1%, -9 = -10% (`ControlAction.actualAdjust`).

### Key image (actionStyle)
If this action is used as adjust on a key it has an additional field `"actionStyle"`.
This changes the image of the key:
- 'Static': plus icon (adjustValue > 0) or minus icon (adjustValue <= 0)
- 'SliderHorizontal': right half of the slider (adjustValue > 0) or left half of the slider (adjustValue <= 0)
- 'SliderVertical', top half of the slider (adjustValue > 0) or bottom half of the slider (adjustValue <= 0)
- 'SliderAndLevelmeterHorizontal', right half of the slider + levelmeter (adjustValue > 0) or left half of the slider + levelmeter (adjustValue <= 0)
- 'SliderAndLevelmeterVertical': top half of the slider + levelmeter (adjustValue > 0) or bottom half of the slider + levelmeter (adjustValue <= 0), default
-->
