module.exports = {
  title: 'Python for Data Science',
  skill: 'Python',
  estimatedHours: 14,
  description: 'Learn Python from the ground up and use NumPy and Pandas to load, clean, filter, group and export real datasets.',
  objectives: [
    'Write Python programs with variables, control flow and functions',
    'Use lists, tuples, dictionaries, sets and comprehensions',
    'Work with NumPy arrays and vectorised operations',
    'Load and explore data with Pandas',
    'Clean, group, merge and export datasets'
  ],
  practiceTask: 'Download a CSV of student marks. With Pandas, load it, report missing values, fill or drop them, remove duplicates, add a percentage column, find the top 5 students and the average mark per course, and save the cleaned file.',
  referenceUrl: 'https://pandas.pydata.org/docs/getting_started/index.html',
  content: [
    {
      heading: 'Python at a glance',
      body: `Python is an interpreted, general-purpose language known for readable code. Blocks are defined by indentation (four spaces) rather than braces. Variables need no declaration and can change type. The main built-in types are int, float, str, bool and None. f-strings put values inside text, and input() reads from the keyboard.

You can run Python from a script file, the interactive prompt, or a Jupyter notebook, which mixes code, output and notes and is popular in data science. pip installs libraries, and a virtual environment (python -m venv venv) keeps each project's packages separate.`,
      code: `name = "Asha"
marks = 82.5
passed = marks >= 40

print(f"{name} scored {marks}, passed: {passed}")
print(type(marks))   # <class 'float'>`
    },
    {
      heading: 'Control flow and functions',
      body: `Decisions use if, elif and else. Loops use for to go through any iterable (a list, a string, range(5)) and while to repeat until a condition fails; break leaves a loop and continue skips to the next round. Remember the colon at the end of the line and the indentation of the block.

Functions are defined with def. They can have default values, be called with keyword arguments and return values; a function with no return gives back None. A docstring right under the def line documents it. A lambda is a small unnamed one-line function, often used for sorting keys.`,
      code: `def grade(marks, pass_mark=40):
    """Return a grade label for the marks."""
    if marks >= 75:
        return "Distinction"
    elif marks >= pass_mark:
        return "Pass"
    return "Fail"

for m in [82, 55, 30]:
    print(m, grade(m))

students = [("Ravi", 55), ("Asha", 82)]
students.sort(key=lambda s: s[1], reverse=True)`
    },
    {
      heading: 'Lists, tuples, dictionaries and sets',
      body: `A list is an ordered, changeable collection: [1, 2, 3]. A tuple is ordered but cannot be changed: (1, 2). A dictionary stores key-value pairs and looks values up by key: {"name": "Asha"}. A set holds unique values with no order and is ideal for removing duplicates and testing membership.

Indexing starts at 0 and negative indexes count from the end. Slicing uses [start:stop:step] and the stop position is not included. Useful methods: append, extend, sort, pop for lists; get, keys, values, items for dictionaries. A list comprehension builds a new list in one line and can include a condition. Lists, dictionaries and sets are mutable, so two names can point to the same object; use copy() when you need an independent copy.`,
      code: `nums = [1, 2, 3, 4, 5, 6]
print(nums[0], nums[-1], nums[1:4])      # 1 6 [2, 3, 4]

squares = [n * n for n in nums if n % 2 == 0]   # [4, 16, 36]

student = {"name": "Asha", "marks": 82}
print(student.get("city", "unknown"))
for key, value in student.items():
    print(key, value)

unique = set([1, 2, 2, 3])               # {1, 2, 3}`
    },
    {
      heading: 'NumPy and vectorised computing',
      body: `NumPy provides the ndarray, a fast array in which every element has the same type. Arrays are created with np.array, np.arange, np.zeros, np.ones and np.linspace, and reshaped with reshape. The shape attribute gives the dimensions and dtype gives the element type.

The big idea is vectorisation: an operation on an array is applied to every element at once without writing a loop, which is much faster than a Python for loop. Broadcasting lets arrays of different shapes work together, for example adding one number to a whole array. Aggregations such as mean, sum, min, max and std work on the whole array or along an axis (axis=0 down the columns, axis=1 across the rows). Boolean masks select the elements that meet a condition.`,
      code: `import numpy as np

marks = np.array([45, 78, 90, 62, 33])
print(marks.mean(), marks.max())          # 61.6 90

curved = marks + 5                        # broadcasting
passed = marks[marks >= 40]               # boolean mask -> [45 78 90 62]

grid = np.arange(6).reshape(2, 3)
print(grid.sum(axis=0))                   # column sums -> [3 5 7]`
    },
    {
      heading: 'Pandas: Series and DataFrames',
      body: `Pandas is the main library for tabular data. A Series is one labelled column; a DataFrame is a table of Series sharing the same index. pd.read_csv loads a file into a DataFrame. Get to know a new dataset with head() (first rows), info() (columns, types and non-null counts), describe() (summary statistics), shape and columns.

Select a column with df["age"] and several with df[["name", "age"]]. loc selects by label and iloc by integer position. Filter rows with a boolean condition, combining conditions with & (and) and | (or), each in parentheses. sort_values orders rows, and a new column is created simply by assigning to it.`,
      code: `import pandas as pd

df = pd.read_csv("students.csv")
df.head()
df.info()

adults = df[df["age"] >= 18]
top = df[(df["marks"] > 75) & (df["course"] == "MCA")]

df["percent"] = df["marks"] / df["max_marks"] * 100
df = df.sort_values("marks", ascending=False)
print(df.loc[0, "name"], df.iloc[0, 1])`
    },
    {
      heading: 'Cleaning data with Pandas',
      body: `Real data is messy. Check missing values with df.isna().sum(). You can remove them with dropna() or fill them with fillna(), for example with the mean or median of the column, or a fixed value such as "Unknown". Choose based on how much is missing and what makes sense for the data.

drop_duplicates removes repeated rows. astype converts a column to another type and pd.to_datetime converts text to dates. The .str accessor applies string methods to a whole column, such as str.strip(), str.lower() and str.replace(). rename changes column names. Most Pandas methods return a new DataFrame rather than changing the original, so assign the result back to a variable.`,
      code: `print(df.isna().sum())

df["marks"] = df["marks"].fillna(df["marks"].median())
df = df.dropna(subset=["name"])
df = df.drop_duplicates()

df["city"] = df["city"].str.strip().str.title()
df["joined"] = pd.to_datetime(df["joined"])
df["age"] = df["age"].astype(int)`
    },
    {
      heading: 'Grouping, merging and exporting',
      body: `groupby splits the data by the values of a column, applies a calculation to each group and combines the results, answering questions such as "average marks per course". agg lets you calculate several statistics at once, value_counts counts how often each value appears, and pivot_table builds a summary grid.

To combine tables use merge, which joins on a shared key like SQL does (inner, left, right or outer), and concat, which stacks tables on top of each other. Finally to_csv writes the result to a file; pass index=False so the row numbers are not saved as a column.`,
      code: `avg = df.groupby("course")["marks"].mean()

summary = df.groupby("course").agg(
    students=("name", "count"),
    average=("marks", "mean")
)

print(df["city"].value_counts())

full = students.merge(courses, on="course_id", how="left")
full.to_csv("clean_students.csv", index=False)`
    },
    {
      heading: 'Files, errors and good practice',
      body: `Open files with the with statement so they close automatically. Handle expected problems with try / except instead of letting the program crash, and catch specific exceptions such as FileNotFoundError or ValueError. Split code into modules and bring them in with import.

Follow PEP 8, the Python style guide: snake_case names, four-space indentation and readable line lengths. For repeatable results set a random seed. Record your libraries in requirements.txt (pip freeze > requirements.txt) so someone else can recreate the environment. Notebooks are great for exploring; move stable code into scripts or modules.`,
      code: `try:
    with open("marks.txt") as f:
        lines = f.readlines()
except FileNotFoundError:
    print("File missing")

import random
random.seed(42)`
    }
  ],
  quiz: [
    { question: 'How does Python mark the body of an if statement or a function?', options: ['Indentation', 'Curly braces', 'begin and end keywords', 'Semicolons'], correctIndex: 0 },
    { question: 'What does a function return if it has no return statement?', options: ['0', 'An empty string', 'None', 'It raises an error'], correctIndex: 2 },
    { question: 'Which data structure stores unique values and is useful for removing duplicates?', options: ['list', 'tuple', 'str', 'set'], correctIndex: 3 },
    { question: 'What is the value of [10, 20, 30, 40][1:3]?', options: ['[10, 20]', '[20, 30]', '[20, 30, 40]', '[10, 20, 30]'], correctIndex: 1 },
    { question: 'What does [n * n for n in [1, 2, 3, 4] if n % 2 == 0] produce?', options: ['[4, 16]', '[1, 4, 9, 16]', '[2, 4]', '[1, 9]'], correctIndex: 0 },
    { question: 'What is vectorisation in NumPy?', options: ['Applying an operation to a whole array without writing an explicit loop', 'Drawing vector graphics', 'Converting arrays to lists', 'Saving arrays to disk'], correctIndex: 0 },
    { question: 'For a 2D NumPy array, what does sum(axis=0) calculate?', options: ['The sum of each row', 'The sum of the whole array', 'The sum of the diagonal', 'The sum of each column'], correctIndex: 3 },
    { question: 'Which Pandas method gives summary statistics such as mean, min and max for numeric columns?', options: ['head()', 'describe()', 'info()', 'shape'], correctIndex: 1 },
    { question: 'Which expression selects rows where marks > 75 and course is "MCA"?', options: ['df[df.marks > 75 and df.course == "MCA"]', 'df.select(marks > 75, "MCA")', 'df[(df["marks"] > 75) & (df["course"] == "MCA")]', 'df["marks" > 75]["MCA"]'], correctIndex: 2 },
    { question: 'What is the difference between loc and iloc?', options: ['loc is for columns only, iloc is for rows only', 'They are identical', 'loc selects by label, iloc selects by integer position', 'iloc selects by label, loc selects by position'], correctIndex: 2 },
    { question: 'Which call counts the missing values in each column of a DataFrame?', options: ['df.count_missing()', 'df.isna().sum()', 'df.nulls()', 'df.describe(missing=True)'], correctIndex: 1 },
    { question: 'What does df.groupby("course")["marks"].mean() return?', options: ['The overall mean of marks', 'A list of all courses', 'The highest mark in each course', 'The average marks for each course'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
