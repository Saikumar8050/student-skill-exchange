module.exports = {
  title: 'HTML & CSS',
  skill: 'HTML',
  estimatedHours: 10,
  description: 'Build and style real web pages: document structure, semantic tags, forms, the box model, Flexbox, Grid and responsive layouts.',
  objectives: [
    'Write a valid HTML page using semantic elements',
    'Build accessible forms and tables',
    'Style pages with selectors, the cascade and the box model',
    'Create layouts with Flexbox and Grid',
    'Make a page work on phones, tablets and desktops'
  ],
  practiceTask: 'Build a responsive personal portfolio page with a header, navigation, an about section, a project card grid and a contact form. It must look right at 400px and 1200px widths.',
  referenceUrl: 'https://developer.mozilla.org/en-US/docs/Learn',
  content: [
    {
      heading: 'How a web page is put together',
      body: `Every page you visit is built from three layers. HTML describes the structure and meaning of the content, CSS controls how it looks, and JavaScript adds behaviour. The browser downloads the HTML, reads it from top to bottom and builds a tree of objects called the DOM (Document Object Model). CSS rules are then matched against that tree and the page is painted on screen.

An HTML document is made of elements. Most elements have an opening tag, some content and a closing tag. A few, such as img, br and input, are void elements and have no closing tag. Tags can carry attributes like href, src, alt, class and id.

Every page starts with a doctype and has two parts: the head (title, character set, linked stylesheets, metadata) and the body (everything the visitor sees).`,
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My first page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, world</h1>
  <p>This is a paragraph.</p>
</body>
</html>`
    },
    {
      heading: 'Text, links, images, lists and tables',
      body: `Headings run from h1 to h6 and form the outline of the page. Use one h1 for the page title and do not skip levels just to get a smaller font; size is CSS's job. Paragraphs use p, emphasis uses em, and strong importance uses strong.

Links use the a element with an href. Images use img with a src and an alt. The alt text is read aloud by screen readers and shown when the image cannot load, so it should describe the image's purpose.

Use ul for unordered lists, ol for ordered lists and li for each item. Tables (table, thead, tbody, tr, th, td) are for tabular data such as timetables or price lists, never for page layout.`,
      code: `<a href="https://example.com">Visit example</a>
<img src="team.jpg" alt="Five students working at a whiteboard">

<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<table>
  <thead><tr><th>Course</th><th>Hours</th></tr></thead>
  <tbody><tr><td>HTML</td><td>10</td></tr></tbody>
</table>`
    },
    {
      heading: 'Semantic HTML and forms',
      body: `Semantic elements describe what content is, not just how it looks. header, nav, main, section, article, aside and footer let browsers, search engines and screen readers understand the page. Use a plain div or span only when no semantic element fits.

Forms collect user input. Wrap controls in a form element, give every input a name, and connect each input to a label using the for and id attributes so that clicking the label focuses the field and assistive technology can announce it. Choose the right input type (text, email, password, number, date, checkbox, radio) because the browser then gives the right keyboard and basic validation. The required attribute blocks empty submissions.`,
      code: `<form action="/signup" method="post">
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>

  <label for="level">Level</label>
  <select id="level" name="level">
    <option>Beginner</option>
    <option>Advanced</option>
  </select>

  <button type="submit">Join</button>
</form>`
    },
    {
      heading: 'CSS basics: selectors and the cascade',
      body: `A CSS rule has a selector and a block of declarations: selector { property: value; }. CSS can be written in an external stylesheet (best practice), in a style element, or inline with the style attribute.

Common selectors: an element selector (p), a class selector (.card), an id selector (#header), a descendant selector (nav a), a child selector (ul > li), grouping (h1, h2) and pseudo-classes such as a:hover.

When two rules target the same element, the cascade decides. First the browser compares specificity: inline styles beat ids, ids beat classes, classes beat element selectors. If specificity is equal, the rule that appears later wins. Some properties such as color and font-family are inherited by child elements; others such as margin and border are not. Avoid !important, it makes styles hard to maintain.`,
      code: `body { font-family: Arial, sans-serif; color: #222; }
.card { background: #fff; padding: 16px; }
.card h2 { margin: 0 0 8px; }
a:hover { text-decoration: underline; }`
    },
    {
      heading: 'The box model',
      body: `Every element is a rectangular box made of four layers, from the inside out: content, padding, border and margin. Padding is space inside the border, margin is space outside it.

By default, width and height apply to the content box only, so adding padding or a border makes the element wider than the width you set. Setting box-sizing: border-box makes width and height include padding and border, which is far easier to calculate. Most developers apply it to every element.

The display property changes how a box behaves. block elements start on a new line and take the full width, inline elements flow inside text and ignore width and height, inline-block flows inline but accepts width and height, and none removes the element from the page. Vertical margins between neighbouring blocks can collapse into a single margin.`,
      code: `*, *::before, *::after { box-sizing: border-box; }

.box {
  width: 300px;
  padding: 20px;
  border: 2px solid #333;
  margin: 16px auto;
}`
    },
    {
      heading: 'Layout with Flexbox',
      body: `Flexbox arranges items in one dimension, either a row or a column. Make a container flexible with display: flex. The direction is set by flex-direction (row by default).

justify-content aligns items along the main axis (flex-start, center, space-between, space-around). align-items aligns them on the cross axis (stretch, center, flex-start). gap adds space between items, flex-wrap lets items move onto a new line, and flex: 1 on an item makes it grow to fill the free space.

Flexbox is the natural tool for navigation bars, toolbars, centring something and distributing a row of cards.`,
      code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
.navbar .search { flex: 1; }`
    },
    {
      heading: 'Layout with CSS Grid',
      body: `Grid works in two dimensions, rows and columns at the same time. Create one with display: grid and define columns with grid-template-columns. The fr unit means one fraction of the available space, so repeat(3, 1fr) makes three equal columns. gap sets the spacing between cells, and an item can span several columns with grid-column: span 2.

A very useful pattern is repeat(auto-fit, minmax(220px, 1fr)), which creates as many columns of at least 220px as will fit and adjusts automatically on small screens.

Rule of thumb: use Flexbox to lay out content along a single line, and Grid when you need to control rows and columns together, such as a card gallery or a full page layout.`,
      code: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
.gallery .featured { grid-column: span 2; }`
    },
    {
      heading: 'Responsive design',
      body: `Responsive design means one page that adapts to any screen size. It rests on three ideas. First, the viewport meta tag, without which phones pretend to be wide desktop screens. Second, flexible units: percentages, rem and vw instead of fixed pixels everywhere, and max-width: 100% on images so they never overflow. Third, media queries, which apply CSS only when a condition is true.

rem is relative to the root font size and em is relative to the parent's font size. A mobile-first approach writes the base styles for small screens and then adds min-width media queries for larger ones. Always test using the browser's device toolbar and on a real phone.`,
      code: `img { max-width: 100%; height: auto; }

.layout { display: block; }

@media (min-width: 768px) {
  .layout { display: grid; grid-template-columns: 240px 1fr; }
}`
    }
  ],
  quiz: [
    { question: 'What does the browser build from the HTML before it applies CSS?', options: ['A compiled binary', 'A database of tags', 'The DOM tree', 'A stylesheet'], correctIndex: 2 },
    { question: 'Which element should normally be used only once per page as the main page title?', options: ['<header>', '<title> inside body', '<strong>', '<h1>'], correctIndex: 3 },
    { question: 'What is the alt attribute on an img element mainly used for?', options: ['Describing the image for screen readers and when it fails to load', 'Setting the image size', 'Linking the image to another page', 'Choosing the image file format'], correctIndex: 0 },
    { question: 'Which element is the best choice for the main navigation links of a site?', options: ['<aside>', '<nav>', '<section>', '<footer>'], correctIndex: 1 },
    { question: 'Why should every form input be connected to a label?', options: ['It makes the input required', 'Clicking the label focuses the field and screen readers can announce it', 'It encrypts the data', 'It removes the need for a name attribute'], correctIndex: 1 },
    { question: 'Which CSS selector targets elements that have class="card"?', options: ['#card', 'card', '*card', '.card'], correctIndex: 3 },
    { question: 'An element is matched by a class selector and an id selector that set different colours. Which colour is applied?', options: ['The class colour, because classes are reusable', 'The one that was written first', 'The id colour, because ids have higher specificity', 'Neither, the browser reports an error'], correctIndex: 2 },
    { question: 'From the inside out, what are the layers of the CSS box model?', options: ['Margin, border, padding, content', 'Content, border, padding, margin', 'Content, padding, border, margin', 'Padding, content, margin, border'], correctIndex: 2 },
    { question: 'What does box-sizing: border-box change?', options: ['Margins stop collapsing', 'The border is removed', 'The element becomes inline', 'Width and height then include padding and border'], correctIndex: 3 },
    { question: 'In a row-direction flex container, which property centres the items horizontally?', options: ['align-items: center', 'justify-content: center', 'flex-wrap: wrap', 'display: inline'], correctIndex: 1 },
    { question: 'In grid-template-columns: repeat(3, 1fr), what does 1fr mean?', options: ['One fraction of the available space', 'One pixel', 'One root font size', 'One hundred percent of the page'], correctIndex: 0 },
    { question: 'What is the purpose of @media (max-width: 600px) { ... }?', options: ['It applies the CSS inside only when the viewport is 600px wide or narrower', 'It loads a file only on mobile phones', 'It limits the page to 600 pixels wide', 'It compresses images for small screens'], correctIndex: 0 }
  ],
  passMarkPercent: 60
};
