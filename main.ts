radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 3) {
        if (richtung == 1) {
            maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 255)
            maqueen.setColor(0x00ff00)
        } else {
            maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 255)
            maqueen.setColor(0xff0000)
        }
    } else if (receivedNumber == 2) {
        if (richtung == 1) {
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 5)
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 255)
            maqueen.setColor(0x00ff00)
        } else {
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, 5)
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, 255)
            maqueen.setColor(0xff0000)
        }
    } else if (receivedNumber == 1) {
        if (richtung == 1) {
            maqueen.setColor(0x00ff00)
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 5)
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 255)
        } else {
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, 5)
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, 255)
            maqueen.setColor(0xff0000)
        }
    } else {
        maqueen.motorStop(maqueen.Motors.All)
        maqueen.setColor(0xb09eff)
    }
})
radio.onReceivedValue(function (name, value) {
    if (name == "richtung") {
        if (value == 1) {
            basic.setLedColor(0x00ff00)
        } else {
            basic.setLedColor(0xff0000)
        }
        richtung = value
    }
    if (name == "hupen") {
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    }
})
let richtung = 0
basic.showIcon(IconNames.House)
radio.setGroup(1)
richtung = 0
basic.forever(function () {
	
})
