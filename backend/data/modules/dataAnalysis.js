module.exports = {
  title: 'Data Analysis',
  skill: 'Data Analysis',
  estimatedHours: 12,
  description: 'Turn raw data into answers: the analysis workflow, descriptive statistics, cleaning, exploratory analysis, visualisation and honest interpretation.',
  objectives: [
    'Follow a structured data analysis workflow',
    'Calculate and interpret descriptive statistics',
    'Detect and handle missing values and outliers',
    'Explore relationships with correlation and charts',
    'Choose the right chart and avoid misleading conclusions'
  ],
  practiceTask: 'Pick a public dataset (for example city air quality or movie ratings). Ask three questions about it, clean the data, create at least four different chart types with Matplotlib or Seaborn, and write a one-page summary of your findings with the limits of your analysis.',
  referenceUrl: 'https://seaborn.pydata.org/tutorial.html',
  content: [
    {
      heading: 'The data analysis workflow',
      body: `Good analysis starts with a question, not with a chart. The usual steps are: ask a clear question, collect the data, clean it, explore it, analyse or model it, visualise the results and communicate what you found. The process is iterative; exploring often shows a data problem that sends you back to cleaning, or raises a better question.

Define success in measurable terms before you start. "Are students more engaged?" is vague; "Did the average number of completed modules per student per week increase after the new quiz was introduced?" can be answered with data.`
    },
    {
      heading: 'Types of data and where it comes from',
      body: `Structured data fits in rows and columns (spreadsheets, SQL tables). Unstructured data, such as text, images and audio, has no fixed table shape. Variables are either numerical or categorical. Numerical data can be discrete (counts such as the number of sessions) or continuous (measurements such as height). Categorical data can be nominal (no order, such as city) or ordinal (with an order, such as Beginner, Intermediate, Advanced). Time series data is recorded over time.

Typical sources are CSV and Excel files, databases, APIs, web scraping and surveys. Always ask how the data was collected. A sample that leaves out groups of people is biased and its results may not apply to everyone. Judge data quality by accuracy, completeness, consistency and timeliness.`
    },
    {
      heading: 'Descriptive statistics',
      body: `Measures of central tendency describe the typical value. The mean is the average, the median is the middle value when sorted, and the mode is the most frequent value. The mean is pulled by extreme values; the median is not. For the values 2, 3, 3, 4, 100 the mean is 22.4 but the median is 3, which describes the typical value far better.

Measures of spread describe how far values vary. The range is maximum minus minimum. The variance and the standard deviation measure the average distance from the mean. Quartiles split sorted data into four parts; Q1 is the 25th percentile, Q2 the median and Q3 the 75th. The interquartile range (IQR) is Q3 minus Q1 and is not affected by outliers. A distribution can be symmetric, like the bell-shaped normal distribution, or skewed to one side.`,
      code: `import pandas as pd

s = pd.Series([2, 3, 3, 4, 100])
print(s.mean())      # 22.4
print(s.median())    # 3.0
print(s.mode()[0])   # 3
print(s.std())       # standard deviation
print(s.quantile([0.25, 0.75]))

df.describe()        # all of the above for every numeric column`
    },
    {
      heading: 'Cleaning and preparing data',
      body: `Clean data before analysing it, and keep a copy of the original. Handle missing values by dropping rows, filling with the mean, median or mode, or adding a flag column that records that the value was missing. Remove duplicates, fix inconsistent labels ("Delhi", "delhi " and "DELHI" are one city), and correct data types such as numbers stored as text and dates stored as strings.

An outlier is a value far from the rest. It may be an error or a genuine rare case, so investigate before removing it. The IQR rule marks a value as an outlier if it is below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR. Another method is the z-score, which counts how many standard deviations a value is from the mean. Create useful new columns (for example age from a date of birth) and, when needed, scale numbers with normalisation (to a 0-1 range) or standardisation (mean 0, standard deviation 1). Write down every cleaning step so the analysis is reproducible.`,
      code: `q1, q3 = df["marks"].quantile([0.25, 0.75])
iqr = q3 - q1
outliers = df[(df["marks"] < q1 - 1.5 * iqr) | (df["marks"] > q3 + 1.5 * iqr)]

df["city"] = df["city"].str.strip().str.title()
df["marks_norm"] = (df["marks"] - df["marks"].min()) / (df["marks"].max() - df["marks"].min())`
    },
    {
      heading: 'Exploratory data analysis (EDA)',
      body: `Exploratory data analysis means looking at the data from many angles before drawing conclusions. Univariate analysis studies one variable at a time with histograms, value counts and summary statistics. Bivariate analysis studies two variables, for example a scatter plot of study hours against marks, or a box plot of marks for each course.

The correlation coefficient r measures the strength and direction of a linear relationship between two numeric variables. It ranges from -1 (perfect negative) through 0 (no linear relationship) to +1 (perfect positive). A correlation matrix shows it for every pair of columns and is often drawn as a heatmap. Look for patterns, unexpected gaps and anomalies, and form hypotheses that you then test.`,
      code: `df["marks"].hist(bins=10)
print(df["course"].value_counts())
print(df[["hours", "marks"]].corr())

import seaborn as sns
sns.heatmap(df.corr(numeric_only=True), annot=True)`
    },
    {
      heading: 'Data visualisation',
      body: `Choose the chart that matches the question. A bar chart compares categories, a line chart shows a trend over time, a histogram shows the distribution of one numeric variable, a scatter plot shows the relationship between two numeric variables, a box plot summarises spread and outliers across groups, and a heatmap shows values in a grid by colour. Pie charts are only suitable for a few parts of a whole.

Matplotlib is the basic plotting library and Seaborn builds nicer statistical charts on top of it. A good chart has a clear title, labelled axes with units, and a legend only when it is needed. Avoid truncated axes that exaggerate differences, 3D effects, too many colours and clutter. Use colours that people with colour-blindness can tell apart.`,
      code: `import matplotlib.pyplot as plt

plt.figure(figsize=(6, 4))
plt.bar(["MCA", "BCA", "BSc"], [78, 64, 71])
plt.title("Average marks by course")
plt.xlabel("Course")
plt.ylabel("Average marks")
plt.show()`
    },
    {
      heading: 'Aggregation, comparison and A/B tests',
      body: `Summarise data by groups with groupby and pivot tables, then compare. Useful comparisons include percentage change, rolling (moving) averages that smooth a noisy time series, and cohort analysis that follows groups of users who joined at the same time.

An A/B test compares a control group with a variant, for example the old and new design of a sign-up page, by randomly assigning users. Because results vary by chance, statisticians use a p-value: a small p-value (commonly below 0.05) suggests the observed difference is unlikely to be pure chance. A larger sample gives more reliable results, and a confidence interval shows the range in which the true value probably lies. Statistical significance does not automatically mean the difference is large enough to matter in practice.`,
      code: `weekly = df.groupby("week")["completed"].sum()
weekly.rolling(window=4).mean()

pivot = df.pivot_table(index="course", columns="year", values="marks", aggfunc="mean")
change = weekly.pct_change() * 100`
    },
    {
      heading: 'Correlation, causation and communicating results',
      body: `Correlation does not imply causation. Ice cream sales and drowning accidents both rise in summer, but ice cream does not cause drowning; a third factor, hot weather, drives both. Such a hidden factor is called a confounder. Be careful with cherry-picking only the data that supports a view, and with averages that hide group differences (in Simpson's paradox a trend that appears in every group reverses when the groups are combined).

When presenting, lead with the insight, not the method. Use one simple visual per message, state your assumptions and the limitations of the data, and say what action the result suggests. Dashboards help others keep monitoring the same metrics over time.`
    }
  ],
  quiz: [
    { question: 'What should the first step of a data analysis be?', options: ['Choosing a chart type', 'Defining a clear question', 'Training a model', 'Deleting missing values'], correctIndex: 1 },
    { question: 'Which of these is ordinal categorical data?', options: ['City name', 'Number of sessions attended', 'Beginner / Intermediate / Advanced', 'Height in centimetres'], correctIndex: 2 },
    { question: 'For the values 2, 3, 3, 4, 100, why is the median a better description of the typical value than the mean?', options: ['The median is always larger', 'The median ignores the smallest values', 'The mean cannot be calculated for five values', 'The mean is pulled up by the extreme value 100'], correctIndex: 3 },
    { question: 'What does the interquartile range (IQR) measure?', options: ['The spread of the middle 50% of the data (Q3 - Q1)', 'The difference between the maximum and minimum', 'The most frequent value', 'The average distance from the mean'], correctIndex: 0 },
    { question: 'According to the IQR rule, a value is an outlier if it is', options: ['Above the mean', 'Equal to the median', 'Below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR', 'Larger than Q3'], correctIndex: 2 },
    { question: 'The city column contains "Delhi", "delhi " and "DELHI". What is the best action?', options: ['Leave them, they are different values', 'Standardise them to one consistent label', 'Delete the column', 'Replace them with the mean'], correctIndex: 1 },
    { question: 'A correlation coefficient of -0.9 between two variables means', options: ['A strong negative linear relationship', 'There is almost no relationship', 'A strong positive linear relationship', 'One variable causes the other to fall'], correctIndex: 0 },
    { question: 'Which chart is best for showing the distribution of a single numeric variable?', options: ['Pie chart', 'Line chart of unrelated categories', 'Stacked bar chart', 'Histogram'], correctIndex: 3 },
    { question: 'Which practice makes a chart misleading?', options: ['Labelling the axes', 'Adding a title', 'Starting a bar chart axis at a high value so small differences look large', 'Using colour-blind-friendly colours'], correctIndex: 2 },
    { question: 'What does a very small p-value (for example 0.01) in an A/B test suggest?', options: ['The difference is probably not due to chance alone', 'The experiment is invalid', 'The sample was too large', 'Both versions are identical'], correctIndex: 0 },
    { question: 'Ice cream sales and drowning accidents rise together every summer. This is best explained by', options: ['Ice cream causing drowning', 'A confounding factor, hot weather', 'A data entry error', 'Drowning causing ice cream sales'], correctIndex: 1 },
    { question: 'Which approach is best when presenting your findings to a non-technical audience?', options: ['Explain every cleaning step first', 'Show only the code', 'Show as many charts as possible', 'Lead with the insight, use a simple visual, and state the limits of the data'], correctIndex: 3 }
  ],
  passMarkPercent: 60
};
