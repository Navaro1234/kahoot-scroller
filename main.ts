bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
    for (let index = 0; index < 5; index++) {
        music.play(music.createSoundExpression(
        WaveShape.Square,
        200,
        1,
        255,
        0,
        5000,
        SoundExpressionEffect.None,
        InterpolationCurve.Curve
        ), music.PlaybackMode.UntilDone)
    }
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
    for (let index = 0; index < 5; index++) {
        music.play(music.createSoundExpression(
        WaveShape.Noise,
        500,
        1,
        255,
        0,
        1000,
        SoundExpressionEffect.None,
        InterpolationCurve.Linear
        ), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.A, function () {
    keyboard.sendString(" ")
})
input.onButtonPressed(Button.AB, function () {
    media.sendCode(media.keys(media._MediaKey.vol_down))
})
input.onButtonPressed(Button.B, function () {
    media.sendCode(media.keys(media._MediaKey.vol_up))
})
keyboard.startKeyboardService()
media.startMediaService()
