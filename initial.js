const express = require("express")
const path = require("path")
const {open} = require("sqlite")

const sqlite3 = require('better-sqlite3');

const fs = require("fs")

const app = express() 
app.use(express.json())


const sqlScriptPath = path.join(__dirname, "goodreads.sql")
const dbpath = path.join(__dirname, "goodreads.db")




let db = null;

const initializedbAndServer = async()=> {
    try {
        db = await open({
            filename : dbpath,
            driver: sqlite3.Database,
        })




     await db.run(`
            CREATE TABLE IF NOT EXISTS book (
                book_id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT,
                authorId INTEGER,
                rating REAL,
                ratingCount INTEGER,
                reviewCount INTEGER,
                description TEXT,
                pages INTEGER,
                dateofPublishing TEXT,
                price REAL,
                editionLanguage TEXT,
                onlineStore TEXT




            );
        `);
        console.log("Database initialized and table verified.");




        app.listen(3000, () => {
            console.log("Server running on port http://localhost:3000")
        })
    } 
    catch(e) {
        console.log(`error ${e.message}`)
        process.exit(1)
    } 


}
initializedbAndServer()


app.get("/books/", async (request , response) => {
    try {
        const getBooksQuery = 
        `
        SELECT * FROM book
        ORDER BY book_id;
        `;
        const bookArray = await db.all(getBooksQuery)
        response.send(bookArray)

    } 
    catch(e) {
        response.status(500).send(`DB Error : ${e.message}`)
    }
})

app.get("/books/:bookId/", async(request, response) => {
   const {bookId}= request.params;
   const getBookQuery =
   `
   SELECT * FROM book WHERE  book_id = ${bookId}`;
   const book = await db.get(getBookQuery)
   response.send(book);
}); 

app.post("/books/", async ( request , response) => {
    try {
    const booksDetails = request.body;
    const {
        title, authorId, rating, ratingCount, reviewCount,description, pages, dateofPublishing, price,editionLanguage, onlineStores} = booksDetails


        const addBookQuery = ` 
        INSERT INTO book (title, authorId, rating, ratingCount, reviewCount,description, pages, dateofPublishing, price, editionLanguage, onlineStore)
        VALUES (?,?,?,?,?,?,?,?,?,?,?);`;

        const dbResponse = await db.run(addBookQuery)
        const bookId = dbResponse.lastID || dbResponse.lastId; 
        response.status(201).send({bookId : bookId})
    }catch(e) {
        response.status(500).send(`DB error ${e.message}`)
    }}

)




























