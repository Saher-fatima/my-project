const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  pdfPath: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});
// ✅ Prevent OverwriteModelError:
module.exports = mongoose.models.Book || mongoose.model('Book', bookSchema);


