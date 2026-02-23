let text = ["quos", "per", "cuncta", "discurrunt", "voragines", "enim", "et", "voluptatum", "varias", "inlecebras", "praetermitto", "subversasque", "comicus", "imitatae"];

function generateRandomPunctuation() {
    let characters = [",", "!", ".", "?"];
    let character = characters[Math.floor(Math.random() * characters.length)];
    lastChar = character;
    return character;
}

function generateParagraph(count = 100) {
	let paragraph = [];

	for (let i = 1; i <= count; i++) {
		paragraph.push(text[Math.floor(Math.random() * text.length)].toLowerCase());
	}

	let fl=paragraph[0];
	paragraph[0] = fl.replace(fl[0], fl[0].toUpperCase());

	let lwPos = paragraph.length - 1;
	let lWord = paragraph[lwPos];
	paragraph[lwPos] = lWord.replace(lWord, lWord + ".");

	paragraph.forEach((word, index) => {
		if (index > 0 && index % 10 === 0) {
			let randomNum = Math.floor(Math.random() * 4);
			let pos = index + randomNum;
			let randWord = paragraph[pos];
			paragraph[pos] = randWord.replace(randWord, randWord + generateRandomPunctuation());
			let nWord=paragraph[pos + 1];

			if (lastChar !== ",") {
				paragraph[pos + 1] = nWord.replace(nWord[0], nWord[0].toUpperCase());
			}
		}
	})

	return paragraph.join(" ");
}

function generateStructure(wordCount, paragraph = 1) {
    let structure = [];

    for (let i = 0; i < paragraph * 2; i++) {
        if (i % 2 === 0) structure[i] = generateParagraph(wordCount);
        else if (i < (paragraph * 2) - 1) structure[i] = "\n";
    }

    return structure.join("");
}

module.exports = generateStructure;