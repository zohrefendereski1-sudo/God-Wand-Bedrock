# God Wand Bedrock

A Minecraft Bedrock add-on source project featuring a magical wand and nine non-combat powers.

## Features
- Block Wings — jump boost, speed, and slow falling
- Spatial Path — safe short-range teleport
- Sky Pillar — levitation and slow falling
- Time Flow — speed and haste
- Guardian Domain — resistance, absorption, and regeneration
- Light Domain — night vision and fire resistance
- Ocean Domain — water breathing, dolphin's grace, and night vision
- Nature Domain — regeneration, saturation, and slow falling
- Seer's Domain — night vision, water breathing, and speed

## Install
1. Download the latest `.mcaddon` from the **Actions** artifact or Releases.
2. Open it with Minecraft Bedrock.
3. Enable both the Behavior Pack and Resource Pack in a world.
4. Give yourself the wand with:
   `/give @s godwand:god_wand`

Target: Minecraft Bedrock 1.21.80+. The add-on uses the stable Script API modules listed in the manifests.

## Build
GitHub Actions builds `God_Wand.mcaddon` whenever changes are pushed to `main`, and on manual workflow dispatch.

This is an original Bedrock implementation inspired by the idea of a powerful utility wand; it is not a one-to-one port of any Java mod. Please test it in a copy of your world before using it in a main world.
