const select = document.getElementById('select')
const textInp = document.getElementById('text')
const speakBtn = document.getElementById('btn')
const rateSlider = document.getElementById('rate')
const volumeSlider = document.getElementById('volume')
const pitch = document.getElementById('pitch')

let voices = []

function loadVoices() {
    voices = speechSynthesis.getVoices()
}

speechSynthesis.onvoiceschanged = loadVoices

loadVoices()

speakBtn.addEventListener('click', () => {
    if (!textInp.value.trim()) {
        return
    }

    const utterance = new SpeechSynthesisUtterance(textInp.value)

    utterance.lang = select.value

    utterance.rate = parseFloat(rateSlider.value)
    utterance.volume = parseFloat(volumeSlider.value)
    utterance.pitch = parseFloat(pitch.value)

    const selectedVoice = voices.find(v => v.lang === select.value)

    if (selectedVoice) {
        utterance.voice = selectedVoice
    }

    speechSynthesis.speak(utterance)
})