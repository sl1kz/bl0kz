# Wave Control

## Description

Controls a physical Wave hardware device's own built-in controls directly (e.g. a Wave XLR or Wave:3) -
depending on `actionType`, this adjusts an input's gain, an output's volume (its `"OutputVolume"`
actionType is the system/speaker volume for that Wave device - the same thing a user would otherwise
adjust via their OS's system/master volume control, but limited to Wave-branded devices), or an input's
mic/PC mix balance. Can mute/unmute, set a value directly, or adjust it by an amount - as a key, or as a
dial (Stream Deck+ encoder).

This is **not** for a mixer channel (an app like Discord, or a channel strip) - use Channel Level for
that. It is **not** for a top-level Wave Link mix (e.g. Stream Mix, Monitor Mix) - use Mix Level for
that. For a non-Wave (third-party) output device's volume, use Output Control instead.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key:
- Toggle: Toggles the mute state of the target
- Set: Applies the configured setValue to the target
- Adjust: Increases / decreases the target by the configured amount

Holding (keys, Adjust only): Increments or decrements in an interval.

On a dial (Stream Deck+ encoder), `actionSubtype` has no effect, so use `"Adjust"`:
- Pushing the dial or tapping the touch strip: Toggles the mute state of the target (no effect for the `"MicPcMix"` actionType, which has no mute)
- Rotating the dial: Increments or decrements the target by the configured amount

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### actionType selects which fields apply
- `"Gain"`: uses `inputDeviceId`/`inputId` (an input's mic/line gain).
- `"OutputVolume"`: uses `outputDeviceId`/`outputId` (an output device's volume).
- `"MicPcMix"`: uses `inputDeviceId`/`inputId` (an input's mic/PC balance); `actionStyle` is not
  available for this type.

### Settings fields
- `actionSubtype`: `"Toggle"`, `"Set"` or `"Adjust"`.
- `inputDeviceId`/`inputId`: id of the Wave input device/input. Use `getInputDeviceList`/`getInputList`.
- `outputDeviceId`/`outputId`: id of the Wave output device/output. Use `getOutputDeviceList`/`getOutputList`.

### Optional settings fields
- `setValue`: value to set (gain / volume / mix balance depending on actionType).
- `fadeInterval`: 0 for off or value in ms for the time the value fades to.
- `adjustValue`: amount to increment/decrement by. On a key, negative
  steps are stored offset by one: -4 = -5%, 0 = -1%, -9 = -10% (`ControlAction.actualAdjust`).

### Key image (actionStyle)
If this action is used as adjust on a key it has an additional field `"actionStyle"` (not available
for `MicPcMix`). This changes the image of the key:
- 'Static': plus icon (adjustValue > 0) or minus icon (adjustValue <= 0)
- 'SliderHorizontal': right half of the slider (adjustValue > 0) or left half of the slider (adjustValue <= 0)
- 'SliderVertical', top half of the slider (adjustValue > 0) or bottom half of the slider (adjustValue <= 0)
- 'SliderAndLevelmeterHorizontal', right half of the slider + levelmeter (adjustValue > 0) or left half of the slider + levelmeter (adjustValue <= 0)
- 'SliderAndLevelmeterVertical': top half of the slider + levelmeter (adjustValue > 0) or bottom half of the slider + levelmeter (adjustValue <= 0), default
-->
