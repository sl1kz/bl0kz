# Add to Channel

## Description

Adds the currently focused (foreground) app to the configured software channel.

Leave the action's title empty: the plugin draws its own labels on the key or dial (e.g. the name of
the selected channel, device or sound), and a Stream Deck title would replace or cover them.

## Pre-requisites

This action requires an active connection to the Wave Link application. The assistant checks this
automatically via the action's `getInitialization` hook before offering it for configuration; no
method call is needed here.

## Interaction

Pressing the key triggers the Wave Link app to add the foreground app to the configured channel, if the app can be added.

<!--
## Dev Notes (not part of Elgato Assistant discovery data — reference only)

These notes are kept for developers maintaining this action; they duplicate/expand on what the
runtime settings schema + method descriptions already encode, since the Configure step does not
read this file.

### Settings fields
- `channelId`: id of the software channel to add the focused app to. Use `getChannelList` with `type: "Software"` to look up available channels (only software channels can receive apps).
-->