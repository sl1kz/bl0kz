# Channel Level

## Description

Controls the volume of a mixer channel in Wave Link's Channels list - a channel represents either an
application (e.g. Discord, Spotify, a game) or a hardware input routed into the mixer. Can mute/unmute,
set a value directly, or adjust it by an amount - as a key, or as a dial (Stream Deck+ encoder).

This is **not** for a Wave hardware device's own built-in gain/output/mic-PC-mix controls - use Wave
Control for that. It is **not** for a top-level Wave Link mix (e.g. Stream Mix, Monitor Mix) - use Mix
Level for that.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key:
- Toggle: Toggles the mute state of the channel
- Set: Applies the configured setValue to the channel
- Adjust: Increases / decreases the volume of the channel by the configured amount

Holding (keys, Adjust only): Increments or decrements in an interval.

On a dial (Stream Deck+ encoder), `actionSubtype` has no effect, so use `"Adjust"`:
- Pushing the dial or tapping the touch strip: Toggles the mute state of the channel
- Rotating the dial: Increments or decrements the volume of the channel by the configured amount

Call `getChannelLevelLayoutGuidance` before placing more than one channelLevel key for the same
channel/mix - it returns recommended key grouping and `actionStyle` choices.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file. The grouping/layout guidance below is now also served live via the
`getChannelLevelLayoutGuidance` method (optional - only read if the Assistant chooses to call it),
kept here as well for reference.

### Settings fields
- `actionSubtype`: `"Toggle"`, `"Set"` or `"Adjust"`.
- `channelId`: id of the channel, or the special value `"foregroundApp"` meaning "whichever app currently has focus". Use `getChannelList` to look up available channels.
- `mixId`: id of the mix, or `"all"` to control the channel's overall level instead of a specific mix. Use `getChannelMixList` with the chosen `channelId` to look up available mixes for that channel (pass `channelId: "foregroundApp"` to list every mix in Wave Link instead).

### Optional settings fields
- `setValue`: value of volume the channel should be set
- `fadeInterval`: 0 for off or value in ms for the time the volume adjust to
- `adjustValue`: value of volume the channel should be incremented/decremented by. On a key, negative
  steps are stored offset by one (the PI slider runs -10%..10% without 0): -4 = -5%, 0 = -1%, -9 = -10%
  (`ControlAction.actualAdjust`). Dials use 1..5 as is.

### Key image (actionStyle)
If this action is used as adjust on a key it has an additional field `"actionStyle"`.
This changes the image of the key:
- 'Static': plus icon (adjustValue > 0) or minus icon (adjustValue <= 0)
- 'SliderHorizontal': right half of the slider (adjustValue > 0) or left half of the slider (adjustValue <= 0)
- 'SliderVertical', top half of the slider (adjustValue > 0) or bottom half of the slider (adjustValue <= 0)
- 'SliderAndLevelmeterHorizontal', right half of the slider + levelmeter (adjustValue > 0) or left half of the slider + levelmeter (adjustValue <= 0)
- 'SliderAndLevelmeterVertical': top half of the slider + levelmeter (adjustValue > 0) or bottom half of the slider + levelmeter (adjustValue <= 0), default

### Recommended layout (group of 3 keys)
This action is designed to be used as a group of three keys controlling the same `channelId`/`mixId`:
one `Toggle` (mute) key plus two `Adjust` keys (+5%: `adjustValue: 5`, -5%: `adjustValue: -4`).

- **Vertical layout**: all three keys in the same column,
  consecutive rows top to bottom — Toggle, then Adjust +5%, then Adjust -5%. Use
  `actionStyle: "SliderAndLevelmeterVertical"` on both Adjust keys.
- **Horizontal layout**: all three keys in the same row,
  right to left — Toggle (rightmost), Adjust +5% (middle), Adjust -5% (leftmost). Use
  `actionStyle: "SliderAndLevelmeterHorizontal"` on both Adjust keys instead.

Either way, keep the group together and adjacent so the slider/levelmeter visuals across the three
keys read as one continuous control.
-->