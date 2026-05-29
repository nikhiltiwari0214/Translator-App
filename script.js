async function translateText() {
    let text = document.getElementById("inputText").value;
    let source = document.getElementById("sourceLang").value;
    let target = document.getElementById("targetLang").value;

    if (!text) {
        alert("Enter text!");
        return;
    }

    let url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${source}|${target}`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        document.getElementById("outputText").innerText =
            data.responseData.translatedText;

    } catch (error) {
        document.getElementById("outputText").innerText =
            "Error translating text";
    }
}

// Copy button
function copyText() {
    let text = document.getElementById("outputText").innerText;
    navigator.clipboard.writeText(text);
    alert("Copied!");
}