# SOUL SEED procedural audio

Added 2026-12-24. The game previously had no sound at all.

## Copyright / assets

All music and effects are original and synthesized live with WebAudio
oscillators, generated noise, filters, and envelopes. There are no audio
files, samples, external requests, or copied melodies, so the build remains
single-file and offline-capable.

## Music

- Normal stages: 116 BPM eighth-note chiptune loop, D minor progression
  Dm - Bb - F - A, layered triangle/square/sine "organ" chords, triangle
  bass, square arpeggio, sparse inharmonic bells, soft kick/hat.
- Boss stages: 134 BPM, Dm - Eb - Gm - A, lower music filter cutoff,
  tritone bass pressure, darker bell line. The scheduler checks the current
  stage and crossfades the filter when boss mode changes.
- Shop/icon pause ducks the music; game-over lowers it further. Hidden tabs
  suspend the AudioContext and resume on return.

## Sound effects

Synthesized hooks cover basic attack, dash, drain channel pulses, Multi
Drain ult, enemy hit, player hurt, coin pickup, potion pickup, boss warning,
boss defeat, periodic boss-stage thunder (7s, matching the visual cycle),
shop purchase, and generic UI buttons. Repeated hit/drain sounds are
throttled so dense combat does not clip or stack excessively.

## Controls and autoplay policy

The AudioContext is created/resumed only from a real pointer or keyboard
gesture; attract mode and page load stay silent. Bottom-center HTML/CSS
pixel controls provide mute, volume down, a volume slider, volume up, and a
percentage readout. Preferences persist in localStorage under
`soulseed-audio`. Pressing **M** toggles mute. The controls stop pointer
propagation so they do not disturb the joystick or MOBA skill cluster.
