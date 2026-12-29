# Soundboard

## Description

Plays a sound from the Wave Link Soundboard, or a random sound out of a Soundboard category, from a
Stream Deck key. "Play" keys trigger one chosen sound; "Shuffle" keys pick a random sound out of all
sounds, out of one category, or out of the sounds without a category. Keys only, not dials.

The key shows the sound's artwork (an image or emoji set for the sound in Wave Link) and its name; a
Shuffle key shows a shuffle icon and the category name. While a sound plays, the key shows a progress
ring with a stop icon. Artwork, sound names and categories are managed in the Wave Link Soundboard and
cannot be set from this action.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to a Wave Link version with the Soundboard (currently the
Beta version). The assistant checks this automatically via the action's `getInitialization` hook
before offering it for configuration; no method call is needed here. Shuffle and categories need a
Wave Link version with Soundboard categories; without them, only "Play" is offered.

## Interaction

With the subtype "Play", pressing the key triggers the selected sound according to its playback mode
(Play/Stop, Restart, Multi, or Loop). The playback mode is set per sound in the Wave Link Soundboard
and cannot be configured from this action or Stream Deck.

With the subtype "Shuffle", pressing the key plays a random sound out of the selected category, out of
all sounds, or out of the sounds without a category. Wave Link picks the sound, so every sound plays
once before one repeats. The key then shows the progress of the sound it picked.

The audio output a sound plays on is not part of this action's settings.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `actionSubtype`: "Play" triggers `soundId`, "Shuffle" triggers a random sound out of `categoryId`.
  Without Soundboard categories (`shuffleSupported` false) the runtime schema only offers "Play"
  (see `getTriggerSoundAssistantSettings`).
- `categoryId`: "all", "uncategorized" or a category id. Use `getSoundCategoryList` to look up the
  available categories; "uncategorized" is only listed once a category exists. With "Play" it only
  narrows down the sounds `getSoundList` offers.

### Optional settings fields
- `soundId`: id of the sound to trigger, needed by "Play". Use `getSoundList` with the `categoryId` to
  look up available sounds (configured in the Wave Link Soundboard).
- `showTitle`: shows the sound or category name on the key, defaults to true. Without it, the artwork
  is centred on the key.

### Initialization
`getSoundboardInitialization` reports "unsupported" when Wave Link has no Soundboard
(`soundboardSupported` false), on top of the shared Wave Link checks.

### Playback modes (not exposed via settings)
Each sound's playback mode (Play/Stop, Restart, Multi, Loop) is configured directly in the Wave Link
Soundboard UI, not via this action's settings, and is not currently surfaced by `getSoundList`. The
key's behavior on press therefore depends on Wave Link app state outside this plugin's control.
-->
