import { q, type Course } from "./types";

export const pythonDataScience: Course = {
  id: "python-data-science",
  title: "Python for Data Science",
  category: "Data science",
  difficulty: "Beginner",
  duration: "20 hours",
  description: "Go from first Python steps to loading, cleaning, visualising and modelling real data.",
  lessons: [
    {
      title: "Python basics", videoId: "fWjsdhR3z3c", minutes: 11,
      summary: "Variables, types and the core syntax you need to start writing Python.",
      points: ["Python uses indentation to group code.", "Common types include int, float, str and bool.", "print() shows output and input() reads from the user."],
      quiz: [
        q("How does Python group lines of code into a block?", ["Curly braces", "Indentation", "Semicolons", "Parentheses"], 1),
        q("Which is a string in Python?", ["42", "3.14", "\"hello\"", "True"], 2),
      ],
    },
    {
      title: "Lists, sets and tuples", videoId: "gOMW_n2-2Mw", minutes: 15,
      summary: "The built-in collections used to hold groups of values.",
      points: ["A list is ordered and can be changed.", "A tuple is ordered and cannot be changed.", "A set holds unique values with no order."],
      quiz: [
        q("Which collection cannot be changed after it is created?", ["Tuple", "List", "Set", "Dictionary"], 0),
        q("What is special about a set?", ["It keeps items sorted", "It allows only numbers", "It has a fixed length", "It stores only unique values"], 3),
      ],
    },
    {
      title: "NumPy arrays", videoId: "zI5ducyfyNc", minutes: 41,
      summary: "Fast numerical work on whole arrays instead of one value at a time.",
      points: ["NumPy arrays hold values of one type in a grid.", "Operations apply to every element at once (vectorisation).", "shape describes the size of each dimension."],
      quiz: [
        q("What does an array's shape tell you?", ["Its colour", "The size of each dimension", "Its file name", "Its data source"], 1),
        q("What is vectorisation?", ["Drawing vector graphics", "Sorting a list", "Applying an operation to a whole array at once", "Saving an array to disk"], 2),
      ],
    },
    {
      title: "pandas DataFrames", videoId: "EXIgjIBu4EU", minutes: 31,
      summary: "Loading tables of data and selecting, filtering and summarising them.",
      points: ["A DataFrame is a table with labelled rows and columns.", "read_csv loads a CSV file into a DataFrame.", "head() and describe() give a quick first look at the data."],
      quiz: [
        q("Which function loads a CSV file into pandas?", ["read_csv", "open_table", "load_sheet", "import_data"], 0),
        q("What is a DataFrame?", ["A chart type", "A Python loop", "A file format", "A table with labelled rows and columns"], 3),
      ],
    },
    {
      title: "Cleaning data", videoId: "bDhvCp3_lYw", minutes: 39,
      summary: "Handling missing values, duplicates and inconsistent formats before analysis.",
      points: ["Real data usually contains missing or duplicate records.", "dropna() removes missing values and fillna() replaces them.", "Clean data comes before trustworthy analysis."],
      quiz: [
        q("Which method replaces missing values?", ["dropna()", "fillna()", "head()", "merge()"], 1),
        q("Why clean data before analysing it?", ["To make files larger", "To hide results", "Because errors in data lead to wrong conclusions", "To slow down the code"], 2),
      ],
    },
    {
      title: "Visualising data with Matplotlib", videoId: "7Lc2AxiM17o", minutes: 31,
      summary: "Turning numbers into line, bar and scatter charts.",
      points: ["plt.plot draws a line chart and plt.bar draws a bar chart.", "Titles and axis labels make a chart readable.", "A scatter plot shows the relationship between two variables."],
      quiz: [
        q("Which chart best shows the relationship between two numeric variables?", ["Scatter plot", "Pie chart", "Table", "Word cloud"], 0),
        q("Why add labels and a title to a chart?", ["To use more memory", "To change the data", "To hide the axes", "So readers understand what it shows"], 3),
      ],
    },
    {
      title: "Statistics for data science", videoId: "Lv0xcdeXaGU", minutes: 20,
      summary: "The summary measures that describe a dataset.",
      points: ["Mean, median and mode describe the centre of the data.", "Standard deviation describes how spread out it is.", "The median is less affected by extreme values than the mean."],
      quiz: [
        q("Which measure is least affected by extreme values?", ["Mean", "Median", "Range", "Sum"], 1),
        q("What does standard deviation describe?", ["The largest value", "The number of rows", "How spread out the values are", "The most common value"], 2),
      ],
    },
    {
      title: "First machine learning model with scikit-learn", videoId: "SW0YGA9d8y8", minutes: 38,
      summary: "Training, testing and evaluating a simple model.",
      points: ["Data is split into a training set and a test set.", "fit() trains the model and predict() makes predictions.", "Testing on unseen data shows how well the model generalises."],
      quiz: [
        q("Why keep a separate test set?", ["To check the model on data it has not seen", "To make training faster", "To store backups", "To reduce file size"], 0),
        q("Which method trains a scikit-learn model?", ["predict()", "score()", "transform()", "fit()"], 3),
      ],
    },
  ],
  capstone: {
    title: "Analyse a class results dataset",
    brief: "Write a Python program that cleans a small student results dataset and reports what it shows.",
    language: "python",
    requirements: [
      "Defines a dataset of at least 8 students with marks in at least 3 subjects.",
      "Handles at least one missing mark without crashing and explains how it was treated.",
      "Calculates the mean, median and highest mark for each subject.",
      "Finds the top student by average mark.",
      "Prints a clear, labelled report of the findings.",
    ],
    starterCode: "# Class results analysis — final project\nstudents = [\n    {\"name\": \"Asha\", \"maths\": 82, \"science\": 91, \"english\": None},\n    {\"name\": \"Ravi\", \"maths\": 67, \"science\": 74, \"english\": 80},\n]\n\ndef subject_stats(rows, subject):\n    \"\"\"Return mean, median and highest mark for one subject.\"\"\"\n    return {}\n\nprint(subject_stats(students, \"maths\"))\n",
  },
};
