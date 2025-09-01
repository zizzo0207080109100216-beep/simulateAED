window.speechSynthesis.getVoices().forEach(voice => {
    if (voice.lang === 'ja-JP') {
        console.log(`Name: ${voice.name}, Default: ${voice.default}`);
    }
});