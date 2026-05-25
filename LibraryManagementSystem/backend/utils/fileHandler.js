const fs = require("fs/promises");
const path = require("path");
const folder = path.join(__dirname, "..", "data");
const file = path.join(folder, "books.json");
const userFile = path.join(folder, "users.json");

async function readBooks(){
    try {
        const data = await fs.readFile(file, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

async function writeBooks(data){
    await fs.writeFile(file, JSON.stringify(data, null, 2));
}

async function readUsers() {
    try {
        const data = await fs.readFile(userFile, "utf-8");
        return JSON.parse(data);
    }
    catch {
        return [];
    }
}

async function writeUsers(data) {
    await fs.writeFile(userFile, JSON.stringify(data, null, 2));
}

module.exports = {
    readBooks,
    writeBooks,
    readUsers,
    writeUsers
};