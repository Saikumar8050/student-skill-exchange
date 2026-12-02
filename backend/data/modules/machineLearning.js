module.exports = {
  title: 'Machine Learning Basics',
  skill: 'Machine Learning',
  estimatedHours: 20,
  description: 'Understand how machines learn from data: supervised and unsupervised learning, regression, classification, evaluation metrics, overfitting and the scikit-learn workflow.',
  objectives: [
    'Distinguish supervised, unsupervised and reinforcement learning',
    'Split data correctly into training and test sets',
    'Train regression and classification models with scikit-learn',
    'Evaluate models with the right metrics',
    'Recognise and reduce overfitting',
    'Prepare features and apply simple clustering'
  ],
  practiceTask: 'Using a public dataset such as Iris or house prices, split the data, train at least two different models, compare them using suitable metrics, and explain in a short note which model you would choose and why.',
  referenceUrl: 'https://scikit-learn.org/stable/user_guide.html',
  content: [
    {
      heading: 'What machine learning is',
      body: `Machine learning (ML) is a way of building programs that learn patterns from data instead of following rules written by a programmer. Artificial intelligence is the wider field, ML is a part of it, and deep learning (neural networks with many layers) is a part of ML.

There are three main types. In supervised learning the data has labels (the correct answers) and the model learns to predict them, for example predicting a house price or whether an email is spam. In unsupervised learning there are no labels and the model finds structure on its own, such as grouping similar customers. In reinforcement learning an agent learns by trying actions and receiving rewards, as in game-playing programs.

Supervised problems come in two kinds: regression predicts a continuous number (price, temperature) and classification predicts a category (spam or not spam, species of flower).`
    },
    {
      heading: 'Features, labels and splitting the data',
      body: `The input variables are called features (X) and the value to predict is the label or target (y). To know how well a model will work on new data, never test it on the data it learned from. Split the data into a training set, used to fit the model, and a test set, kept aside and used once at the end. A common split is 80% training and 20% testing. Often a validation set is also used to compare and tune models before the final test.

Data leakage happens when information from the test set, or from the future, accidentally influences training; it gives results that look excellent but fail in real use. For example, scaling the whole dataset before splitting leaks test information into training. Setting random_state makes the split repeatable.`,
      code: `from sklearn.model_selection import train_test_split

X = df[["hours_studied", "attendance"]]
y = df["marks"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`
    },
    {
      heading: 'The scikit-learn workflow',
      body: `scikit-learn is the standard Python library for classical machine learning, and almost every model follows the same pattern: create the model, call fit(X_train, y_train) to learn, call predict(X_test) to make predictions, and then score the predictions against the real answers. Because the interface is consistent, you can swap one model for another by changing a single line and compare them fairly. A Pipeline chains steps such as scaling and a model together so the same preparation is applied in training and prediction.`,
      code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

model = LinearRegression()
model.fit(X_train, y_train)

predictions = model.predict(X_test)
print(mean_absolute_error(y_test, predictions))`
    },
    {
      heading: 'Regression',
      body: `Linear regression fits a straight line (or a plane for several features) through the data: y = w1*x1 + w2*x2 + ... + b. The weights are chosen to minimise the sum of squared errors between predictions and real values. After training, the coefficients show how much the prediction changes when a feature increases by one unit, which makes the model easy to explain.

Regression is measured with error metrics. Mean Absolute Error (MAE) is the average size of the errors in the original units. Mean Squared Error (MSE) squares the errors, so large mistakes are punished more, and RMSE is its square root. R-squared tells what share of the variation in the target the model explains: 1 is perfect and 0 is no better than always predicting the mean.`,
      code: `print(model.coef_, model.intercept_)

from sklearn.metrics import mean_squared_error, r2_score
print(mean_squared_error(y_test, predictions) ** 0.5)   # RMSE
print(r2_score(y_test, predictions))`
    },
    {
      heading: 'Classification algorithms',
      body: `Logistic regression, despite its name, is a classification model. It estimates the probability that an example belongs to a class using the sigmoid function, and predicts the class when the probability passes a threshold, normally 0.5. A decision tree asks a series of yes/no questions about the features and is easy to read, but a deep tree tends to memorise the training data. A random forest trains many trees on random parts of the data and averages their votes, which is usually more accurate and more stable.

k-Nearest Neighbours (k-NN) classifies a new point by looking at its k closest training points and taking a majority vote. It depends on distances, so features must be scaled, and the choice of k matters: a very small k is noisy and a very large k blurs the classes.`,
      code: `from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier

tree = DecisionTreeClassifier(max_depth=4).fit(X_train, y_train)
forest = RandomForestClassifier(n_estimators=100).fit(X_train, y_train)
knn = KNeighborsClassifier(n_neighbors=5).fit(X_train, y_train)`
    },
    {
      heading: 'Evaluating classifiers',
      body: `Accuracy is the share of correct predictions, but it can be misleading when classes are imbalanced: if 99% of emails are not spam, a model that always says "not spam" is 99% accurate and completely useless. A confusion matrix counts four outcomes: true positives (TP), false positives (FP), true negatives (TN) and false negatives (FN).

Precision = TP / (TP + FP): of everything predicted positive, how much really was positive. Recall = TP / (TP + FN): of all real positives, how many were found. The F1 score is the harmonic mean of precision and recall and balances the two. Which matters more depends on the cost of mistakes: for a cancer screening test, missing a real case (low recall) is worse than a false alarm; for a spam filter, blocking a real email (low precision) is costly.`,
      code: `from sklearn.metrics import classification_report, confusion_matrix

pred = forest.predict(X_test)
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))`
    },
    {
      heading: 'Overfitting and underfitting',
      body: `Overfitting means the model has learned the training data too closely, including its noise, so it scores very well on training data and badly on new data. Underfitting means the model is too simple to capture the pattern, so it scores poorly on both. This is the bias-variance trade-off: high bias (too simple) causes underfitting, high variance (too sensitive to the training data) causes overfitting.

You detect overfitting by comparing training and test scores. Ways to reduce it include collecting more data, using a simpler model or limiting tree depth, removing noisy features, regularisation (L1 and L2 penalties that keep weights small) and cross-validation. In k-fold cross-validation the data is split into k parts and the model is trained and tested k times, each time holding out a different part, which gives a more reliable estimate than a single split.`,
      code: `from sklearn.model_selection import cross_val_score

scores = cross_val_score(forest, X, y, cv=5)
print(scores.mean())

print(forest.score(X_train, y_train), forest.score(X_test, y_test))`
    },
    {
      heading: 'Preparing features and unsupervised learning',
      body: `Models need numeric, clean input. Feature scaling puts features on similar ranges: StandardScaler gives mean 0 and standard deviation 1, MinMaxScaler maps values to 0-1. It is essential for k-NN, k-means and models trained by gradient descent, but not needed for tree-based models. Categorical columns must be encoded: one-hot encoding creates a 0/1 column for each category (suitable when there is no order), while ordinal encoding maps ordered categories to numbers. Fit scalers on the training data only, then apply them to the test data.

k-means is a clustering algorithm for unlabelled data. You choose k, the number of clusters; it places k centroids, assigns every point to the nearest centroid, moves each centroid to the mean of its points, and repeats until nothing changes. The elbow method plots the error for different k to help pick a value. PCA reduces many features to a few while keeping most of the variation. Finally, remember that models can inherit bias from their data, so check fairness and respect privacy.`,
      code: `from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

scaler = StandardScaler().fit(X_train)
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)

km = KMeans(n_clusters=3, n_init=10, random_state=42).fit(X_train_s)
print(km.labels_[:10])`
    }
  ],
  quiz: [
    { question: 'In supervised learning, the training data contains', options: ['Inputs together with the correct labels', 'Only inputs with no answers', 'Only rewards', 'Only images'], correctIndex: 0 },
    { question: 'Predicting the price of a house is an example of', options: ['Classification', 'Clustering', 'Reinforcement learning', 'Regression'], correctIndex: 3 },
    { question: 'Grouping customers into similar segments without any labels is', options: ['Unsupervised learning', 'Supervised learning', 'Regression', 'Cross-validation'], correctIndex: 0 },
    { question: 'Why do we keep a separate test set?', options: ['To measure how well the model works on data it has not seen', 'To make training faster', 'To increase the size of the training set', 'To remove outliers'], correctIndex: 0 },
    { question: 'Which is an example of data leakage?', options: ['Using random_state in the split', 'Using cross-validation', 'Removing duplicate rows', 'Scaling the entire dataset before splitting it into training and test sets'], correctIndex: 3 },
    { question: 'In scikit-learn, which method trains a model?', options: ['predict()', 'fit()', 'score()', 'transform()'], correctIndex: 1 },
    { question: 'What does an R-squared value close to 1 indicate for a regression model?', options: ['The model is no better than predicting the mean', 'The model has overfitted for sure', 'The model explains most of the variation in the target', 'The data has no outliers'], correctIndex: 2 },
    { question: 'Why is logistic regression used for classification?', options: ['It predicts exact prices', 'It does not need data', 'It estimates class probabilities and applies a threshold', 'It groups unlabelled data'], correctIndex: 2 },
    { question: 'Why must features be scaled before using k-NN?', options: ['k-NN cannot read numbers otherwise', 'k-NN works with distances, so large-range features would dominate', 'Scaling removes labels', 'Scaling is required by every model'], correctIndex: 1 },
    { question: 'A spam filter catches 90 of 100 spam emails, but also wrongly flags 30 genuine emails. Which metric describes the 90 out of 100?', options: ['Precision', 'Recall', 'Accuracy of the genuine emails', 'R-squared'], correctIndex: 1 },
    { question: 'A model scores 99% on training data but 60% on test data. This is most likely', options: ['Underfitting', 'A perfect model', 'Data scaling', 'Overfitting'], correctIndex: 3 },
    { question: 'In k-fold cross-validation, what happens?', options: ['The model is trained k times on identical data', 'k features are selected', 'The data is split into k parts and the model is trained and tested k times, each time holding out a different part', 'The test set is used k times for tuning only'], correctIndex: 2 }
  ],
  passMarkPercent: 60
};
