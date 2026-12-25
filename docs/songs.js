// Song library for Ukulele Buddy.
//
// Lyrics appear only for songs in the US public domain (traditional songs and
// anything published in 1930 or earlier). Popular songs still under copyright are
// chord progressions only; chord progressions themselves aren't copyrightable.
// Lines starting with "~" are the sung melody, one beat per note unless ":beats".

window.UKE_LIBRARY = [

/* ================================================================ Kids & sing-alongs */
{ id:'twinkle', cat:'Kids & sing-alongs', text:
`{title: Twinkle, Twinkle, Little Star}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 96}
{strum: D-D-D-D-}

[C]Twinkle, twinkle, [F:2]little [C:2]star,
~ C4 C4 G4 G4 | A4 A4 G4:2
[F:2]How I [C:2]wonder [G:2]what you [C:2]are!
~ F4 F4 E4 E4 | D4 D4 C4:2
[C:2]Up a-[F:2]bove the [C:2]world so [G:2]high,
~ G4 G4 F4 F4 | E4 E4 D4:2
[C:2]Like a [F:2]diamond [C:2]in the [G:2]sky.
~ G4 G4 F4 F4 | E4 E4 D4:2
[C]Twinkle, twinkle, [F:2]little [C:2]star,
~ C4 C4 G4 G4 | A4 A4 G4:2
[F:2]How I [C:2]wonder [G:2]what you [C:2]are!
~ F4 F4 E4 E4 | D4 D4 C4:2`},

{ id:'frere', cat:'Kids & sing-alongs', text:
`{title: Are You Sleeping? (Frère Jacques)}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 100}
{strum: D-D-D-D-}
{comment: Only one chord: a perfect first song. Try it as a round with a friend.}

[C]Are you sleeping, [C]are you sleeping,
~ C4 D4 E4 C4 | C4 D4 E4 C4
[C]Brother John? [C]Brother John?
~ E4 F4 G4:2 | E4 F4 G4:2
[C]Morning bells are ringing, [C]morning bells are ringing,
~ G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 | G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4
[C]Ding, dang, dong. [C]Ding, dang, dong.
~ C4 G3 C4:2 | C4 G3 C4:2`},

{ id:'rowboat', cat:'Kids & sing-alongs', text:
`{title: Row, Row, Row Your Boat}
{artist: Traditional}
{key: C}
{time: 6/8}
{tempo: 200}
{strum: D-----D-----}
{comment: In 6/8 the tempo counts eighth notes. Two chords, mostly C.}

[C:24]Row, row, row your boat, gently down the stream,
~ C4:3 C4:3 | C4:2 D4 E4:3 | E4:2 D4 E4:2 F4 | G4:6
[C:12]Merrily, merrily, merrily, merrily, [G7:6]life is but a [C:6]dream.
~ C5 C5 C5 G4 G4 G4 | E4 E4 E4 C4 C4 C4 | G4:2 F4 E4:2 D4 | C4:6`},

{ id:'mary', cat:'Kids & sing-alongs', text:
`{title: Mary Had a Little Lamb}
{artist: Sarah Josepha Hale, 1830}
{key: C}
{time: 4/4}
{tempo: 108}
{strum: D-D-D-D-}

[C:8]Mary had a little lamb, [G7:4]little lamb, [C:4]little lamb,
~ E4 D4 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 G4 G4:2
[C:8]Mary had a little lamb, its [G7:4]fleece was white as [C:4]snow.
~ E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4`},

{ id:'london', cat:'Kids & sing-alongs', text:
`{title: London Bridge Is Falling Down}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 108}
{strum: D-D-D-D-}

[C:8]London Bridge is falling down, [G7:4]falling down, [C:4]falling down,
~ G4:1.5 A4:0.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2
[C:8]London Bridge is falling down, [G7:4]my fair [C:4]lady.
~ G4:1.5 A4:0.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3`},

{ id:'birthday', cat:'Kids & sing-alongs', text:
`{title: Happy Birthday to You}
{artist: Patty & Mildred Hill (tune, 1893)}
{key: C}
{time: 3/4}
{pickup: 1}
{tempo: 100}
{strum: D-D-D-}
{comment: Swap "Na-me" for the birthday person's name.}

[:1]Hap-py [C:3]birth-day to [G7:3]you, hap-py [G7:3]birth-day to [C:3]you, hap-py
~ G4:0.75 G4:0.25 A4 G4 C5 | B4:2 G4:0.75 G4:0.25 | A4 G4 D5 | C5:2 G4:0.75 G4:0.25
[C7:3]birth-day dear [F:3]Na-me, hap-py [C:2]birth-day [G7:1]to [C:3]you!
~ G5 E5 C5 | B4 A4 F5:0.75 F5:0.25 | E5 C5 D5 | C5:3`},

{ id:'macdonald', cat:'Kids & sing-alongs', text:
`{title: Old MacDonald Had a Farm}
{artist: Traditional}
{key: G}
{time: 4/4}
{tempo: 120}
{strum: D-DUD-DU}
{comment: Keep going with more animals: pig (oink), duck (quack), horse (neigh)...}

[G:4]Old MacDonald [C:2]had a [G:2]farm, [G:2]E-I-[D7:2]E-I-[G:4]O!
And [G:4]on that farm he [C:2]had a [G:2]cow, [G:2]E-I-[D7:2]E-I-[G:4]O!
With a [G:8]moo-moo here and a moo-moo there, [G:8]here a moo, there a moo, everywhere a moo-moo,
[G:4]Old MacDonald [C:2]had a [G:2]farm, [G:2]E-I-[D7:2]E-I-[G:4]O!`},

{ id:'spider', cat:'Kids & sing-alongs', text:
`{title: The Itsy Bitsy Spider}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 100}
{strum: D-D-D-D-}

The [C:8]itsy bitsy spider climbed [G7:4]up the water [C:4]spout.
[C:8]Down came the rain and [G7:4]washed the spider [C:4]out.
[C:8]Out came the sun and [G7:4]dried up all the [C:4]rain,
And the [C:8]itsy bitsy spider climbed [G7:4]up the spout a-[C:4]gain.`},

{ id:'skiplou', cat:'Kids & sing-alongs', text:
`{title: Skip to My Lou}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 126}
{strum: D-DUD-DU}

{section: Chorus}
[C:8]Lou, Lou, skip to my Lou, [G7:8]Lou, Lou, skip to my Lou,
[C:8]Lou, Lou, skip to my Lou, [G7:4]skip to my Lou, my [C:4]darling.
{section: Verse}
[C:8]Fly's in the buttermilk, shoo, fly, shoo, [G7:8]fly's in the buttermilk, shoo, fly, shoo,
[C:8]Fly's in the buttermilk, shoo, fly, shoo, [G7:4]skip to my Lou, my [C:4]darling.
[C:8]Lost my partner, what'll I do? [G7:8]Lost my partner, what'll I do?
[C:8]Lost my partner, what'll I do? [G7:4]Skip to my Lou, my [C:4]darling.`},

/* ================================================================ Campfire & folk */
{ id:'susanna', cat:'Campfire & folk', text:
`{title: Oh! Susanna}
{artist: Stephen Foster, 1848}
{key: E}
{time: 4/4}
{tempo: 112}
{strum: D-DU-UDU}
{comment: Written in E, which is awkward on ukulele. Try "Easiest key" or "Simpler chords".}

I [E:8]come from Alabama with my [B7:4]banjo on my [E:4]knee,
I'm [E:8]going to Louisiana, my [B7:8]true love for to see.
It [E:8]rained all night the day I left, the [B7:8]weather it was dry,
The [E:8]sun so hot I froze to death, Su-[B7:4]sanna, don't you [E:4]cry.

{start_of_chorus}
[A:8]Oh, Susanna, [E:4]oh, don't you [B7:4]cry for me,
For I [E:8]come from Alabama with my [B7:4]banjo on my [E:4]knee.
{end_of_chorus}`},

{ id:'clementine', cat:'Campfire & folk', text:
`{title: Clementine}
{artist: Traditional, 1884}
{key: C}
{time: 3/4}
{tempo: 120}
{strum: D-D-D-}

In a [C:9]cavern, in a canyon, excavating for a [G7:3]mine,
Dwelt a [C:6]miner, forty-niner, and his [G7:3]daughter Clemen-[C:3]tine.

{start_of_chorus}
Oh my [C:9]darling, oh my darling, oh my darling Clemen-[G7:3]tine,
You are [C:6]lost and gone forever, dreadful [G7:3]sorry, Clemen-[C:3]tine.
{end_of_chorus}

Light she [C:9]was and like a fairy, and her shoes were number [G7:3]nine,
Herring [C:6]boxes without topses, sandals [G7:3]were for Clemen-[C:3]tine.`},

{ id:'range', cat:'Campfire & folk', text:
`{title: Home on the Range}
{artist: Brewster Higley, 1872}
{key: C}
{time: 3/4}
{tempo: 112}
{strum: D-D-D-}

Oh, give me a [C:6]home where the [F:6]buffalo roam, where the [C:6]deer and the antelope [G7:6]play,
Where [C:6]seldom is heard a dis-[F:6]couraging word, and the [C:3]skies are [G7:3]not cloudy all [C:6]day.

{start_of_chorus}
[G7:3]Home, [C:3]home on the [F:6]range, where the [C:6]deer and the antelope [G7:6]play,
Where [C:6]seldom is heard a dis-[F:6]couraging word, and the [C:3]skies are [G7:3]not cloudy all [C:6]day.
{end_of_chorus}`},

{ id:'redriver', cat:'Campfire & folk', text:
`{title: Red River Valley}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 100}
{strum: D-DUD-DU}

From this [C:12]valley they say you are [G7:4]going,
We will [G7:8]miss your bright eyes and sweet [C:8]smile,
For they [C:8]say you are taking the [F:8]sunshine
That has [C:4]brightened our [G7:4]pathway a [C:8]while.

{start_of_chorus}
Come and [C:12]sit by my side if you [G7:4]love me,
Do not [G7:8]hasten to bid me a-[C:8]dieu,
But re-[C:8]member the Red River [F:8]Valley,
And the [C:4]cowboy who [G7:4]loved you so [C:8]true.
{end_of_chorus}`},

{ id:'mountain', cat:'Campfire & folk', text:
`{title: She'll Be Coming 'Round the Mountain}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 126}
{strum: D-DUD-DU}

She'll be [C:16]coming 'round the mountain when she comes,
She'll be [C:8]coming 'round the mountain when she [G7:8]comes,
She'll be [C:8]coming 'round the mountain, she'll be [F:8]coming 'round the mountain,
She'll be [G7:8]coming 'round the mountain when she [C:8]comes.

She'll be [C:16]driving six white horses when she comes,
She'll be [C:8]driving six white horses when she [G7:8]comes,
She'll be [C:8]driving six white horses, she'll be [F:8]driving six white horses,
She'll be [G7:8]driving six white horses when she [C:8]comes.`},

{ id:'valley', cat:'Campfire & folk', text:
`{title: Down in the Valley}
{artist: Traditional}
{key: C}
{time: 3/4}
{tempo: 100}
{strum: D-D-D-}
{comment: Just two chords, C and G7.}

Down in the [C:6]valley, the valley so [G7:6]low,
Hang your head [G7:6]over, hear the wind [C:6]blow.
Hear the wind [C:6]blow, dear, hear the wind [G7:6]blow,
Hang your head [G7:6]over, hear the wind [C:6]blow.

Roses love [C:6]sunshine, violets love [G7:6]dew,
Angels in [G7:6]heaven know I love [C:6]you.`},

/* ================================================================ Spirituals & hymns */
{ id:'grace', cat:'Spirituals & hymns', text:
`{title: Amazing Grace}
{artist: John Newton, 1779}
{key: F}
{time: 3/4}
{tempo: 92}
{strum: D-D-D-}

A-[F:3]mazing [F7:3]grace, how [Bb:3]sweet the [F:9]sound, that saved a wretch like [C:6]me.
I [F:3]once was [F7:3]lost, but [Bb:3]now am [F:3]found, was [Dm:3]blind, but [C:3]now I [F:6]see.

'Twas [F:3]grace that [F7:3]taught my [Bb:3]heart to [F:9]fear, and grace my fears re-[C:6]lieved.
How [F:3]precious [F7:3]did that [Bb:3]grace ap-[F:3]pear the [Dm:3]hour I [C:3]first be-[F:6]lieved.`},

{ id:'joyful', cat:'Spirituals & hymns', text:
`{title: Joyful, Joyful, We Adore Thee (Ode to Joy)}
{artist: Beethoven, words Henry van Dyke 1907}
{key: C}
{time: 4/4}
{tempo: 100}
{strum: D-D-D-D-}

[C:4]Joyful, joyful, [G7:4]we adore Thee,
~ E4 E4 F4 G4 | G4 F4 E4 D4
[C:4]God of glory, [G7:4]Lord of love;
~ C4 C4 D4 E4 | E4:1.5 D4:0.5 D4:2
[C:4]Hearts unfold like [G7:4]flowers before Thee,
~ E4 E4 F4 G4 | G4 F4 E4 D4
[C:4]Opening to the [G7:2]sun a-[C:2]bove.
~ C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2
[G7:4]Melt the clouds of [C:4]sin and sadness;
~ D4 D4 E4 C4 | D4 E4:0.5 F4:0.5 E4 C4
[G7:4]Drive the dark of [C:2]doubt a-[G7:2]way;
~ D4 E4:0.5 F4:0.5 E4 D4 | C4 D4 G3:2
[C:4]Giver of im-[G7:4]mortal gladness,
~ E4 E4 F4 G4 | G4 F4 E4 D4
[C:4]Fill us with the [G7:2]light of [C:2]day!
~ C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2`},

{ id:'saints', cat:'Spirituals & hymns', text:
`{title: When the Saints Go Marching In}
{artist: Traditional}
{key: C}
{time: 4/4}
{tempo: 132}
{strum: D-DUD-DU}

Oh, when the [C:16]saints go marching in,
Oh, when the [C:8]saints go marching [G7:8]in,
Oh, [C:4]Lord, I [C7:4]want to [F:8]be in that number,
When the [C:4]saints go [G7:4]marching [C:8]in.

Oh, when the [C:16]sun refuse to shine,
Oh, when the [C:8]sun refuse to [G7:8]shine,
Oh, [C:4]Lord, I [C7:4]want to [F:8]be in that number,
When the [C:4]sun re-[G7:4]fuse to [C:8]shine.`},

{ id:'swinglow', cat:'Spirituals & hymns', text:
`{title: Swing Low, Sweet Chariot}
{artist: Traditional spiritual}
{key: C}
{time: 4/4}
{tempo: 76}
{strum: D-D-D-DU}

{start_of_chorus}
[C:4]Swing low, sweet [F:2]chari-[C:2]ot, [C:4]coming for to carry me [G7:4]home,
[C:4]Swing low, sweet [F:2]chari-[C:2]ot, [C:4]coming for to [G7:2]carry me [C:2]home.
{end_of_chorus}

I [C:4]looked over Jordan, and [F:2]what did I [C:2]see, [C:4]coming for to carry me [G7:4]home?
A [C:4]band of angels [F:2]coming after [C:2]me, [C:4]coming for to [G7:2]carry me [C:2]home.`},

{ id:'michael', cat:'Spirituals & hymns', text:
`{title: Michael, Row the Boat Ashore}
{artist: Traditional spiritual}
{key: C}
{time: 4/4}
{tempo: 96}
{strum: D-DUD-DU}

[C:8]Michael, row the boat a-[F:4]shore, halle-[C:4]lujah!
[C:8]Michael, row the boat a-[G7:4]shore, halle-[C:4]lujah!

[C:8]Sister, help to trim the [F:4]sail, halle-[C:4]lujah!
[C:8]Sister, help to trim the [G7:4]sail, halle-[C:4]lujah!

The [C:8]river is deep and the river is [F:4]wide, halle-[C:4]lujah!
[C:8]Milk and honey on the [G7:4]other side, halle-[C:4]lujah!`},

{ id:'riverside', cat:'Spirituals & hymns', text:
`{title: Down by the Riverside}
{artist: Traditional spiritual}
{key: C}
{time: 4/4}
{tempo: 120}
{strum: D-DUD-DU}

I'm gonna [C:16]lay down my burden, down by the riverside,
Down by the [G7:8]riverside, down by the [C:8]riverside,
I'm gonna [C:16]lay down my burden, down by the riverside,
[G7:8]Ain't gonna study war no [C:8]more.

{start_of_chorus}
I ain't gonna [F:8]study war no more, I [C:8]ain't gonna study war no more,
[G7:8]Ain't gonna study war no [C:8]more.
I ain't gonna [F:8]study war no more, I [C:8]ain't gonna study war no more,
[G7:8]Ain't gonna study war no [C:8]more.
{end_of_chorus}`},

{ id:'kumbaya', cat:'Spirituals & hymns', text:
`{title: Kumbaya}
{artist: Traditional spiritual}
{key: C}
{time: 4/4}
{tempo: 80}
{strum: D-D-D-D-}

[C:4]Kum ba yah, my Lord, [F:2]kum ba [C:2]yah,
[C:4]Kum ba yah, my Lord, [G7:4]kum ba yah,
[C:4]Kum ba yah, my Lord, [F:2]kum ba [C:2]yah,
Oh, [F:2]Lord, [C:2]kum ba [G7:2]ya-[C:2]ah.

[C:4]Someone's singing, Lord, [F:2]kum ba [C:2]yah,
[C:4]Someone's singing, Lord, [G7:4]kum ba yah,
[C:4]Someone's singing, Lord, [F:2]kum ba [C:2]yah,
Oh, [F:2]Lord, [C:2]kum ba [G7:2]ya-[C:2]ah.`},

{ id:'littlelight', cat:'Spirituals & hymns', text:
`{title: This Little Light of Mine}
{artist: Traditional spiritual}
{key: C}
{time: 4/4}
{tempo: 112}
{strum: D-DU-UDU}

[C:8]This little light of mine, I'm gonna let it shine,
[C7:8]This little light of mine, I'm [F:4]gonna let it [C:4]shine,
[C:8]This little light of mine, I'm gonna [A7:8]let it shine,
Let it [C:4]shine, let it [G7:4]shine, let it [C:8]shine.

[C:8]Everywhere I go, I'm gonna let it shine,
[C7:8]Everywhere I go, I'm [F:4]gonna let it [C:4]shine,
[C:8]Everywhere I go, I'm gonna [A7:8]let it shine,
Let it [C:4]shine, let it [G7:4]shine, let it [C:8]shine.`},

/* ================================================================ Holiday */
{ id:'jingle', cat:'Holiday', text:
`{title: Jingle Bells}
{artist: James Lord Pierpont, 1857}
{key: C}
{time: 4/4}
{tempo: 120}
{strum: D-DUD-DU}

[C:12]Dashing through the snow in a one-horse open [F:4]sleigh,
[F:4]O'er the fields we [G7:8]go, laughing all the [C:4]way.
[C:12]Bells on bobtail ring, making spirits [F:4]bright,
What [F:4]fun it is to [G7:8]ride and sing a sleighing song to-[C:4]night!

{start_of_chorus}
[C:16]Jingle bells, jingle bells, jingle all the way!
~ E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4
[F:4]Oh, what fun it [C:4]is to ride in a [D7:4]one-horse open [G7:4]sleigh, hey!
~ F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | E4 D4 D4 E4 | D4:2 G4:2
[C:16]Jingle bells, jingle bells, jingle all the way!
~ E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4
[F:4]Oh, what fun it [C:4]is to ride in a [G7:4]one-horse open [C:4]sleigh!
~ F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | G4 G4 F4 D4 | C4:4
{end_of_chorus}`},

{ id:'silentnight', cat:'Holiday', text:
`{title: Silent Night}
{artist: Franz Gruber, 1818}
{key: C}
{time: 3/4}
{tempo: 84}
{strum: D-D-D-}

[C:12]Silent night, holy night,
~ G4:1.5 A4:0.5 G4 | E4:3 | G4:1.5 A4:0.5 G4 | E4:3
[G7:6]All is calm, [C:6]all is bright,
~ D5:2 D5 | B4:3 | C5:2 C5 | G4:3
[F:6]Round yon virgin [C:6]mother and child,
~ A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3
[F:6]Holy infant so [C:6]tender and mild,
~ A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3
[G7:6]Sleep in heavenly [C:6]peace,
~ D5:2 D5 | F5:1.5 D5:0.5 B4 | C5:3 | E5:3
[C:3]Sleep in [G7:3]heavenly [C:6]peace.
~ C5:1.5 G4:0.5 E4 | G4:1.5 F4:0.5 D4 | C4:6`},

{ id:'wewish', cat:'Holiday', text:
`{title: We Wish You a Merry Christmas}
{artist: Traditional}
{key: C}
{time: 3/4}
{pickup: 1}
{tempo: 132}
{strum: D-D-D-}

[:1]We [C:3]wish you a merry [F:3]Christmas, we [D7:3]wish you a merry [G7:3]Christmas, we
~ G4 | C5 C5:0.5 D5:0.5 C5:0.5 B4:0.5 | A4 A4 A4 | D5 D5:0.5 E5:0.5 D5:0.5 C5:0.5 | B4 G4 G4
[E7:3]wish you a merry [Am:3]Christmas and a [F:1]hap-[G7:2]py New [C:3]Year!
~ E5 E5:0.5 F5:0.5 E5:0.5 D5:0.5 | C5 A4 G4:0.5 G4:0.5 | A4 D5 B4 | C5:3`},

{ id:'housetop', cat:'Holiday', text:
`{title: Up on the Housetop}
{artist: Benjamin Hanby, 1864}
{key: C}
{time: 4/4}
{tempo: 120}
{strum: D-DUD-DU}

[C:8]Up on the housetop, reindeer pause, [F:4]out jumps good old [C:4]Santa Claus,
[C:8]Down through the chimney with lots of toys, [G7:8]all for the little ones' Christmas joys.

{start_of_chorus}
[F:4]Ho, ho, ho! [C:4]Who wouldn't go? [G7:4]Ho, ho, ho! [C:4]Who wouldn't go?
[C:4]Up on the housetop, [F:4]click, click, click, [C:4]down through the chimney with [G7:2]good Saint [C:2]Nick.
{end_of_chorus}`},

{ id:'auldlang', cat:'Holiday', text:
`{title: Auld Lang Syne}
{artist: Robert Burns, 1788}
{key: C}
{time: 4/4}
{pickup: 1}
{tempo: 84}
{strum: D-D-D-D-}

[:1]Should [C:4]auld acquaintance [G7:4]be forgot, and [C:4]never brought to [F:4]mind?
Should [C:4]auld acquaintance [G7:4]be forgot, and [F:2]auld [G7:2]lang [C:4]syne?

{start_of_chorus}
For [C:4]auld lang syne, my [G7:4]dear, for [C:4]auld lang [F:4]syne,
We'll [C:4]take a cup o' [G7:4]kindness yet, for [F:2]auld [G7:2]lang [C:4]syne.
{end_of_chorus}`},

/* ================================================================ Hawaiian & vintage uke */
{ id:'alohaoe', cat:'Hawaiian & vintage uke', text:
`{title: Aloha 'Oe (chorus)}
{artist: Queen Lili'uokalani, 1878}
{key: C}
{time: 4/4}
{tempo: 76}
{strum: D-DU-UDU}

[C:8]Aloha 'oe, [G7:8]aloha 'oe,
E ke [C:8]onaona noho i ka [C7:8]lipo,
[F:4]One fond em-[C:4]brace, a [G7:4]ho'i a'e [C:4]au,
[F:4]Until we [G7:4]meet a-[C:8]gain.`},

{ id:'fivefoot', cat:'Hawaiian & vintage uke', text:
`{title: Five Foot Two, Eyes of Blue}
{artist: Ray Henderson, Sam Lewis & Joe Young, 1925}
{key: C}
{time: 4/4}
{tempo: 160}
{strum: D-DU-UDU}
{comment: A classic 1920s uke song. The chords walk around the circle: C, E7, A7, D7, G7.}

[C:8]Five foot two, [E7:8]eyes of blue, but [A7:16]oh, what those five foot could do,
[D7:8]Has any-[G7:8]body [C:8]seen my girl? [G7:8]
[C:8]Turned up nose, [E7:8]turned down hose, [A7:16]never had no other beaus,
[D7:8]Has any-[G7:8]body [C:16]seen my girl?

[E7:16]Now if you run into a five foot two [A7:16]covered with fur,
[D7:16]Diamond rings and all those things, [G7:16]betcha life it isn't her!

But [C:8]could she love, [E7:8]could she woo, [A7:16]could she, could she, could she coo?
[D7:8]Has any-[G7:8]body [C:16]seen my girl?`},

{ id:'sweetheart', cat:'Hawaiian & vintage uke', text:
`{title: Let Me Call You Sweetheart}
{artist: Leo Friedman & Beth Slater Whitson, 1910}
{key: C}
{time: 3/4}
{tempo: 108}
{strum: D-D-D-}

[C:12]Let me call you sweetheart, [D7:12]I'm in love with you.
[G7:12]Let me hear you whisper [C:12]that you love me too.
[C:12]Keep the love-light glowing [D7:12]in your eyes so true.
[F:6]Let me call you [C:6]sweetheart, [G7:6]I'm in love with [C:6]you.`},

{ id:'ballgame', cat:'Hawaiian & vintage uke', text:
`{title: Take Me Out to the Ball Game}
{artist: Albert Von Tilzer & Jack Norworth, 1908}
{key: C}
{time: 3/4}
{tempo: 160}
{strum: D-D-D-}

[C:6]Take me out to the [G7:6]ball game, [C:6]take me out with the [G7:6]crowd,
[A7:6]Buy me some peanuts and [Dm:6]Cracker Jack, I [D7:6]don't care if I never get [G7:6]back.
Let me [C:6]root, root, root for the [G7:6]home team, if they [C:6]don't win, it's a [C7:6]shame,
For it's [F:6]one, two, [D7:6]three strikes, you're [C:3]out at the [G7:3]old ball [C:6]game!`},

{ id:'daisy', cat:'Hawaiian & vintage uke', text:
`{title: Daisy Bell (Bicycle Built for Two)}
{artist: Harry Dacre, 1892}
{key: C}
{time: 3/4}
{tempo: 132}
{strum: D-D-D-}

[C:12]Daisy, Daisy, [F:6]give me your answer [C:6]do.
[G7:6]I'm half [C:6]crazy, [D7:6]all for the love of [G7:6]you.
It [C:6]won't be a stylish [F:6]marriage, I [C:6]can't afford a [G7:6]carriage,
But you'll [C:6]look sweet up-[G7:6]on the seat of a [C:3]bicycle [G7:3]built for [C:6]two.`},

/* ================================================================ Classic & modern hits (chords only) */
{ id:'imyours', cat:'Modern hits (chords only)', text:
`{title: I'm Yours}
{artist: Jason Mraz, 2008}
{key: C}
{time: 4/4}
{tempo: 150}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in B, so set Key to −1 to play along, or paste your own lyric sheet with Edit.}

{section: Verse and chorus (the same four chords throughout)}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F]`},

{ id:'letitbe', cat:'Classic hits (chords only)', text:
`{title: Let It Be}
{artist: The Beatles, 1970}
{key: C}
{time: 4/4}
{tempo: 72}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[C]   [G]   [Am]   [F]
[C]   [G]   [F:2]   [C:2]
{section: Chorus}
[Am]   [G]   [F]   [C]
[C]   [G]   [F:2]   [C:2]`},

{ id:'standbyme', cat:'Classic hits (chords only)', text:
`{title: Stand by Me}
{artist: Ben E. King, 1961}
{key: C}
{time: 4/4}
{tempo: 118}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in A: set Key to −3 to play along.}

{section: Verse and chorus}
[C:8]   [Am:8]   [F]   [G]   [C:8]`},

{ id:'countryroads', cat:'Classic hits (chords only)', text:
`{title: Take Me Home, Country Roads}
{artist: John Denver, 1971}
{key: G}
{time: 4/4}
{tempo: 82}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in A: set Key to +2 to play along.}

{section: Verse}
[G]   [Em]   [D]   [C]
[G]   [Em]   [D]   [C]
{section: Chorus}
[G]   [D]   [Em]   [C]
[G]   [D]   [C]   [G]`},

{ id:'wagonwheel', cat:'Modern hits (chords only)', text:
`{title: Wagon Wheel}
{artist: Old Crow Medicine Show, 2004}
{key: G}
{time: 4/4}
{tempo: 146}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in A: set Key to +2 to play along.}

{section: Verse and chorus (same progression)}
[G]   [D]   [Em]   [C]
[G]   [D]   [C:8]`},

{ id:'heavensdoor', cat:'Classic hits (chords only)', text:
`{title: Knockin' on Heaven's Door}
{artist: Bob Dylan, 1973}
{key: G}
{time: 4/4}
{tempo: 68}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse and chorus}
[G]   [D]   [Am:8]
[G]   [D]   [C:8]`},

{ id:'browneyed', cat:'Classic hits (chords only)', text:
`{title: Brown Eyed Girl}
{artist: Van Morrison, 1967}
{key: G}
{time: 4/4}
{tempo: 150}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[G]   [C]   [G]   [D]
[G]   [C]   [G]   [D]
{section: Chorus}
[C]   [D]   [G]   [Em]
[C]   [D]   [G]   [D]
{section: "Sha la la" tag}
[G]   [C]   [G]   [D]`},

{ id:'jetplane', cat:'Classic hits (chords only)', text:
`{title: Leaving on a Jet Plane}
{artist: John Denver, 1966}
{key: G}
{time: 4/4}
{tempo: 100}
{strum: D-DUD-DU}
{comment: Chords only: the lyrics are copyrighted.}

{section: Verse}
[G]   [C]   [G]   [C]
[G]   [C]   [D:8]
{section: Chorus}
[G]   [C]   [G]   [C]
[G]   [C]   [D:8]`},

{ id:'badmoon', cat:'Classic hits (chords only)', text:
`{title: Bad Moon Rising}
{artist: Creedence Clearwater Revival, 1969}
{key: D}
{time: 4/4}
{tempo: 180}
{strum: D-DUD-DU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[D:2]   [A:2]   [G:2]   [D:6]
[D:2]   [A:2]   [G:2]   [D:6]
{section: Chorus}
[G:8]   [D:8]
[A:4]   [G:4]   [D:8]`},

{ id:'hallelujah', cat:'Classic hits (chords only)', text:
`{title: Hallelujah}
{artist: Leonard Cohen, 1984}
{key: C}
{time: 6/8}
{tempo: 140}
{strum: D-D-D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. Each chord gets one bar (two pulses).}

{section: Verse}
[C:12]   [Am:12]   [C:12]   [Am:12]
[F:12]   [G:12]   [C:12]   [G:12]
[C:12]   [F:6]   [G:6]   [Am:12]   [F:12]
[G:12]   [E7:12]   [Am:24]
{section: Chorus}
[F:24]   [Am:24]   [F:24]
[C:12]   [G:12]   [C:24]`},

{ id:'cantfalling', cat:'Classic hits (chords only)', text:
`{title: Can't Help Falling in Love}
{artist: Elvis Presley, 1961}
{key: C}
{time: 3/4}
{tempo: 96}
{strum: D-DUDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in D: set Key to +2 to play along.}

{section: Verse}
[C:6]   [Em:6]   [Am:12]
[F:6]   [C:6]   [G:12]
[F:6]   [G:6]   [Am:6]   [F:6]
[C:6]   [G:6]   [C:12]`},

{ id:'riptide', cat:'Modern hits (chords only)', text:
`{title: Riptide}
{artist: Vance Joy, 2013}
{key: Am}
{time: 4/4}
{tempo: 100}
{strum: D-DUDUDU}
{comment: Chords only: the lyrics are copyrighted. This is the main loop that runs through most of the song.}

{section: Main loop}
[Am]   [G]   [C:8]
[Am]   [G]   [C:8]`},

{ id:'twistshout', cat:'Classic hits (chords only)', text:
`{title: Twist and Shout}
{artist: The Isley Brothers / The Beatles, 1962}
{key: C}
{time: 4/4}
{tempo: 124}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The Beatles recording is in D: set Key to +2.}

{section: The whole song (one loop)}
[C:2]   [F:2]   [G:4]
[C:2]   [F:2]   [G:4]`},

{ id:'soulsister', cat:'Modern hits (chords only)', text:
`{title: Hey, Soul Sister}
{artist: Train, 2009}
{key: C}
{time: 4/4}
{tempo: 97}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in E: set Key to +4 to play along.}

{section: Verse and chorus loop}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F:2]   [G:2]`},

/* ================================================================ Modern hits (chords only) */
{ id:'shapeofyou', cat:'Modern hits (chords only)', text:
`{title: Shape of You}
{artist: Ed Sheeran, 2017}
{key: Am}
{time: 4/4}
{tempo: 96}
{strum: D-XUD-XU}
{comment: Chords only: the lyrics are copyrighted. The recording is in C#m: set Key to +4 to play along.}

{section: The loop under the whole song}
[Am]   [Dm]   [F]   [G]
[Am]   [Dm]   [F]   [G]`},
{ id:'perfect', cat:'Modern hits (chords only)', text:
`{title: Perfect}
{artist: Ed Sheeran, 2017}
{key: G}
{time: 6/8}
{tempo: 189}
{strum: D-D-U-D-D-U-}
{comment: Chords only: the lyrics are copyrighted. The recording is in Ab: set Key to +1. Tempo counts eighth notes.}

{section: Verse}
[G:12]   [Em:12]   [C:12]   [D:12]
[G:12]   [Em:12]   [C:12]   [D:12]
{section: Chorus}
[Em:12]   [C:12]   [G:12]   [D:12]
[Em:12]   [C:12]   [G:12]   [D:12]`},
{ id:'thinkingoutloud', cat:'Modern hits (chords only)', text:
`{title: Thinking Out Loud}
{artist: Ed Sheeran, 2014}
{key: D}
{time: 4/4}
{tempo: 79}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse and chorus loop}
[D]   [D]   [G]   [A]
[D]   [D]   [G]   [A]`},
{ id:'photograph', cat:'Modern hits (chords only)', text:
`{title: Photograph}
{artist: Ed Sheeran, 2014}
{key: C}
{time: 4/4}
{tempo: 108}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in E: set Key to +4.}

{section: Verse and chorus loop}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F]`},
{ id:'someonelikeyou', cat:'Modern hits (chords only)', text:
`{title: Someone Like You}
{artist: Adele, 2011}
{key: C}
{time: 4/4}
{tempo: 67}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. The recording is in A: set Key to −3.}

{section: Verse and chorus loop}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F]`},
{ id:'someoneyouloved', cat:'Modern hits (chords only)', text:
`{title: Someone You Loved}
{artist: Lewis Capaldi, 2019}
{key: C}
{time: 4/4}
{tempo: 110}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. The recording is in Db: set Key to +1.}

{section: Verse and chorus loop}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F]`},
{ id:'countingstars', cat:'Modern hits (chords only)', text:
`{title: Counting Stars}
{artist: OneRepublic, 2013}
{key: Am}
{time: 4/4}
{tempo: 122}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in C#m: set Key to +4.}

{section: The loop under the whole song}
[Am]   [C]   [G]   [F]
[Am]   [C]   [G]   [F]`},
{ id:'demons', cat:'Modern hits (chords only)', text:
`{title: Demons}
{artist: Imagine Dragons, 2012}
{key: C}
{time: 4/4}
{tempo: 90}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. The recording is in Eb: set Key to +3.}

{section: Verse and chorus loop}
[C]   [G]   [Am]   [F]
[C]   [G]   [Am]   [F]`},
{ id:'wakemeup', cat:'Modern hits (chords only)', text:
`{title: Wake Me Up}
{artist: Avicii, 2013}
{key: Am}
{time: 4/4}
{tempo: 124}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in Bm: set Key to +2.}

{section: Verse and chorus loop}
[Am]   [F]   [C]   [G]
[Am]   [F]   [C]   [G]`},
{ id:'despacito', cat:'Modern hits (chords only)', text:
`{title: Despacito}
{artist: Luis Fonsi ft. Daddy Yankee, 2017}
{key: Am}
{time: 4/4}
{tempo: 89}
{strum: D-XUD-XU}
{comment: Chords only: the lyrics are copyrighted. The recording is in Bm: set Key to +2.}

{section: The loop under the whole song}
[Am]   [F]   [C]   [G]
[Am]   [F]   [C]   [G]`},
{ id:'blindinglights', cat:'Modern hits (chords only)', text:
`{title: Blinding Lights}
{artist: The Weeknd, 2019}
{key: Am}
{time: 4/4}
{tempo: 171}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in F minor: set Key to −4.}

{section: The loop under the whole song}
[Am:8]   [Em:8]   [G:8]   [D:8]`},
{ id:'staywithme', cat:'Modern hits (chords only)', text:
`{title: Stay With Me}
{artist: Sam Smith, 2014}
{key: C}
{time: 4/4}
{tempo: 84}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse and chorus loop}
[Am]   [F]   [C:8]
[Am]   [F]   [C:8]`},
{ id:'somebody', cat:'Modern hits (chords only)', text:
`{title: Somebody That I Used to Know}
{artist: Gotye ft. Kimbra, 2011}
{key: Dm}
{time: 4/4}
{tempo: 129}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[Dm]   [C]   [Dm]   [C]
[Dm]   [C]   [Dm]   [C]
{section: Chorus}
[Dm]   [C]   [Bb]   [C]
[Dm]   [C]   [Bb]   [C]`},
{ id:'shakeitoff', cat:'Modern hits (chords only)', text:
`{title: Shake It Off}
{artist: Taylor Swift, 2014}
{key: G}
{time: 4/4}
{tempo: 160}
{strum: D-DUDUDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: The loop under the whole song}
[Am]   [C]   [G:8]
[Am]   [C]   [G:8]`},
{ id:'vivalavida', cat:'Modern hits (chords only)', text:
`{title: Viva la Vida}
{artist: Coldplay, 2008}
{key: G}
{time: 4/4}
{tempo: 138}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. The recording is in Ab: set Key to +1.}

{section: The loop under the whole song}
[C]   [D]   [G]   [Em]
[C]   [D]   [G]   [Em]`},
{ id:'royals', cat:'Modern hits (chords only)', text:
`{title: Royals}
{artist: Lorde, 2013}
{key: D}
{time: 4/4}
{tempo: 85}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording. The verses sit on D; the chorus moves.}

{section: Verse}
[D:16]
{section: Chorus}
[D]   [C]   [G:8]
[D]   [C]   [G:8]`},
{ id:'rollingdeep', cat:'Modern hits (chords only)', text:
`{title: Rolling in the Deep}
{artist: Adele, 2010}
{key: Am}
{time: 4/4}
{tempo: 105}
{strum: D-DUD-DU}
{comment: Chords only: the lyrics are copyrighted. The recording is in C minor: set Key to +3.}

{section: Verse}
[Am]   [Em]   [G:8]
[Am]   [Em]   [G:8]
{section: Chorus}
[F]   [G]   [Em]   [F]   [G]   [F]   [G:8]`},
{ id:'allofme', cat:'Modern hits (chords only)', text:
`{title: All of Me}
{artist: John Legend, 2013}
{key: G}
{time: 4/4}
{tempo: 63}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. The recording is in Ab: set Key to +1.}

{section: Verse}
[Em]   [C]   [G]   [D]
[Em]   [C]   [G]   [D]
{section: Chorus}
[G]   [Em]   [C]   [D]
[G]   [Em]   [C]   [D]`},
{ id:'countonme', cat:'Modern hits (chords only)', text:
`{title: Count on Me}
{artist: Bruno Mars, 2010}
{key: C}
{time: 4/4}
{tempo: 89}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse and chorus}
[C]   [Em]   [Am]   [G]
[F]   [G]   [C:8]`},
{ id:'letitgo', cat:'Modern hits (chords only)', text:
`{title: Let It Go (chorus)}
{artist: Idina Menzel, Frozen, 2013}
{key: C}
{time: 4/4}
{tempo: 137}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. The recording is in Ab: set Key to −4.}

{section: Chorus}
[F]   [C]   [G]   [Am]
[F]   [C]   [G]   [Am]`},
{ id:'hohey', cat:'Modern hits (chords only)', text:
`{title: Ho Hey}
{artist: The Lumineers, 2012}
{key: C}
{time: 4/4}
{tempo: 80}
{strum: D-D-D-D-}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[C:8]   [F]   [C]
[C:8]   [F]   [C]
{section: Chorus}
[Am]   [G]   [C:8]
[Am]   [G]   [C:8]`},
{ id:'delilah', cat:'Modern hits (chords only)', text:
`{title: Hey There Delilah}
{artist: Plain White T's, 2005}
{key: D}
{time: 4/4}
{tempo: 104}
{strum: D-DUDUDU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: Verse}
[D]   [F#m]   [D]   [F#m]
[Bm]   [G]   [A]   [Bm]`},
{ id:'islandsun', cat:'Modern hits (chords only)', text:
`{title: Island in the Sun}
{artist: Weezer, 2001}
{key: G}
{time: 4/4}
{tempo: 112}
{strum: D-DU-UDU}
{comment: Chords only: the lyrics are copyrighted. }

{section: The loop under the whole song}
[Em]   [Am]   [D]   [G]
[Em]   [Am]   [D]   [G]`},
{ id:'wonderwall', cat:'Modern hits (chords only)', text:
`{title: Wonderwall}
{artist: Oasis, 1995}
{key: Em}
{time: 4/4}
{tempo: 87}
{strum: D-DUDUDU}
{comment: Chords only: the lyrics are copyrighted. The recording is in F#m: set Key to +2. Simplified from Em7, G, Dsus4 and A7sus4.}

{section: Verse loop}
[Em]   [G]   [D]   [A]
[Em]   [G]   [D]   [A]`},
{ id:'zombie', cat:'Modern hits (chords only)', text:
`{title: Zombie}
{artist: The Cranberries, 1994}
{key: Em}
{time: 4/4}
{tempo: 84}
{strum: D-D-D-DU}
{comment: Chords only: the lyrics are copyrighted. Same key as the recording.}

{section: The loop under the whole song}
[Em]   [C]   [G]   [D]
[Em]   [C]   [G]   [D]`}
];
