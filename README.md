![Ukulele Buddy playing Twinkle, Twinkle, Little Star, with the current and next chord drawn beside the words](images/play.webp)

# Ukulele Buddy

A ukulele songbook that plays along with you. Pick a song, press Play, and it shows the chord to hold now, the one coming next and when to change. It runs in your browser, with nothing to install and no account.

### [Open it and play](https://nrico.github.io/ukulele-buddy/)

## What it does

- **Plays along.** You hear a strummed ukulele at the tempo you choose, with a count-in and a click if you want them. Some songs have the melody too.
- **Shows the chords.** Every chord has a diagram marked easy, medium or hard. Click one to see another way to finger it.
- **Makes hard songs easier.** Swap in simpler chords, move the song to another key, or press **Easiest key** and let it look for one.
- **Listens.** Turn on the microphone and strum. When it hears the next chord, the page moves on, so you can play at your own pace.
- **Fits your ukulele.** High G or low G, right-handed or left-handed.
- **Takes your own songs.** Paste any song in ChordPro format, with chords in brackets, and it becomes a play-along page.

There are 13 strum patterns, and you can type your own: `D` is down, `U` is up, `X` is a chuck and `-` lets it ring.

| Key | What it does |
|---|---|
| Space | Play or pause. While listening, steps forward |
| ← and → | Step through the chords by hand. Page-turner pedals work too |

## The songs

![The song library, sorted with the easiest songs first](images/library.webp)

The library has 72 songs. **33 come with words**: folk songs, hymns, spirituals, holiday songs and old Hawaiian favorites that are in the US public domain. **The other 39 are popular songs still under copyright**, so they have chord progressions only, with no words and no melody. Public domain rules differ from country to country.

If you spot a wrong chord or a song that shouldn't be here, please open an issue.

## Private by design

The microphone sound is analyzed inside your browser. It isn't recorded or sent anywhere. Your settings and your last edited song are saved on your own computer.

## Run it yourself

It's two files. Download [`docs/index.html`](docs/index.html) and [`docs/songs.js`](docs/songs.js) into one folder and open `index.html`. To add songs for good, copy the format in `songs.js`.

## License

The program is under the [MIT License](LICENSE). It covers the code and not the popular songs, which belong to their writers.
