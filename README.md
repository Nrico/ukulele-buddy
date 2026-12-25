![A song page: the words with chords above them, a big picture of the chord to hold, and one big play button at the bottom](images/play.webp)

# Ukulele Buddy

A ukulele songbook that plays along with you. Pick a song, hear how it goes, then strum it together as slowly as you like. It runs in your browser, with nothing to install and no account.

### [Open it and play](https://nrico.github.io/ukulele-buddy/)

## Three ways to play a song

- **Hear it.** The app plays the song while the chords light up, so you get the tune in your head.
- **Play along.** You hear a count-in, then you both strum at slow, medium or full speed.
- **At my pace.** The app goes quiet and listens through your microphone. It moves to the next chord when it hears you play it.

## If you're new to the ukulele

Start with the three songs at the top of the page. They use one chord, then two, then three. Every chord has a picture and a line in plain words, such as "Ring finger on A, fret 3". There's a tuner, and when you finish a song the app suggests one that adds few or no new chords.

## Choosing songs

![The first screen, with a ukulele you can strum, three starter songs and the full song list](images/songbook.webp)

Songs are grouped from first songs to challenging ones. Press the round button to hear one before you open it, or tick the chords you know to see only songs you can already play.

The library has 72 songs. **33 come with words**: folk songs, hymns, spirituals, holiday songs and old Hawaiian favorites that are in the US public domain. **The other 39 are popular songs still under copyright**, so they have chord progressions only, with no words and no melody. Public domain rules differ from country to country.

If you spot a wrong chord or a song that shouldn't be here, please open an issue.

## Make it yours

The **Adjust** button holds everything else: simpler chords, other keys, 13 strum patterns or your own, volume for each sound, high G or low G, and left-handed chord pictures. **Add your own song** takes any song with chords in brackets (ChordPro format).

| Key | What it does |
|---|---|
| Space | Play or pause. In At my pace, steps forward |
| ← and → | Step through the chords by hand. Page-turner pedals work too |

## Private by design

The microphone sound is analyzed inside your browser. It isn't recorded or sent anywhere. Your settings and your own songs are saved on your own computer.

## Run it yourself

It's plain HTML, CSS and JavaScript. Download the [`docs`](docs) folder and open `index.html`. To add songs for good, copy the format in `songs.js`.

## License

The program is under the [MIT License](LICENSE). It covers the code and not the popular songs, which belong to their writers.
