---
title: Computer Science — March 2025 Public Examination
class: 12
subject: comp-sci
medium: english-medium
exam: March 2025 Public Examination
time: 3 hours
max_marks: 70
source: https://padasalai.info/wp-content/uploads/2025/03/12th-Computer-Science-Public-Exam-March-2025-Original-Question-Paper-PDF-Download.pdf
answers_source: official
---

## Computer Science — March 2025 Public Examination

### Part I. Answer all the questions (15 × 1 = 15)

Question 1. [ch: 1] [marks: 1]
Which of the following is a distinct syntactic block ?
(a) Subroutines
(b) Function
(c) Definition
(d) Modules
Answer:
(c) Definition

Question 2. [ch: 2] [marks: 1]
Which of the following functions that build the abstract data type ?
(a) Constructors
(b) recursive
(c) Destructors
(d) Nested
Answer:
(a) Constructors

Question 3. [ch: 3] [marks: 1]
The __________ rule is used to decide the order in which the scopes are to be searched.
(a) LBEG
(b) LEGB
(c) GEBL
(d) GBLE
Answer:
(b) LEGB

Question 4. [ch: 4] [marks: 1]
Binary search is also called as __________.
(a) Random search
(b) Linear search
(c) Half-interval search
(d) Sequential search
Answer:
(c) Half-interval search

Question 5. [ch: 5] [marks: 1]
Which operator is also called as conditional operator ?
(a) Logical
(b) Ternary
(c) Assignment
(d) Relational
Answer:
(b) Ternary

Question 6. [ch: 6] [marks: 1]
Which of the following is known as definite loop ?
(a) for
(b) do...while
(c) if...else
(d) while
Answer:
(a) for

Question 7. [ch: 7] [marks: 1]
Which of the following keyword is used to exit a function block ?
(a) finally
(b) define
(c) def
(d) return
Answer:
(d) return

Question 8. [ch: 8] [marks: 1]
The subscript of a string may be :
(a) positive or negative numbers
(b) positive numbers
(c) both positive and negative numbers
(d) negative numbers
Answer:
(a) positive or negative numbers

Question 9. [ch: 8] [marks: 1]
Which of the following is the output of the given Python code ?
```python
str1="Computer Science"
print(str1[::-1])
```
(a) `ecneicS retupmoC`
(b) `Computer Science`
(c) `eniS eumC`
(d) `Cmue Sine`
Answer:
(a) `ecneicS retupmoC`

Question 10. [ch: 10] [marks: 1]
Class members are accessed through which operator ?
(a) `#`
(b) `&`
(c) `%`
(d) `.`
Answer:
(d) `.`

Question 11. [ch: 11] [marks: 1]
Who developed ER model ?
(a) Chend
(b) Chen
(c) Chand
(d) E F Codd
Answer:
(b) Chen

Question 12. [ch: 12] [marks: 1]
Queries can be generated using :
(a) MODIFY
(b) SELECT
(c) ALTER
(d) ORDER BY
Answer:
(b) SELECT

Question 13. [ch: 13] [marks: 1]
Making some changes in the data of the existing file or adding more data is called :
(a) Modification
(b) Editing
(c) Alteration
(d) Appending
Answer:
(a) Modification

Question 14. [ch: 14] [marks: 1]
The module which allows to interface with the Windows operating system is :
(a) csv module
(b) OS module
(c) getopt module
(d) sys module
Answer:
(b) OS module

Question 15. [ch: 15] [marks: 1]
Which of the following keyword avoids the duplicate ?
(a) Where
(b) Distinct
(c) GroupBy
(d) Remove
Answer:
(b) Distinct

### Part II. Answer any six questions. Question No. 24 is compulsory (6 × 2 = 12)

Question 16. [ch: 2] [marks: 2]
What is a pair ? Give an example.
Answer:
Any way of bundling two values together into one can be considered as a pair.
Example: Lists (`lst := [10, 20]`) or Tuples (`t = (10, 20)`).

Question 17. [ch: 4] [marks: 2]
What is sorting ?
Answer:
To sort items in a certain order using the methods is called sorting.
*(or)*
Sorting is a process of arranging group of items in an ascending or descending order.

Question 18. [ch: 6] [marks: 2]
What is the output of the following Python code ?
```python
for x in range(5,20,5):
    print(x, end=' ')
```
Answer:
```
5 10 15
```

Question 19. [ch: 8] [marks: 2]
What is Slicing ?
Answer:
Slicing is a substring of a main string using `[]` slicing operator.

Question 20. [ch: 10] [marks: 2]
What is the purpose of Destructor ?
Answer:
Destructor is a special method that gets executed automatically when an object exits from the scope.

Question 21. [ch: 12] [marks: 2]
Which component of SQL lets insert values in tables and which lets to create a table ?
Answer:
- Create a table: **DDL** – Data Definition Language (`CREATE`)
- Values can be added to the table: **DML** – Data Manipulation Language (`INSERT`)

Question 22. [ch: 14] [marks: 2]
What is the use of `cd` command ? Give an example.
Answer:
To change a directory, `cd` command is used.
Example: `cd c:\program files\python37`

Question 23. [ch: 16] [marks: 2]
How will you install matplotlib ?
Answer:
You can install matplotlib using `pip`:
```
python -m pip install -U matplotlib
```

Question 24. [ch: 8] [marks: 2]
What is the output of the following Python code ?
```python
str1='WELCOME'
print(str1.islower( ))
print(str1.lower( ))
```
Answer:
```
False
welcome
```

### Part III. Answer any six questions. Question No. 33 is compulsory (6 × 3 = 18)

Question 25. [ch: 1] [marks: 3]
What are the side effects of Impure function ? Give an example.
Answer:
- The variables used inside the function may cause side effects though the functions which are not passed with any arguments. In such cases the function is called impure function.
- When a function depends on variables or functions outside of its definition block, you can never be sure that the function will behave the same every time it's called.
- **Example:** `random()` function:
  ```
  let Random number :=
      a := random()
      if a > 10 then
          return: a
      else
          return: 10
  ```

Question 26. [ch: 3] [marks: 3]
Define Global scope with an example.
Answer:
**Global Variable:**
(i) A variable which is declared outside of all the functions in a program.
(ii) Global variable can be accessed inside or outside of all the functions in a program.

**Example:**
```python
a = 10
def disp():
    a = 7
    print(a)
disp()
print(a)
# Output: 7
#         10
```

Question 27. [ch: 5] [marks: 3]
What are the assignment operators that can be used in Python ?
Answer:
Assignment operators in Python:
- `=`
- `+=`
- `-=`
- `*=`
- `/=`
- `%=`
- `**=`
- `//=`

Question 28. [ch: 7] [marks: 3]
Differentiate `ceil()` and `floor()` functions.
Answer:
| `ceil()` | `floor()` |
| --- | --- |
| Returns the smallest integer greater than or equal to `x`. | Returns the largest integer less than or equal to `x`. |

Question 29. [ch: 9] [marks: 3]
Write the syntax of the following Python list functions.
(i) `remove()`
(ii) `pop()`
(iii) `clear()`
Answer:
(i) `List.remove(element)`
(ii) `List.pop(index of an element)` *(or)* `List.pop()`
(iii) `List.clear()`

Question 30. [ch: 11] [marks: 3]
Explain Cartesian product with a suitable example.
Answer:
- Cross product is a way of combining two relations. The resulting relation contains both relations being combined.
- If $A$ has $m$ rows and $B$ has $n$ rows, then $A \times B$ has $m \times n$ rows.

**Example:**
If Table $A = \{1, 2, 3\}$ and Table $B = \{S, R\}$, then $A \times B$:

| A | B |
| --- | --- |
| 1 | S |
| 1 | R |
| 2 | S |
| 2 | R |
| 3 | S |
| 3 | R |

Question 31. [ch: 13] [marks: 3]
Write the difference between `reader()` and `DictReader()`.
Answer:
- `reader()` works with list/tuple. It reads each line of a CSV file as a list of strings.
- `DictReader()` works with dictionary. It maps the information of each row to a dictionary whose keys are given by the optional fieldnames parameter (or the first row).

Question 32. [ch: 15] [marks: 3]
Mention the difference between `fetchone()` and `fetchmany()`.
Answer:
- **`fetchone()`:**
  - The `fetchone()` method returns the next row of a query result set.
  - Returns `None` in case there is no row left.
- **`fetchmany()`:**
  - Displaying specified number of records is done by using `fetchmany()`.
  - This method returns the specified number of rows of the result set.

Question 33. [ch: 9] [marks: 3]
What will be the output of the following Python code ?
```python
squares=[ ]
for x in range(1,6):
    s=x**2
    squares.append(s)
print(squares)
```
Answer:
```
[1, 4, 9, 16, 25]
```

### Part IV. Answer all the questions (5 × 5 = 25)

Question 34 (a). [ch: 1] [marks: 5]
Explain pure and impure functions with an example.
Answer:
| Pure Function | Impure Function |
| --- | --- |
| The return value of the pure functions solely depends on its arguments passed. | The return value of the impure functions does not solely depend on its arguments passed. |
| If you call the pure functions with the same set of arguments, you will always get the same return values. | If you call the impure functions with the same set of arguments, you might get different return values. |
| They do not have any side effects. | They do have side effects. |
| This function does not modify the arguments. | This function may modify the arguments. |

**Example:**
- **Pure function:**
  ```
  let square x :=
      return: x * x
  ```
- **Impure function:**
  ```
  let Random number :=
      a := random()
      if a > 10 then
          return: a
      else
          return: 10
  ```

Question 34 (b). [ch: 11] [marks: 5]
Explain the different types of data model.
Answer:
**Types of Data Model:**
1. **Hierarchical Model:** Developed by IBM as Information Management System. Data is represented as a simple tree-like structure form, representing one-to-many relationship (parent-child).
2. **Relational Model:** Proposed by E.F. Codd in 1970. The basic structure of data is tables (relations) where all the information related to a particular type is stored in rows and columns.
3. **Network Database Model:** An extended form of hierarchical data model where a child member may have more than one parent node, representing many-to-many data relationships.
4. **Entity Relationship Model (ER Model):** Developed by Chen in 1976. Relationships are created by dividing objects into entities and their characteristics into attributes.
5. **Object Model:** Stores data in the form of objects, attributes, methods, classes, and inheritance, handling more complex applications such as GIS, scientific experiments, and multimedia.

Question 35 (a). [ch: 5] [marks: 5]
Explain the different types of operators in Python.
Answer:
**Types of Operators in Python:**
1. **Arithmetic operators:** Used to perform mathematical operations on operands (`+`, `-`, `*`, `/`, `%`, `**`, `//`).
2. **Relational or Comparative operators:** Checks the relationship between two operands and returns `True` or `False` (`==`, `!=`, `>`, `<`, `>=`, `<=`).
3. **Logical operators:** Used to perform logical operations on relational expressions (`and`, `or`, `not`).
4. **Assignment operators:** Used to assign values to variables (`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, `//=`).
5. **Conditional operator (Ternary operator):** Evaluates something based on a condition being true or false in a single line:
   `Variable = [on_true] if [Test expression] else [on_false]`

Question 35 (b). [ch: 12] [marks: 5]
Write the different types of constraints and their functions.
Answer:
Constraints are used to limit the type of data that can go into a table, ensuring the accuracy and reliability of data:
1. **`UNIQUE` Constraint:** Ensures that no two rows have the same value in the specified columns.
   ```sql
   Admno integer NOT NULL UNIQUE
   ```
2. **`PRIMARY KEY` Constraint:** Declares a field as a primary key which helps to uniquely identify a record. It does not allow `NULL` values or duplicates.
   ```sql
   Admno integer PRIMARY KEY
   ```
3. **`DEFAULT` Constraint:** Used to assign a default value for the field when no value is specified during insertion.
   ```sql
   City char(10) DEFAULT 'Chennai'
   ```
4. **`CHECK` Constraint:** Used to set a limit value placed for a field. It defines a condition that each row must satisfy.
   ```sql
   Age integer CHECK (Age <= 19)
   ```

Question 36 (a). [ch: 6] [marks: 5]
Explain While loop in Python with an example.
Answer:
**`while` loop:**
In Python, the `while` loop is an entry-controlled loop that executes a block of statements repeatedly as long as the given condition is `True`.

**Syntax:**
```python
while <condition>:
    statements block 1
[else:
    statements block 2]
```
- The condition is any valid Boolean expression returning `True` or `False`.
- `statements block 1` is executed repeatedly till the condition becomes `False`.
- The `else` part is optional; `statements block 2` is executed when the condition becomes `False`.

**Example:**
```python
i = 10
while (i <= 15):
    print(i, end='\t')
    i = i + 1
# Output: 10  11  12  13  14  15
```

Question 36 (b). [ch: 13] [marks: 5]
Tabulate the different Python file modes with description.
Answer:
**Python File Modes:**

| Mode | Description |
| --- | --- |
| `'r'` | Open a file for reading. *(default)* |
| `'w'` | Open a file for writing. Creates a new file if it does not exist or truncates the file if it exists. |
| `'x'` | Open a file for exclusive creation. If the file already exists, the operation fails. |
| `'a'` | Open for appending at the end of the file without truncating it. Creates a new file if it does not exist. |
| `'t'` | Open in text mode. *(default)* |
| `'b'` | Open in binary mode. |
| `'+'` | Open a file for updating (reading and writing). |

Question 37 (a). [ch: 7] [marks: 5]
Explain the recursive function with an example.
Answer:
**Recursive function:**
A function that calls itself is known as recursive. Recursion works like a loop, but sometimes it makes more sense to use recursion than a loop.

**Overview of how recursive function works:**
1. Recursive function is called by some external code.
2. If the base condition is met, then the program gives meaningful output and exits.
3. Otherwise, the function does some required processing and then calls itself to continue recursion.

**Example:**
```python
def fact(n):
    if n == 0:
        return 1
    else:
        return n * fact(n - 1)

print(fact(5))   # Output: 120
```

Question 37 (b). [ch: 14] [marks: 5]
What is the purpose of `sys`, `os`, `getopt`, modules in Python ? Explain.
Answer:
1. **`sys` Module:**
   - This module provides access to built-in variables used by the interpreter.
   - `sys.argv` is the list of command-line arguments passed to the Python program.
   - The first argument, `sys.argv[0]`, contains the name of the Python program.
   - `sys.argv[1]` is the next argument passed to the program (here it is the C++ file), which will be the argument passed through `main()`.

2. **`os` Module:**
   - The `os` module in Python provides a way of using operating system dependent functionality.
   - The functions that the `os` module allows you to interface with the Windows operating system.
   - Syntax:
     ```python
     os.system('g++ ' + <variable_name1> + ' -<mode> ' + <variable_name2>)
     ```

3. **`getopt` Module:**
   - The `getopt` module of Python helps you to parse (split) command-line options and arguments.
   - This module provides `getopt()` method to enable command-line argument parsing.
   - Syntax:
     ```python
     <opts>, <args> = getopt.getopt(argv, options, [long_options])
     ```

Question 38 (a). [ch: 9] [marks: 5]
Write the output of the following.
```python
A={1,2,3,4,5}
B={4,5,6,7,8}
print(A|B)
print(A&B)
print(A-B)
print(B-A)
print(A^B)
```
Answer:
```
{1, 2, 3, 4, 5, 6, 7, 8}
{4, 5}
{1, 2, 3}
{6, 7, 8}
{1, 2, 3, 6, 7, 8}
```

Question 38 (b). [ch: 15] [marks: 5]
Explain the following SQL aggregate functions with suitable Python statement with SQL query.
(i) `AVG()`
(ii) `COUNT()`
(iii) `SUM()`
(iv) `MAX()`
(v) `MIN()`
Answer:
Aggregate functions are used to perform calculations on multiple rows of a column and return a single value:

1. **`AVG()`:** Finds the average value of a numeric column.
   ```python
   cursor.execute("SELECT AVG(Average) FROM student")
   ```
2. **`COUNT()`:** Function returns the number of rows in a table.
   ```python
   cursor.execute("SELECT COUNT(*) FROM student")
   ```
3. **`SUM()`:** Finds the sum of values in a numeric column.
   ```python
   cursor.execute("SELECT SUM(Average) FROM student")
   ```
4. **`MAX()`:** Returns the largest value of the selected column.
   ```python
   cursor.execute("SELECT MAX(Average) FROM student")
   ```
5. **`MIN()`:** Returns the smallest value of the selected column.
   ```python
   cursor.execute("SELECT MIN(Average) FROM student")
   ```
