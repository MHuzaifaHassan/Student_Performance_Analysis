# Student Performance Analysis & Prediction 🎓

## Project Overview
This project focuses on analyzing and predicting student academic success using a large-scale dataset of **72,000 records** and **34 features**. The goal is to predict the `semester_gpa` (Final Score) based on various academic, behavioral, and demographic factors.

## 📈 Key Results
The model demonstrates high predictive power with the following metrics:
- **R² Score: 0.7933** (The model explains approximately 79.33% of the variance in student grades).
- **Primary Predictors:** Midterm scores, total academic engagement, and prior STEM courses.

---

## 🛠️ Data Science Workflow

### 1. Data Loading & Inspection
- **Dataset Size:** 72,000 rows × 34 columns.
- **Initial Check:** Performed `df.info()` and `df.describe()` to understand data types and statistical distributions.
- **Missing Values:** Identified and quantified missing data using `df.isnull().sum()`.

### 2. Comprehensive Data Cleaning
- **Categorical Standardization:** Standardized `gender` and `major` (Department) columns using Title Case and stripping extra whitespaces to fix "Male/male/MALE" inconsistencies.
- **Numeric Conversion:** Converted `Age` from text (e.g., "nineteen") to numeric format.
- **Handling Invalid Data:** - Attendance values below 0% or above 100% were treated as outliers.
  - Final scores exceeding 100 were corrected using median imputation.
- **Deduplication:** Removed duplicate records to ensure data integrity.

### 3. Exploratory Data Analysis (EDA)
- **Correlation Analysis:** Generated a heatmap to visualize the relationship between features. `Midterm` showed the strongest positive correlation with `semester_gpa`.
- **Trend Visualization:** Plotted Attendance vs. Final Score and Study Hours vs. Final Score to identify performance patterns.
- **Departmental Insights:** Used boxplots to compare performance across different majors (STEM, Humanities, etc.).



### 4. Feature Engineering
Created new synthetic features to improve model accuracy:
- **Total_Academic:** A weighted sum of Midterm, Assignments (x5), and Quizzes (x2).
- **Attendance_Category:** Binned attendance into 'Low', 'Medium', and 'High' groups.

### 5. Machine Learning Pipeline
Utilized a Scikit-Learn `Pipeline` for a streamlined and reproducible workflow:
- **Preprocessing:** - `StandardScaler` for numeric features (Age, Attendance, Study Hours).
    - `OneHotEncoder` for nominal categories (Gender, City, Major).
    - `OrdinalEncoder` for ranked categories (Education Level, Attendance Category).
- **Model:** `LinearRegression` algorithm.