# The start of an Android microphone (`AudioRecord`)

## Which microphone a recording uses (a USB or wireless one)

Read on 2027-01-01 in Android's own code (`frameworks/av`, main, `services/audiopolicy/enginedefault/src/Engine.cpp`).

- The app never says which microphone it wants; Android chooses by the audio source. QuickFilm (`Recorder.java`) asks for
  `VOICE_RECOGNITION`, for camera and voice takes alike. Order there: wired headset, **USB headset, USB device**, Bluetooth LE,
  the phone's own microphone. (A Bluetooth call headset comes first only while it is the device for calls.)
  So a USB microphone receiver is used when Android sees it as a sound input.
- `CAMCORDER` is the other way round: the phone's own microphones come first. Don't switch to it.
- A phone maker may change these rules; a developer option ("Disable USB audio routing") turns the automatic choice off.
- To know for certain: `AudioRecord.getRoutedDevice()` after `startRecording()`; to insist: `setPreferredDevice()`.
  QuickFilm names the microphone in use since 0.74 (`getRoutedDevice`), and never insists. Not checked on his phone.

Read and measured 2026-12-25 for QuickFilm 0.61.

- **The first samples can be zeros, then the sound fades in.** One phone owner had to throw away the first 10,000 samples at
  44.1 kHz (0.23 s) and saw the values grow after them
  (https://stackoverflow.com/questions/54763550/android-audiorecord-buffer-starts-with-a-number-of-0s-before-meaningful-values).
  Not measured on his phone. The emulator's microphone does it too: in run 51747764985, 6 openings, the sound that lasted
  began 0.60 to 1.14 s after the start, and in 3 of the 6 a first sound (at 0 to 0.56 s) was followed by zeros once more.
- **What it does to a chain that learns the room as it goes** (`VoiceChain` in `apk-quickfilm`: denoiser, voice detection,
  gates, automatic level). Synthetic, on the PC, 0.3 s of zeros, then a room at -55 dBFS: the room came out at -22 dBFS, as
  loud as the voice (-23), until about 2.3 s after the microphone's start. A take begun 2.0 s after it had -26 dBFS in its
  first second instead of -60, and `Tighten.ends` took that for speech and cut nothing. Pauses stayed about 12 dB louder for
  the rest of the take (-40 instead of -52), because the automatic level's idea of the room climbs by only 1.3 dB a second.
- **What helps**: the chain passes over everything up to 0.5 s after the first sound (`VoiceChain.START_S`), and begins again
  when zeros come after a click. Skipping only the zeros is not enough: with a fade-in of 0.3 s and more the room was still
  as loud as the voice. With 0.5 s passed over, every start tried gave the same take: at once, 0.3 s of zeros, a click and
  zeros, 0.2 s of zeros and a fade-in of up to 0.6 s; rooms of -65 to -45 dBFS; a take from 1.5 s after the microphone.
- **Only before a take** (`VoiceChain.begin`): a microphone that gives zeros in a quiet room gives its first sound with the
  first word, and that word must not be passed over. The price
  (synthetic, take from 2.0 s, rooms of -65 and -55 dBFS, a fade-in of 0.3 s): a microphone whose sound begins by 1.6 s costs
  nothing; at 1.8 s the room is up to 11 dB louder in the take's first half second (-54 and -44 dBFS, still far under the
  voice at -23); only one that begins inside the take makes the room as loud as the voice again.
- In the emulator (run 51752435803, second attempt, 4 takes): the microphone -78 dBFS, the voice made of it -82 to -86 from the
  take's first quarter of a second on: the loud second is gone.
- The log line "QF rec microphone ready after N ms" says when the chain began. smoke.sh prints every take's level, the
  microphone's and the voice's, each quarter of a second.
