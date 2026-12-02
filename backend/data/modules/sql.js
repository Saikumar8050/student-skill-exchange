module.exports = {
  title: 'SQL Fundamentals',
  skill: 'SQL',
  estimatedHours: 12,
  description: 'Design relational databases and query them with SQL: tables and keys, SELECT, filtering, aggregation, joins, subqueries, normalisation and transactions.',
  objectives: [
    'Explain tables, keys and relationships',
    'Create tables with constraints',
    'Query data with SELECT, WHERE, ORDER BY and aggregate functions',
    'Combine tables with joins and subqueries',
    'Normalise a design and understand ACID transactions'
  ],
  practiceTask: 'Design a small library database with students, books and loans tables (primary and foreign keys). Insert sample data and write queries to list overdue loans, count loans per student, and show books that have never been borrowed.',
  referenceUrl: 'https://www.postgresql.org/docs/current/tutorial.html',
  content: [
    {
      heading: 'Relational databases and SQL',
      body: `A relational database stores data in tables made of rows (records) and columns (fields). Each table represents one kind of thing, such as students or courses. A primary key is a column (or set of columns) that uniquely identifies each row and cannot be null. A foreign key is a column that refers to the primary key of another table, which is how relationships between tables are created and kept consistent.

SQL (Structured Query Language) is the standard language for relational systems such as MySQL, PostgreSQL, Oracle and SQL Server. Its statements are grouped into DDL (define structure: CREATE, ALTER, DROP), DML (change data: INSERT, UPDATE, DELETE), DQL (query: SELECT), DCL (permissions: GRANT, REVOKE) and TCL (transactions: COMMIT, ROLLBACK). Common data types are INT, DECIMAL, VARCHAR, TEXT, DATE, TIMESTAMP and BOOLEAN.`
    },
    {
      heading: 'Creating tables and constraints',
      body: `CREATE TABLE defines a table's columns, types and rules. Constraints protect data quality: PRIMARY KEY identifies rows, FOREIGN KEY ensures a value exists in the referenced table, NOT NULL forbids empty values, UNIQUE prevents duplicates, DEFAULT supplies a value when none is given and CHECK enforces a condition. ALTER TABLE changes a table later and DROP TABLE removes it completely.`,
      code: `CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name       VARCHAR(80) NOT NULL,
  email      VARCHAR(120) UNIQUE,
  joined_on  DATE DEFAULT CURRENT_DATE
);

CREATE TABLE enrollments (
  enrollment_id INT PRIMARY KEY,
  student_id    INT NOT NULL,
  course_id     INT NOT NULL,
  marks         INT CHECK (marks BETWEEN 0 AND 100),
  FOREIGN KEY (student_id) REFERENCES students(student_id)
);`
    },
    {
      heading: 'Querying with SELECT',
      body: `SELECT chooses columns from a table; * means all columns. Use AS to give a column an alias and DISTINCT to remove repeated rows. WHERE filters rows with comparison operators (=, <>, <, >, <=, >=), AND, OR, NOT, IN (matches a list), BETWEEN, LIKE (pattern matching where % means any characters and _ means one character) and IS NULL (never = NULL, because NULL is "unknown"). ORDER BY sorts the result, ascending by default, and LIMIT (TOP in SQL Server) restricts the number of rows returned.

The clauses must be written in a fixed order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.`,
      code: `SELECT name, email
FROM students
WHERE name LIKE 'A%' AND joined_on >= '2026-01-01'
ORDER BY name ASC
LIMIT 10;

SELECT DISTINCT course_id FROM enrollments WHERE marks IS NOT NULL;`
    },
    {
      heading: 'Inserting, updating and deleting data',
      body: `INSERT INTO adds rows, UPDATE changes existing rows and DELETE FROM removes them. The most dangerous mistake in SQL is forgetting the WHERE clause on UPDATE or DELETE, which changes or removes every row in the table. Test with a SELECT using the same WHERE first. DELETE removes rows one by one and can be rolled back; TRUNCATE quickly empties a whole table; DROP removes the table itself.`,
      code: `INSERT INTO students (student_id, name, email)
VALUES (1, 'Asha Rao', 'asha@example.com');

UPDATE enrollments
SET marks = 85
WHERE enrollment_id = 12;

DELETE FROM students
WHERE student_id = 99;`
    },
    {
      heading: 'Aggregation and grouping',
      body: `Aggregate functions calculate one value from many rows: COUNT, SUM, AVG, MIN and MAX. COUNT(*) counts all rows, while COUNT(column) ignores NULLs. GROUP BY splits the rows into groups and applies the aggregate to each group. WHERE filters individual rows before grouping, while HAVING filters the groups after aggregation, so a condition on an aggregate such as COUNT(*) > 5 must go in HAVING.

Logically, SQL processes a query in this order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY. This is why you cannot use a SELECT alias inside WHERE.`,
      code: `SELECT course_id,
       COUNT(*)   AS students,
       AVG(marks) AS average_marks
FROM enrollments
WHERE marks IS NOT NULL
GROUP BY course_id
HAVING COUNT(*) >= 5
ORDER BY average_marks DESC;`
    },
    {
      heading: 'Joins',
      body: `A join combines rows from two or more tables using a related column, normally a foreign key matching a primary key, written after ON. INNER JOIN returns only rows that match in both tables. LEFT JOIN returns every row of the left table plus matching rows from the right, filling NULL where there is no match, which is how you find "students with no enrollments". RIGHT JOIN is the mirror image, FULL OUTER JOIN keeps unmatched rows from both sides, and CROSS JOIN pairs every row with every row. A self join joins a table to itself, for example employees and their managers.

Use table aliases to keep queries short. A join without a proper ON condition produces a Cartesian product, with rows multiplied together, which is usually a bug.`,
      code: `SELECT s.name, c.title, e.marks
FROM students s
INNER JOIN enrollments e ON e.student_id = s.student_id
INNER JOIN courses c     ON c.course_id  = e.course_id;

SELECT s.name
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.student_id
WHERE e.enrollment_id IS NULL;`
    },
    {
      heading: 'Subqueries, views, indexes and CASE',
      body: `A subquery is a query inside another query, used in WHERE (for example marks greater than the overall average), in FROM as a temporary table, or in SELECT. EXISTS tests whether a subquery returns any row. A correlated subquery refers to the outer query and runs once per outer row. A view is a saved query that behaves like a virtual table, useful for simplifying complex queries and restricting what users can see. UNION combines the results of two queries with the same columns.

An index is a separate sorted structure (often a B-tree) that lets the database find rows without scanning the whole table. Index columns that appear often in WHERE and JOIN conditions, but remember that indexes take space and slow down inserts and updates. The CASE expression adds if-then logic inside a query.`,
      code: `SELECT name FROM students
WHERE student_id IN (
  SELECT student_id FROM enrollments
  WHERE marks > (SELECT AVG(marks) FROM enrollments)
);

CREATE INDEX idx_enrollments_student ON enrollments(student_id);

SELECT marks,
  CASE WHEN marks >= 75 THEN 'Distinction'
       WHEN marks >= 40 THEN 'Pass'
       ELSE 'Fail' END AS result
FROM enrollments;`
    },
    {
      heading: 'Database design, normalisation and transactions',
      body: `Normalisation organises tables to reduce redundancy and update problems. First Normal Form (1NF): every column holds a single atomic value and there are no repeating groups. Second Normal Form (2NF): the table is in 1NF and every non-key column depends on the whole primary key, not just part of it. Third Normal Form (3NF): the table is in 2NF and no non-key column depends on another non-key column (no transitive dependency). Relationships are one-to-one, one-to-many (a foreign key on the "many" side) and many-to-many, which needs a junction table such as enrollments between students and courses. An ER diagram draws these entities and relationships.

A transaction is a group of statements that succeed or fail together. ACID describes reliable transactions: Atomicity (all or nothing), Consistency (the database moves from one valid state to another), Isolation (concurrent transactions do not interfere) and Durability (committed data survives a crash). COMMIT saves the changes and ROLLBACK undoes them. Finally, protect applications against SQL injection by using prepared (parameterised) statements instead of building SQL with string concatenation.`,
      code: `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;      -- or ROLLBACK; if something went wrong

-- unsafe:  "SELECT * FROM users WHERE name = '" + input + "'"
-- safe:    SELECT * FROM users WHERE name = ?   (parameter bound separately)`
    }
  ],
  quiz: [
    { question: 'What is the purpose of a primary key?', options: ['To uniquely identify each row in a table', 'To sort the table', 'To link two databases', 'To encrypt a column'], correctIndex: 0 },
    { question: 'What does a foreign key do?', options: ['Creates an index automatically on every column', 'Deletes duplicate rows', 'Refers to the primary key of another table to enforce a relationship', 'Stores passwords'], correctIndex: 2 },
    { question: 'Which category of SQL statements does CREATE TABLE belong to?', options: ['DML', 'DDL', 'DQL', 'TCL'], correctIndex: 1 },
    { question: 'Which query correctly finds rows where the phone column is empty (NULL)?', options: ['WHERE phone = NULL', 'WHERE phone == NULL', 'WHERE phone IS NULL', 'WHERE phone EQUALS NULL'], correctIndex: 2 },
    { question: 'Which WHERE condition matches names that start with the letter A?', options: ['name = \'A*\'', 'name LIKE \'A%\'', 'name LIKE \'%A\'', 'name STARTS \'A\''], correctIndex: 1 },
    { question: 'What happens if you run UPDATE students SET marks = 0 without a WHERE clause?', options: ['Nothing, it is rejected', 'Only the first row changes', 'The table is dropped', 'Every row in the table is updated'], correctIndex: 3 },
    { question: 'What is the difference between WHERE and HAVING?', options: ['They are identical', 'HAVING filters rows before grouping', 'WHERE works only with joins', 'WHERE filters rows before grouping, HAVING filters groups after aggregation'], correctIndex: 3 },
    { question: 'What is the difference between COUNT(*) and COUNT(column)?', options: ['COUNT(column) counts all rows', 'There is no difference', 'COUNT(*) counts all rows, COUNT(column) ignores NULL values in that column', 'COUNT(*) works only with text'], correctIndex: 2 },
    { question: 'Which join returns all rows from the left table even when there is no matching row in the right table?', options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'SELF JOIN only'], correctIndex: 0 },
    { question: 'What usually causes a Cartesian product in a join?', options: ['Using aliases', 'Using ORDER BY', 'Using an index', 'A missing or incorrect ON condition'], correctIndex: 3 },
    { question: 'What is the main purpose of an index?', options: ['To make searches on the indexed columns faster', 'To prevent all duplicates', 'To save disk space', 'To format output'], correctIndex: 0 },
    { question: 'A table has a column that depends on another non-key column instead of on the key. Which normal form is violated?', options: ['First normal form', 'Third normal form', 'Second normal form', 'None'], correctIndex: 1 },
    { question: 'How is a many-to-many relationship between students and courses implemented?', options: ['With a junction table holding foreign keys to both tables', 'By storing a list of courses in one cell', 'By merging the two tables', 'It cannot be represented'], correctIndex: 0 },
    { question: 'In ACID, what does Atomicity guarantee?', options: ['Data survives a crash', 'A transaction happens completely or not at all', 'Transactions run slowly', 'Only one user can connect'], correctIndex: 1 }
  ],
  passMarkPercent: 60
};
