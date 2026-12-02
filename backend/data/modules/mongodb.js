module.exports = {
  title: 'MongoDB Fundamentals',
  skill: 'MongoDB',
  estimatedHours: 10,
  description: 'Store and query data with MongoDB and Mongoose: documents, CRUD, query operators, schemas, relationships, indexes and aggregation.',
  objectives: [
    'Describe documents, collections and how NoSQL differs from relational tables',
    'Run create, read, update and delete operations',
    'Filter, sort and paginate with query operators',
    'Define Mongoose schemas with validation',
    'Choose between embedding and referencing, and use indexes'
  ],
  practiceTask: 'Connect your to-do API to MongoDB with Mongoose. Create a Task model with validation, add a User reference, populate the owner in a query, and add an index on the field you search by most.',
  referenceUrl: 'https://www.mongodb.com/docs/manual/',
  content: [
    {
      heading: 'NoSQL and the MongoDB data model',
      body: `MongoDB is a document database. Instead of rows in tables, it stores documents, which look like JSON objects (internally stored as BSON, a binary form that adds extra types such as dates and ObjectIds). Documents live in collections, and collections live in a database. A collection is roughly the equivalent of a table, and a document the equivalent of a row, but documents in one collection do not all have to share the same fields.

This flexible schema suits data whose shape changes or which has nested parts, such as a user with a list of skills. The trade-off is that you must design the structure carefully, and relationships between collections are handled differently from SQL joins. Every document has a unique _id, which MongoDB generates as an ObjectId if you do not supply one.`
    },
    {
      heading: 'Documents and data types',
      body: `A document is a set of field-value pairs. Values can be strings, numbers, booleans, dates, arrays, ObjectIds, null, or other documents nested inside (embedded documents). A single document can be up to 16 MB.

Because arrays and embedded documents are allowed, data that is always read together can be stored together in one document, which makes reading fast.`,
      code: `{
  "_id": "665f1c2e9a1b2c3d4e5f6a7b",
  "name": "Asha Rao",
  "course": "MCA",
  "skillsTeach": [
    { "name": "Java", "level": "Advanced" },
    { "name": "SQL", "level": "Intermediate" }
  ],
  "address": { "city": "Bidar", "state": "Karnataka" },
  "createdAt": "2026-08-14T10:30:00Z"
}`
    },
    {
      heading: 'CRUD operations',
      body: `CRUD stands for create, read, update, delete. Create with insertOne or insertMany. Read with find(filter, projection) which returns many documents, or findOne which returns the first match. Update with updateOne or updateMany, always using an update operator such as $set to change fields, $inc to add to a number, or $push to append to an array. updateOne does not accept a plain document; to replace a whole document use replaceOne. Delete with deleteOne or deleteMany. An empty filter {} matches everything, so double-check before deleting.

A projection chooses which fields to return, for example { name: 1, _id: 0 }.`,
      code: `db.students.insertOne({ name: "Ravi", points: 0 })

db.students.find({ course: "MCA" }, { name: 1, _id: 0 })

db.students.updateOne(
  { name: "Ravi" },
  { $set: { course: "BCA" }, $inc: { points: 10 } }
)

db.students.deleteOne({ name: "Ravi" })`
    },
    {
      heading: 'Query operators, sorting and pagination',
      body: `Filters can use operators. Comparison: $eq, $ne, $gt, $gte, $lt, $lte, $in (value is in a list) and $nin. Logical: $and, $or, $not. For arrays, $elemMatch finds documents where one array element satisfies several conditions together, and $all requires several values. Regular expressions allow text search such as a name that starts with "A".

Chain sort, skip and limit to order results and paginate them: page 3 with 10 per page is skip(20).limit(10). Without a sort, the order of results is not guaranteed.`,
      code: `db.students.find({ points: { $gte: 100 }, course: { $in: ["MCA", "BCA"] } })

db.students.find({
  skillsTeach: { $elemMatch: { name: "Java", level: "Advanced" } }
})

db.students.find().sort({ points: -1 }).skip(20).limit(10)`
    },
    {
      heading: 'Mongoose schemas and models',
      body: `Mongoose is an Object Data Modeling (ODM) library for Node.js. A schema defines the fields of a document with their types and rules such as required, default, enum, min, max and unique. A model is created from a schema and gives you methods like create, find, findById, findByIdAndUpdate and deleteOne. Options like timestamps: true automatically add createdAt and updatedAt.

Mongoose validates data before saving and throws a validation error when a rule is broken. Note that unique is actually an index, not a validator. Calling .lean() on a query returns plain JavaScript objects, which is faster when you only need to read data.`,
      code: `const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  status: { type: String, enum: ['todo', 'done'], default: 'todo' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

const task = await Task.create({ title: 'Write report' });
const done = await Task.find({ status: 'done' }).sort('-createdAt');`
    },
    {
      heading: 'Relationships: embedding and referencing',
      body: `There are two ways to connect data. Embedding stores the related data inside the parent document, for example a student's skills. It gives fast reads and atomic updates, and suits "one-to-few" data that is read together. Referencing stores the _id of another document, like a foreign key, for example a task's owner. It suits "one-to-many" and "many-to-many" data and data that is used independently.

With references, Mongoose's populate() replaces the stored id with the full referenced document in a query. Avoid arrays that can grow without limit inside a document, because the 16 MB size limit and update costs become a problem; reference those instead.`,
      code: `const tasks = await Task.find({ status: 'todo' })
  .populate('owner', 'name email');

// tasks[0].owner is now { _id, name, email }`
    },
    {
      heading: 'Indexes and performance',
      body: `Without an index, MongoDB must scan every document in a collection to answer a query. An index works like the index of a book: a sorted structure that lets the database jump straight to matching documents. MongoDB automatically indexes _id. You add indexes on fields that are often used to filter or sort. A compound index covers several fields, and its order matters. A unique index prevents duplicate values such as two accounts with the same email.

Indexes speed up reads but use memory and slow down writes slightly, so do not index everything. The explain() method shows whether a query used an index.`,
      code: `db.students.createIndex({ email: 1 }, { unique: true })
db.students.createIndex({ course: 1, points: -1 })
db.students.find({ course: "MCA" }).explain("executionStats")

// in Mongoose
studentSchema.index({ course: 1, points: -1 });`
    },
    {
      heading: 'Aggregation and connecting from Node.js',
      body: `The aggregation pipeline processes documents through stages, each feeding the next. Common stages: $match (filter), $group (group and calculate totals or averages), $sort, $project (reshape fields), $limit and $lookup (join with another collection).

To connect from Node.js, call mongoose.connect with the connection string from an environment variable. MongoDB Atlas is a free hosted option; a local install uses a string like mongodb://127.0.0.1:27017/mydb. Never expose a database to the public internet without authentication, and never commit the connection string to Git.`,
      code: `const result = await Feedback.aggregate([
  { $match: { rating: { $gte: 3 } } },
  { $group: { _id: '$mentorId', avgRating: { $avg: '$rating' }, total: { $sum: 1 } } },
  { $sort: { avgRating: -1 } },
  { $limit: 5 }
]);

await mongoose.connect(process.env.MONGO_URI);`
    }
  ],
  quiz: [
    { question: 'In MongoDB, which is the closest equivalent of a row in a relational database?', options: ['Collection', 'Database', 'Index', 'Document'], correctIndex: 3 },
    { question: 'What does BSON add compared with plain JSON?', options: ['Extra data types such as Date and ObjectId, stored in binary form', 'Smaller text files only', 'Support for SQL queries', 'Automatic encryption'], correctIndex: 0 },
    { question: 'What is the _id field of a MongoDB document?', options: ['An optional comment', 'A unique identifier, generated as an ObjectId by default', 'The collection name', 'The size of the document'], correctIndex: 1 },
    { question: 'Which update operator changes the value of a field?', options: ['$find', '$set', '$match', '$group'], correctIndex: 1 },
    { question: 'Which method replaces an entire document instead of modifying individual fields?', options: ['updateMany', 'findOne', 'replaceOne', 'insertMany'], correctIndex: 2 },
    { question: 'Which query returns students whose points are at least 100?', options: ['{ points: { $lt: 100 } }', '{ points: 100 }', '{ $points: 100 }', '{ points: { $gte: 100 } }'], correctIndex: 3 },
    { question: 'How do you fetch page 3 of results with 10 per page?', options: ['skip(30).limit(10)', 'limit(30)', 'skip(20).limit(10)', 'skip(3).limit(10)'], correctIndex: 2 },
    { question: 'In Mongoose, what is the role of a schema?', options: ['It defines the structure, types and validation rules of documents', 'It starts the MongoDB server', 'It encrypts passwords', 'It creates API routes'], correctIndex: 0 },
    { question: 'When is embedding a better choice than referencing?', options: ['When the data is huge and grows without limit', 'When many parents share the same child', 'When the related data is small and always read together with the parent', 'Embedding is never recommended'], correctIndex: 2 },
    { question: 'What does populate() do in Mongoose?', options: ['Replaces a stored ObjectId reference with the referenced document', 'Fills the database with test data', 'Creates an index', 'Validates a schema'], correctIndex: 0 },
    { question: 'Why are indexes added to a collection?', options: ['To reduce the size of documents', 'To remove duplicate documents automatically', 'To encrypt the data', 'To make queries on indexed fields faster'], correctIndex: 3 },
    { question: 'Which aggregation stage groups documents and can calculate an average?', options: ['$match', '$group', '$limit', '$project'], correctIndex: 1 }
  ],
  passMarkPercent: 60
};
