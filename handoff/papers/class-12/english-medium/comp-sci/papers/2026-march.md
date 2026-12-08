---
title: Computer Science — March 2026 Public Examination
class: 12
subject: comp-sci
medium: english-medium
exam: March 2026 Public Examination
time: 3 hours
max_marks: 70
source: https://drive.google.com/file/d/1fMi2Y1m1qkVno0On7lT_iPtZ-3GTYDU2/view?usp=sharing
answers_source: official
---

## Computer Science — March 2026 Public Examination

### Part I. Answer all the questions (15 × 1 = 15)

Question 1. [ch: 1] [marks: 1]
The function which cause side effects to the arguments passed are called __________.
(a) Dynamic function
(b) Impure function
(c) Pure function
(d) Partial function
Answer:
(b) Impure function

Question 2. [ch: 2] [marks: 1]
The datatype whose representation is known are called __________.
(a) Concrete datatype
(b) Built in datatype
(c) Abstract datatype
(d) Derived datatype
Answer:
(a) Concrete datatype

Question 3. [ch: 3] [marks: 1]
Which members are accessible from outside the class ?
(a) Secured members
(b) Public members
(c) Private members
(d) Protected members
Answer:
(b) Public members

Question 4. [ch: 4] [marks: 1]
Two main measures for the efficiency of an algorithm are __________.
(a) Time and Space
(b) Processor and Memory
(c) Complexity and Time
(d) Data and Space
Answer:
(a) Time and Space

Question 5. [ch: 5] [marks: 1]
Which key is used to execute Python Script ?
(a) F5
(b) F1
(c) F10
(d) F2
Answer:
(a) F5

Question 6. [ch: 5] [marks: 1]
Which of the following is the output of the given Python code if the value of a is 52 ?
```python
x="even" if a%2==0 else "odd"
print(x)
```
(a) error
(b) even
(c) no output
(d) odd
Answer:
(a) error or (b) even (as per the official key, both options are awarded marks; `even` when `a = 52` is assigned, `error` as `a` is undefined in the snippet)

Question 7. [ch: 7] [marks: 1]
A function which calls itself is called as :
(a) Lambda
(b) Built in
(c) Return
(d) Recursion
Answer:
(d) Recursion

Question 8. [ch: 8] [marks: 1]
Which of the following operator is used for concatenation ?
(a) `*`
(b) `+`
(c) `=`
(d) `&`
Answer:
(b) `+`

Question 9. [ch: 9] [marks: 1]
If `mylist = [10, 20, 30, 40]` then `mylist.append(35)` will result :
(a) `[10, 35, 20, 30, 40]`
(b) `[10, 20, 30, 40, 35]`
(c) `[35, 10, 20, 30, 40]`
(d) `[10, 20, 30, 35, 40]`
Answer:
(b) `[10, 20, 30, 40, 35]`

Question 10. [ch: 10] [marks: 1]
Which of the following is the private class variable ?
(a) `$$num`
(b) `__num`
(c) `++num`
(d) `##num`
Answer:
(b) `__num`

Question 11. [ch: 11] [marks: 1]
Who is called Father of Relational Database from the following ?
(a) Edgar Frank Codd
(b) Chris Date
(c) Chand
(d) Hugh Darween
Answer:
(a) Edgar Frank Codd

Question 12. [ch: 12] [marks: 1]
__________ command is used to change the structure of the table.
(a) MODIFY
(b) SELECT
(c) ALTER
(d) ORDER BY
Answer:
(c) ALTER

Question 13. [ch: 13] [marks: 1]
The expansion of CRLF is :
(a) Control Router and Line Feed
(b) Carriage Return and Line Feed
(c) Control Return and Line Feed
(d) Carriage Return and Form Feed
Answer:
(b) Carriage Return and Line Feed

Question 14. [ch: 14] [marks: 1]
A framework for interfacing Python and C++ is :
(a) Cython
(b) Ctypes
(c) Boost
(d) SWIG
Answer:
(c) Boost

Question 15. [ch: 15] [marks: 1]
__________ function returns the largest value of the selected column.
(a) `HIGH()`
(b) `MAX()`
(c) `MAXIMUM()`
(d) `LARGE()`
Answer:
(b) `MAX()`

### Part II. Answer any six questions. Question No. 24 is compulsory (6 × 2 = 12)

Question 16. [ch: 1] [marks: 2]
What is subroutine ?
Answer:
Subroutines are the basic building blocks of computer programs.
*(or)*
Subroutines are small sections of code that are used to perform a particular task that can be used repeatedly.

Question 17. [ch: 3] [marks: 2]
How Python represents the Private and Protected Access specifiers ?
Answer:
Python prescribes a convention of prefixing the name of the variable or method with single (`_`) or double (`__`) underscore to emulate the behavior of protected and private access specifiers.

Question 18. [ch: 5] [marks: 2]
What is the output of the following Python code ?
```python
a=10
b=3
print(a/b)
print(a%b)
print(a**b)
print(a//b)
```
Answer:
```
3.3333333333333335
1
1000
3
```
*(Note: `3.33` or `3.3333333333333335` or `3.33.....` is accepted for the first line.)*

Question 19. [ch: 7] [marks: 2]
Evaluate the following function and write the output.
```python
import math
x=26.72
y=64
print(math.floor(x))
print(math.ceil(x))
print(math.sqrt(y))
print(round(x,1))
```
Answer:
```
26
27
8.0
26.7
```

Question 20. [ch: 9] [marks: 2]
What will be the value of `x` in the following Python code ?
```python
l=[1, 2, 3, 4, [5, 6, 7]]
x=len(l)
```
Answer:
`5`

Question 21. [ch: 11] [marks: 2]
What is data consistency ?
Answer:
Data Consistency means that data values are the same at all instances of a database.
*(or)*
Dealing consistency of live data that is constantly updated and maintained.

Question 22. [ch: 13] [marks: 2]
What is the use of `next()` function ?
Answer:
In sorting, the row heading also gets sorted; to avoid that, the first row should be skipped.
*(or)*
It is used to skip a row of the CSV file.

Question 23. [ch: 11] [marks: 2]
Mention the users who uses the database.
Answer:
Users of database can be human users, other programs, or applications.

Question 24. [ch: 9] [marks: 2]
What will be the output of following Python code ?
```python
s=[x**2 for x in range(1, 5)]
print(s)
print(sum(s))
```
Answer:
```
[1, 4, 9, 16]
30
```

### Part III. Answer any six questions. Question No. 33 is compulsory (6 × 3 = 18)

Question 25. [ch: 2] [marks: 3]
What are the different ways to access the elements of a list ? Give example.
Answer:
The elements of a list can be accessed in two ways:
1. **Multiple assignment:**
   ```
   lst := [10, 20]
   x, y := lst
   # x will become 10 and y will become 20.
   ```
2. **Element selection operator:**
   ```
   lst[0]    # returns 10
   ```
*(or)*
- Index value can be used to access an element in a list. In Python, index value is an integer number which can be positive or negative.
  ```python
  Marks = [10, 23, 41, 75]
  print(Marks[0])
  print(Marks[-1])
  ```

Question 26. [ch: 4] [marks: 3]
What do you understand by Dynamic Programming ?
Answer:
- Dynamic programming is an algorithmic design method that can be used when the solution to a problem can be viewed as the result of a sequence of decisions.
- Dynamic programming is used whenever problems can be divided into similar sub-problems.
- The given problem will be divided into smaller overlapping sub-problems.
- An optimum solution for the given problem can be achieved by using result of smaller sub-problem.
- Dynamic algorithms use Memoization.
*(Any three points)*

Question 27. [ch: 6] [marks: 3]
Write a program to display all 3 digit odd numbers.
Answer:
```python
for i in range(101, 1000, 2):
    print(i)
```

Question 28. [ch: 8] [marks: 3]
Write a short note about the following with suitable example.
(a) `capitalize()`
(b) `swapcase()`
Answer:
(a) **`capitalize()`:** Used to capitalize the first character of the string.
```python
city = "chennai"
print(city.capitalize())
# Output: Chennai
```
(b) **`swapcase()`:** It will change case of every character to its opposite case vice-versa.
```python
str1 = "tAmiLNaDu"
print(str1.swapcase())
# Output: TaMIlnAdU
```

Question 29. [ch: 10] [marks: 3]
How to define constructor and destructor in Python ?
Answer:
- **Constructor:** Constructor is a special function that is automatically executed when an object is created. `__init__` is used as constructor.
  ```python
  def __init__(self, [args....]):
      <statements>
  ```
- **Destructor:** Destructor is a special function that is automatically executed when an object exits from the scope. `__del__` is used as destructor.
  ```python
  def __del__(self, [args....]):
      <statements>
  ```

Question 30. [ch: 14] [marks: 3]
Differentiate PYTHON and C++.
Answer:
| PYTHON | C++ |
| --- | --- |
| Python is typically an "interpreted" language. | C++ is typically a "compiled" language. |
| Python is a dynamic-typed language. | C++ is compiled statically typed language. |
| Data type is not required while declaring variable. | Data type is required while declaring variable. |
| It can act both as scripting and general purpose language. | It is a general purpose language. |

*(Any 3 points)*

Question 31. [ch: 12] [marks: 3]
Write a SQL statement to modify the student table structure by adding a new field.
Answer:
```sql
ALTER TABLE Student ADD Address char(50);
```

Question 32. [ch: 16] [marks: 3]
Write any three key differences between Histogram and Bar Graph.
Answer:
| Histogram | Bar Graph |
| --- | --- |
| 1. A graphical representation that displays data by way of bars to show the frequency of numerical data. | A pictorial representation of data that uses bars to compare different categories of data. |
| 2. Represents the frequency distribution of continuous variables. | Diagrammatic comparison of discrete variables. |
| 3. Presents numerical data. | Shows categorical data. |
| 4. There is no gap between the bars. | There is proper spacing between bars in a bar graph that indicates discontinuity. |
| 5. Its items are numbers representing ranges of data. | Items are considered as individual entities. |
| 6. Rearranging the blocks from highest to lowest cannot be done. | Rearranging the blocks from highest to lowest can be done. |
| 7. The width of rectangular blocks in a histogram may or may not be same. | The width of the bars in a bar graph is always same. |

*(Any 3 points)*

Question 33. [ch: 8] [marks: 3]
What will be the output of the given Python code ?
```python
a="Computer"
b="Science"
x=a[:3]+b[len(b)-2:]
print(x.upper())
```
Answer:
`COMCE`

### Part IV. Answer all the questions (5 × 5 = 25)

Question 34 (a). [ch: 1] [marks: 5]
Identify in the following program.
```
let rec gcd a b :=
    if b < > 0 then gcd b (a mod b)
    else
    return a
```
(i) Name of the function.
(ii) Identify the statement which tells it is a recursive function.
(iii) Name of the argument variables.
(iv) Statement which invoke the function recursively.
(v) Statement which terminates the recursion.
Answer:
(i) `gcd`
(ii) `let rec gcd a b :=`
(iii) `a, b`
(iv) `if b <> 0 then gcd b (a mod b)`
(v) `return a`

Question 34 (b). [ch: 9] [marks: 5]
Explain the different ways to delete elements from the list in Python with example.
Answer:
The four ways to delete elements from a list in Python are:
1. **`del` statement:** Deletes known elements at a specific index or slice, or deletes the entire list.
   ```python
   MySubjects = ['Tamil', 'English', 'CS', 'Maths']
   del MySubjects[1]     # deletes 'English'
   del MySubjects[1:3]   # deletes slice
   ```
2. **`remove()`:** Deletes an element from the list if its index is not known (removes the first matching value).
   ```python
   MyList = [12, 89, 34, 89]
   MyList.remove(89)     # [12, 34, 89]
   ```
3. **`pop()`:** Deletes an element using its given index value and prints/returns the deleted element. If no index is given, it deletes and returns the last element.
   ```python
   MyList = [12, 89, 34]
   MyList.pop(1)         # removes and returns 89
   ```
4. **`clear()`:** Deletes all the elements in the list and leaves an empty list `[]`.
   ```python
   MyList = [12, 89, 34]
   MyList.clear()        # []
   ```

Question 35 (a). [ch: 4] [marks: 5]
Explain Linear Search Algorithm.
Answer:
**Linear search:**
Linear search, also called sequential search, is a sequential method for finding a particular value in a list. This method checks the search element with each element in sequence until the desired element is found or the list is exhausted. In this searching algorithm, the list need not be ordered.

**Procedure:**
1. Traverse the array using `for` loop.
2. In every iteration, compare the target search key value with the current value of the list.
3. If the values match, display the current index and value of the array.
4. If the values do not match, move on to the next array element.
5. If no match is found, display that the search element is not found.

Question 35 (b). [ch: 6] [marks: 5]
Write a Python program to calculate factorial of the given number using for loop.
Answer:
```python
n = int(input("Enter a number: "))
fact = 1
for i in range(1, n + 1):
    fact = fact * i
print("Factorial =", fact)
```

Question 36 (a). [ch: 5] [marks: 5]
Describe in detail the procedure of script mode programming in Python.
Answer:
**Script mode programming:**
- A script is a text file containing the Python statements.
- Python Scripts are reusable code.
- Once the script is created, it can be executed again and again without retyping.
- The Scripts are editable.

1. **Creating Scripts in Python:**
   Choose `File -> New File` (or press `Ctrl + N`).
2. **Saving Python Script:**
   Choose `File -> Save` (or press `Ctrl + S`) and save with `.py` extension.
3. **Executing Python Script:**
   Choose `Run -> Run Module` (or press `F5`).

Question 36 (b). [ch: 3] [marks: 5]
Explain the scope of variables in Python with example.
Answer:
There are four types of variable scope in Python (LEGB rule):
1. **Local scope:** A variable defined inside a function is local to that function and can be accessed only inside it.
   ```python
   def disp():
       a = 7
       print(a)
   disp()
   ```
2. **Enclosed scope:** A variable defined in an outer (enclosing) function is accessible to an inner (nested) function.
   ```python
   def outer():
       a = 10
       def inner():
           print(a)
       inner()
   ```
3. **Global scope:** A variable defined outside all functions in the uppermost level of a program is accessible anywhere in the program.
   ```python
   a = 10
   def disp():
       print(a)
   disp()
   ```
4. **Built-in scope:** Pre-loaded names in Python's built-in scope module (such as `print()`, `len()`).

*(Alternatively, explaining Local scope and Global scope with suitable examples is also accepted as per the official key.)*

Question 37 (a). [ch: 8] [marks: 5]
Write the output of the following Python statements.
```python
str1="Welcome to Python Programming"
print(str1[11:16])
print(str1[11:])
print(str1[:7])
print(str1[::3])
print(str1[::-5])
```
Answer:
```
Pytho
Python Programming
Welcome
WceoyoPgmn
gaPttc
```

Question 37 (b). [ch: 11] [marks: 5]
Explain the different types of relationship mapping in database.
Answer:
**Relationship Mapping:**
1. **One-to-One Relationship:** One entity in table A is related to at most one entity in table B (e.g., a student has one exam number).
2. **One-to-Many Relationship:** One entity in table A is related to many entities in table B, while an entity in B is related to only one entity in A (e.g., one department has many staff members).
3. **Many-to-One Relationship:** Many entities in table A are related to a single entity in table B (e.g., many staff members work in one department).
4. **Many-to-Many Relationship:** Multiple entities in table A are associated with multiple entities in table B (e.g., students and courses, or books and students).

Question 38 (a). [ch: 12] [marks: 5]
Consider the following `student` table. Write SQL commands for the questions (i) to (v).

| Rollno | Name | Gender | Average |
| --- | --- | --- | --- |
| 101 | ANU | Female | 98 |
| 102 | BALAN | Male | 95 |
| 103 | RAVI | Male | 82 |
| 104 | DEVI | Female | 89 |
| 105 | MANI | Male | 75 |

(i) To display all details of all students in descending order of name.
(ii) To add details of a new student.
(iii) To display all student details whose Average is between 70 and 90.
(iv) To remove the student detail whose Rollno = 103.
(v) To display the details of female students.
Answer:
```sql
-- (i)
SELECT * FROM student ORDER BY name DESC;

-- (ii)
INSERT INTO student VALUES (106, 'RAMESH', 'Male', 80);
-- (or)
INSERT INTO student (rollno, Name, Gender, Average) VALUES (106, 'RAMESH', 'Male', 80);

-- (iii)
SELECT * FROM student WHERE average BETWEEN 70 AND 90;
-- (or)
SELECT * FROM student WHERE average >= 70 AND average <= 90;

-- (iv)
DELETE FROM student WHERE rollno = 103;

-- (v)
SELECT * FROM student WHERE gender = 'Female';
```

Question 38 (b). [ch: 16] [marks: 5]
Write the Matplotlib functions for the following statements.
(i) To label the x axis.
(ii) To label the y axis.
(iii) To assign the plot's title.
(iv) To display the plot.
(v) To invoke the default legend.
Answer:
(i) `plt.xlabel()` or `xlabel()`
(ii) `plt.ylabel()` or `ylabel()`
(iii) `plt.title()` or `title()`
(iv) `plt.show()` or `show()`
(v) `plt.legend()` or `legend()`
