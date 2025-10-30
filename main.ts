basic.forever(function () {
    if (input.lightLevel() < 30) {
        music.play(music.stringPlayable("C5 C5 C5 C5 C5 C5 A A ", 500), music.PlaybackMode.UntilDone)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # # # #
            # . . . #
            `)
        music.play(music.tonePlayable(988, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
    } else {
        basic.clearScreen()
        music.stopAllSounds()
    }
})
