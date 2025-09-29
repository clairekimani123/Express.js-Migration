const { Book, User } = require("../models");


exports.createBook = async (req, res) => {
  try {
    const { title, author } = req.body;

    if (!title || !author) {
      return res.status(400).json({ message: "Title and Author are required" });
    }

    const book = await Book.create({
      title,
      author,
      userId: req.user.id, 
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getBooks = async (req, res) => {
  try {
    const books = await Book.findAll({ include: "user" });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, { include: "user" });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.userId !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to update this book" });
    }

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    await book.save();

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.userId !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to delete this book" });
    }

    await book.destroy();
    res.json({ message: "Book deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
