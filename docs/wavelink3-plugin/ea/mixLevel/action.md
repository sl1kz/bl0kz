# Mix Level

## Description

Controls the volume of a top-level Wave Link output mix (e.g. Stream Mix, Monitor Mix) - the buses
Wave Link routes audio out through, not an individual mixer channel. Can mute/unmute, set the level
directly, or adjust it by an amount - as a key, or as a dial (Stream Deck+ encoder).

This is **not** the system/OS output volume (the speaker/headphone volume controlled by the operating
system's own volume control) - use Output Control (or Wave Control's `"OutputVolume"` actionType for a
Wave-branded device) for that. It is **not** for an individual mixer channel's volume (an app or hardware
input) - use Channel Level for that. It is **not** for a Wave hardware device's own built-in controls -
use Wave Control for that.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key:
- Toggle: Toggles the mute state of the mix
- Set: Applies the configured setValue to the mix
- Adjust: Increases / decreases the level of the mix by the configured amount

Holding (keys, Adjust only): Increments or decrements in an interval.

On a dial (Stream Deck+ encoder), `actionSubtype` has no effect, so use `"Adjust"`:
- Pushing the dial or tapping the touch strip: Toggles the mute state of the mix
- Rotating the dial: Increments or decrements the level of the mix by the configured amount

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: `"Toggle"`, `"Set"` or `"Adjust"`.
- `mixId`: id of the top-level Wave Link mix. Use `getMixList`. Not to be confused with `channelLevel`'s
  `mixId`, which is a mix scoped to a specific channel and comes from `getChannelMixList` instead.

### Optional settings fields
- `setValue`: value of volume the mix should be set to
- `fadeInterval`: 0 for off or value in ms for the time the volume adjust to
- `adjustValue`: value of volume the mix should be incremented/decremented by. On a key, negative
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
