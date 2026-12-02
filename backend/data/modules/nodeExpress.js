module.exports = {
  title: 'Node.js & Express',
  skill: 'Node.js',
  estimatedHours: 15,
  description: 'Build REST APIs with Node.js and Express: modules, HTTP, routing, middleware, authentication with JWT and project structure.',
  objectives: [
    'Explain how Node.js and its event loop work',
    'Use npm, package.json and modules',
    'Design REST endpoints with correct methods and status codes',
    'Write Express routes and middleware',
    'Protect routes with JWT and keep secrets in environment variables'
  ],
  practiceTask: 'Build a REST API for a to-do list with GET, POST, PUT and DELETE endpoints, JSON body parsing, a custom logging middleware, centralised error handling and a JWT-protected route.',
  referenceUrl: 'https://expressjs.com/en/starter/installing.html',
  content: [
    {
      heading: 'What Node.js is',
      body: `Node.js is a runtime that lets you run JavaScript outside the browser. It is built on Google's V8 engine. Its key idea is event-driven, non-blocking I/O: when a request needs to read a file or query a database, Node starts the operation and moves on to other work, and a callback or promise continues the task when the result is ready. A single thread runs your JavaScript while the event loop and a pool of background threads handle the waiting.

This makes Node excellent for I/O-heavy programs such as APIs, chat servers and streaming. It is a poor fit for long CPU-heavy calculations, which block the single thread. You run a file with node app.js. Node ships with built-in modules such as fs (files), path, os and http.`,
      code: `// app.js
const fs = require('fs');

fs.readFile('notes.txt', 'utf8', (err, text) => {
  if (err) return console.error(err);
  console.log(text);
});

console.log('This prints first, the file is read in the background');`
    },
    {
      heading: 'Modules and npm',
      body: `Code is split into modules. Node supports two systems: CommonJS (require and module.exports), which many projects still use, and ES modules (import and export), enabled by setting "type": "module" in package.json.

npm is the package manager. npm init creates a package.json, which records the project name, scripts and dependencies. npm install express adds a package to dependencies, and --save-dev (or -D) adds a tool used only during development, such as nodemon. Packages are downloaded to node_modules and exact versions are locked in package-lock.json. Never commit node_modules; anyone can recreate it with npm install. In a version like ^4.18.2 the caret allows minor and patch updates but not a new major version.`,
      code: `{
  "name": "student-api",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": { "express": "^4.19.2" }
}

// utils.js
module.exports = { double: n => n * 2 };
// app.js
const { double } = require('./utils');`
    },
    {
      heading: 'HTTP and REST basics',
      body: `Web communication follows a request and response cycle. A client sends a request with a method, a URL, headers and sometimes a body; the server replies with a status code, headers and a body, usually JSON for APIs.

The main methods are GET (read), POST (create), PUT or PATCH (update) and DELETE (remove). Common status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized (not logged in), 403 Forbidden (logged in but not allowed), 404 Not Found, 409 Conflict (for example a duplicate email) and 500 Internal Server Error.

A REST API models things as resources named with nouns, for example /api/students and /api/students/5, and uses the HTTP method to say what to do. REST is stateless: every request carries everything the server needs, such as an auth token.`,
      code: `GET    /api/students        -> list students      (200)
GET    /api/students/5      -> one student        (200 or 404)
POST   /api/students        -> create a student   (201)
PUT    /api/students/5      -> update a student   (200)
DELETE /api/students/5      -> delete a student   (200 or 204)`
    },
    {
      heading: 'Express basics',
      body: `Express is a small framework that makes building web servers in Node much easier. You create an app, define routes with app.get, app.post and so on, and start listening on a port.

A route handler receives req (the request) and res (the response). Useful request fields: req.params (values from the path such as /students/:id), req.query (the ?search=java part) and req.body (the parsed JSON body, which needs the express.json() middleware). Send a response with res.json(data), set the status first with res.status(201).json(data), and remember that you can send only one response per request.`,
      code: `const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/students/:id', (req, res) => {
  res.json({ id: req.params.id, search: req.query.search });
});

app.post('/api/students', (req, res) => {
  res.status(201).json({ created: req.body });
});

app.listen(5000, () => console.log('Server running on 5000'));`
    },
    {
      heading: 'Middleware',
      body: `Middleware is a function with the signature (req, res, next). It runs between the request arriving and the final route handler. It can read or change req and res, end the response early, or call next() to pass control to the next function. Order matters: middleware runs in the order it is registered, so express.json() must come before routes that read req.body.

Typical middleware: express.json() to parse bodies, cors() to allow the frontend origin, morgan to log requests, an authentication check that rejects requests without a valid token, and an error handler. An error-handling middleware has four parameters (err, req, res, next) and is registered last; call next(err) from anywhere to reach it.`,
      code: `function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}
app.use(logger);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: 'Something went wrong' });
});`
    },
    {
      heading: 'Structuring an API',
      body: `As an API grows, keep responsibilities separate. Routes map a URL and method to a controller function. Controllers handle the request and response. Models describe the data and talk to the database. Utilities and middleware hold shared logic.

express.Router() lets each resource have its own routes file that is mounted under a prefix with app.use('/api/students', studentRoutes). Always validate input before using it, wrap async handlers in try/catch (or a helper) so a rejected promise returns an error response instead of crashing, and return clear JSON error messages with the right status code.`,
      code: `// routes/studentRoutes.js
const router = require('express').Router();
const { list, create } = require('../controllers/studentController');

router.get('/', list);
router.post('/', create);
module.exports = router;

// server.js
app.use('/api/students', require('./routes/studentRoutes'));`
    },
    {
      heading: 'Authentication, JWT and security',
      body: `Never store plain-text passwords. Hash them with bcrypt before saving, and compare with bcrypt.compare at login. After a successful login the server creates a JSON Web Token (JWT), a signed string containing the user's id and an expiry time. The client sends it back in the Authorization header as Bearer <token>. An authentication middleware verifies the signature with the secret key, loads the user and calls next(), or answers 401.

A JWT is signed, not encrypted, so never put secrets inside it. Keep configuration such as the database URL and JWT secret in environment variables loaded from a .env file with dotenv, and add .env to .gitignore. Other basics: enable CORS only for your frontend origin, validate and sanitise input, rate-limit login endpoints, and never send stack traces to clients.`,
      code: `const jwt = require('jsonwebtoken');

const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

function protect(req, res, next) {
  const header = req.headers.authorization || '';
  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: 'Not authorized' });
  }
}`
    }
  ],
  quiz: [
    { question: 'What is Node.js?', options: ['A CSS framework', 'A database', 'A JavaScript runtime that runs outside the browser', 'A web browser'], correctIndex: 2 },
    { question: 'Why can Node.js handle many requests with a single thread?', options: ['It creates a new CPU core for every request', 'It uses non-blocking I/O and an event loop', 'It does not support concurrency', 'It compiles code to hardware'], correctIndex: 1 },
    { question: 'Which type of task is a poor fit for Node.js because it blocks the single thread?', options: ['Serving JSON from a database', 'Handling chat messages', 'Reading a file asynchronously', 'A long CPU-heavy calculation'], correctIndex: 3 },
    { question: 'Where are a project\'s dependencies and scripts listed?', options: ['node_modules', 'package.json', '.gitignore', 'server.js'], correctIndex: 1 },
    { question: 'Which HTTP method and status code are most appropriate for creating a new resource?', options: ['POST and 201', 'GET and 200', 'DELETE and 204', 'PUT and 404'], correctIndex: 0 },
    { question: 'A logged-in user tries to open an admin-only route. Which status code fits best?', options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '201 Created'], correctIndex: 1 },
    { question: 'In Express, where do you read the :id from the route /students/:id?', options: ['req.body.id', 'req.query.id', 'req.params.id', 'res.params.id'], correctIndex: 2 },
    { question: 'Which middleware must run before your routes so that req.body contains parsed JSON?', options: ['morgan()', 'cors()', 'express.json()', 'next()'], correctIndex: 2 },
    { question: 'What does a middleware function do when it calls next()?', options: ['Passes control to the next middleware or route handler', 'Ends the server', 'Sends the response to the client', 'Restarts the app'], correctIndex: 0 },
    { question: 'How many parameters does an Express error-handling middleware have?', options: ['Two', 'Three', 'One', 'Four'], correctIndex: 3 },
    { question: 'What is the correct way to store passwords?', options: ['Hashed with a function such as bcrypt', 'Plain text in the database', 'Encrypted with the JWT secret', 'In the browser localStorage'], correctIndex: 0 },
    { question: 'Where should secrets like the JWT secret and database URL be kept?', options: ['Hard-coded in the source files', 'In the frontend code', 'In the README', 'In environment variables, with .env excluded from Git'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
