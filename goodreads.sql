-- 1. Create Book Table
CREATE TABLE IF NOT EXISTS book (
    book_id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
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

-- 2. Insert Sample Records Data
INSERT INTO book (title, authorId, rating, ratingCount, reviewCount, description, pages, dateofPublishing, price, editionLanguage, onlineStore)
VALUES 
('Harry Potter', 1, 4.5, 2000, 500, 'A story about a young wizard.', 320, '1997-06-26', 599.00, 'English', 'Amazon'),
('The Hobbit', 2, 4.7, 1500, 350, 'A fantasy novel by Tolkien.', 310, '1937-09-21', 450.00, 'English', 'Flipkart'),
('To Kill a Mockingbird', 3, 4.8, 1800, 400, 'A classic novel on racial injustice.', 281, '1960-07-11', 350.00, 'English', 'Amazon');
