const DailyVerse = require("./models/verse");

async function readJSON(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Could not download Bible data.");
    }
    return response.json();
}

async function dailyVerse(date = new Date()) {
    const day = date.toLocaleDateString("en-US", { timeZone: "America/New_York" });
    let saved = await DailyVerse.find({ _id: day });
    if (saved.length > 0) {
        return saved[0];
    }

    const data = await readJSON("https://bible.helloao.org/api/BSB/books.json");
    const book = data.books[Math.floor(Math.random() * data.books.length)];
    const chapterNumber = book.firstChapterNumber + Math.floor(Math.random() * book.numberOfChapters);
    const chapter = await readJSON(`https://bible.helloao.org/api/BSB/${book.id}/${chapterNumber}.json`);
    const verses = chapter.chapter.content.filter(item => item.type === "verse");
    const verse = verses[Math.floor(Math.random() * verses.length)];

    let text = "";
    verse.content.forEach(item => {
        if (typeof item === "string") {
            text += item + " ";
        } else if (item.text) {
            text += item.text + " ";
        }
    });

    try {
        return await DailyVerse.create({
            _id: day,
            reference: `${book.name} ${chapterNumber}:${verse.number}`,
            text: text.trim(),
        });
    } catch (error) {
        saved = await DailyVerse.find({ _id: day });
        if (saved.length > 0) {
            return saved[0];
        }
        throw error;
    }
}

module.exports = dailyVerse;