basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        music.ringTone(input.lightLevel() * 5)
    } else {
        music.rest(music.beat(BeatFraction.Sixteenth))
    }
})
