---
title: Computer Applications — March 2024 Public Examination
class: 12
subject: comp-app
medium: english-medium
exam: March 2024 Public Examination
time: 3 hours
max_marks: 70
source: https://padasalai.info/wp-content/uploads/2024/03/12th-Computer-Applications-Public-Exam-March-2024-Original-Question-Paper-PDF-Download.pdf
answers_source: official
---

## Computer Applications — March 2024 Public Examination

### Part I. Answer all the questions (15 × 1 = 15)

Question 1. [ch: 1] [marks: 1]
AIFF file format was developed by __________.
(a) Apple Inc.
(b) TCS
(c) IBM
(d) MicroSoft
Answer:
(a) Apple Inc.

Question 2. [ch: 3] [marks: 1]
Identify the data query language command used to retrieve the data from database.
(a) Delete
(b) Insert
(c) Select
(d) Update
Answer:
(c) Select

Question 3. [ch: 4] [marks: 1]
Which statement is used to show the output of a string or other data in the screen in PHP ?
(a) for
(b) switch
(c) while
(d) echo
Answer:
(d) echo

Question 4. [ch: 6] [marks: 1]
Which of the following is used to terminate from the switch statement ?
(a) goto
(b) break
(c) return
(d) continue
Answer:
(b) break

Question 5. [ch: 7] [marks: 1]
What is the output of the following code ?
```php
for($i=5; $i>=1; $i--)
{
  echo $i . "<br>";
}
```
(a) 5432
(b) 12345
(c) 1234
(d) 54321
Answer:
(d) 54321

(Note: In the official DGE key, full 1 mark is awarded for mere attempt due to a print typo `$i` / `Si` in the question paper.)

Question 6. [ch: 9] [marks: 1]
Which of the following is the correct function for closing connection in PHP ?
(a) `mysql_close("Connection Object");`
(b) `mysqli_close("Connection Object");`
(c) `mysqli_close("Database Object");`
(d) `close("Connection Object");`
Answer:
(b) `mysqli_close("Connection Object");`

Question 7. [ch: 11] [marks: 1]
In mobile network, landareas for network coverage was distributed as __________.
(a) Range
(b) Cells
(c) Service
(d) Transceiver
Answer:
(b) Cells

Question 8. [ch: 12] [marks: 1]
How many bits are used in the IPv6 addresses ?
(a) 128
(b) 32
(c) 16
(d) 64
Answer:
(a) 128

Question 9. [ch: 13] [marks: 1]
Which of the following Connector is called as Champ Connector ?
(a) RJ14
(b) RJ11
(c) RJ45
(d) RJ21
Answer:
(d) RJ21

Question 10. [ch: 2] [marks: 1]
Place option is present in __________ menu.
(a) Layout
(b) File
(c) Window
(d) Edit
Answer:
(b) File

Question 11. [ch: 15] [marks: 1]
Expansion of SME is :
(a) Sound Messaging Enterprises
(b) Small and Medium-sized Enterprises
(c) Short Messaging Enterprises
(d) Simple and Medium Enterprises
Answer:
(b) Small and Medium-sized Enterprises

Question 12. [ch: 16] [marks: 1]
Which of the following is correctly matched ?
(a) Stored value card - Pay later
(b) Credit card - Pay before
(c) Smart card - Pay any time
(d) Debit card - Pay now
Answer:
(d) Debit card - Pay now

Question 13. [ch: 12] [marks: 1]
Root name server are maintained by __________.
(a) WHO
(b) IANA
(c) DNS
(d) ICANN
Answer:
(d) ICANN

Question 14. [ch: 17] [marks: 1]
Which of the following is **not** a security element involved in E-Commerce ?
(a) Phishing
(b) Authenticity
(c) Privacy
(d) Confidentiality
Answer:
(a) Phishing

Question 15. [ch: 5] [marks: 1]
A user-defined function in PHP starts with the keyword __________.
(a) defined
(b) function
(c) funct
(d) def
Answer:
(b) function

### Part II. Answer any six questions. Question No. 24 is compulsory (6 × 2 = 12)

Question 16. [ch: 1] [marks: 2]
List out the audio file formats.
Answer:
WAV, MP3, OGG, AIFF, WMA, RA.

Question 17. [ch: 3] [marks: 2]
Write short note on Cardinality in Data Base Management System.
Answer:
Cardinality is defined as the number of items that must be included in a relationship (or the number of different values in any given table column).
The three classifications in Cardinality are:
1. One-to-One
2. One-to-Many
3. Many-to-Many

Question 18. [ch: 5] [marks: 2]
How do you call a function in PHP ?
Answer:
A function is called simply by using the function name, along with an argument list.
Example:
```php
function greet($name) {
  echo "Hello " . $name;
}
greet("World");
```

Question 19. [ch: 10] [marks: 2]
What are the common uses of computer network ?
Answer:
1. Communication
2. Resource sharing
3. Information sharing

Question 20. [ch: 14] [marks: 2]
Write short note on $\text{NS}_2$.
Answer:
- $\text{NS}_2$ is the abbreviation of **Network Simulator version 2**.
- It was considered explicitly for exploration in network communication and is an event-driven open-source simulator in computer networks.

Question 21. [ch: 3] [marks: 2]
List out any two DDL and DML commands with its Syntax.
Answer:
**DDL Commands** (e.g., `CREATE`, `ALTER`, `DROP`, `RENAME`, `TRUNCATE`):
- `CREATE TABLE table_name (col1 datatype, col2 datatype);`
- `DROP TABLE table_name;`

**DML Commands** (e.g., `INSERT`, `UPDATE`, `DELETE`):
- `INSERT INTO table_name (col1, col2) VALUES (val1, val2);`
- `DELETE FROM table_name WHERE condition;`

Question 22. [ch: 11] [marks: 2]
What are the layers available in TCP/IP reference model ?
Answer:
1. Network Access Layer
2. Internet Layer
3. Transport Layer
4. Application Layer

Question 23. [ch: 7] [marks: 2]
Differentiate - `while` loop and `do... while` loop in PHP.
Answer:
1. In a `while` loop, the condition is tested at the **entry** of the loop (entry-controlled); in a `do...while` loop, the condition is tested at the **exit** of the loop (exit-controlled).
2. A `while` loop may execute **zero times** if the condition is initially false; a `do...while` loop executes **at least once** even if the condition is false.

Question 24. [ch: 8] [marks: 2]
Write the syntax to open file function in PHP with an example.
Answer:
**Syntax:**
```php
$file_object = fopen("Filename", "Read/WriteMode") or die("Error Message");
```
**Example:**
```php
$myfile = fopen("student.txt", "r") or die("Unable to open file!");
```

### Part III. Answer any six questions. Question No. 33 is compulsory (6 × 3 = 18)

Question 25. [ch: 18] [marks: 3]
List few types of business documents that are transmitted through EDI.
Answer:
Delivery notes, Invoices, Purchase orders, Advance ship notice, Functional acknowledgements.

Question 26. [ch: 15] [marks: 3]
Write a note on B2B module in E-commerce.
Answer:
In B2B (Business-to-Business) E-Commerce, commercial transactions take place between different business organizations through the Internet. Outsourcing and offshoring are generally associated with B2B E-Commerce (e.g., a manufacturer ordering raw materials from a supplier online).

Question 27. [ch: 17] [marks: 3]
Briefly explain any two E-commerce security threats.
Answer:
1. **Information leakage:** Sensitive business or customer data (such as credit card details) is exposed or stolen by unauthorized parties during transmission or storage.
2. **Phishing:** Fraudulent emails or fake websites masquerading as legitimate businesses trick users into revealing passwords, PINs, or financial details.
(Other valid threats: Tampering, Payment frauds, Malicious code threats, Distributed Denial of Service (DDoS) Attacks, Cyber Squatting, Typopiracy.)

Question 28. [ch: 13] [marks: 3]
Write about Null Modem Cable.
Answer:
A cable interconnecting two devices directly (without a modem) is known as a null modem cable.
Example: Crossover cable, RS-232 cable, Rollover cable.

Question 29. [ch: 2] [marks: 3]
How do you rejoin split blocks in PageMaker ?
Answer:
1. Place the cursor on the bottom handle of the second text block, click and drag the bottom handle up to the top.
2. Then place the cursor on the bottom handle of the first text block, and click and drag the bottom handle down if necessary.

Question 30. [ch: 16] [marks: 3]
Briefly explain the stored value card and its types.
Answer:
Stored value card is a type of debit card that is pre-loaded with a certain amount (value), with which a payment is made.
**Types:**
1. Closed loop (single purpose)
2. Open loop (multipurpose)

Question 31. [ch: 18] [marks: 3]
List the various layers of EDI.
Answer:
1. Semantic layer
2. Standard translation layer
3. Transport layer
4. Physical layer

Question 32. [ch: 9] [marks: 3]
Write MySQLi connection syntax with example.
Answer:
**Syntax:**
```php
mysqli_connect("Server name", "User Name", "Password", "DB Name");
```
**Example:**
```php
$conn = mysqli_connect("localhost", "root", "", "school_db");
```

Question 33. [ch: 5] [marks: 3]
What will be the output of the following in PHP code ?
```php
<?php
$array = array("a" => 10, "b" => 20, "c" => 30);
foreach ($array as $key => $value) {
  echo $key . " => " . $value . "<br>";
}
?>
```
Answer:
```
a=>10
b=>20
c=>30
```

### Part IV. Answer all the questions (5 × 5 = 25)

Question 34 (a). [ch: 2] [marks: 5]
Write the steps to draw a star using Polygon tool.
Answer:
1. Click on the **Polygon tool** and draw a Polygon.
2. Click **Element > Polygon Settings**. A dialogue box appears.
3. Type **5** in the **Number of sides** text box.
4. Type **50%** in the **Star inset** text box.
5. Click **OK**.

Question 34 (b). [ch: 18] [marks: 5]
Briefly explain various types of EDI.
Answer:
1. **Direct EDI:** A direct point-to-point connection between two trading partners over the internet or leased lines.
2. **EDI via VAN:** Uses a Value Added Network (VAN) as an intermediary mailbox service to route and store EDI documents.
3. **EDI via FTP/VPN, SFTP, FTPS:** Transfers EDI files securely over standard internet file transfer protocols.
4. **Web EDI:** Enables small businesses to exchange EDI documents using a standard web browser via web forms.
5. **Mobile EDI:** Allows EDI transactions and approvals to be carried out via mobile devices.

Question 35 (a). [ch: 13] [marks: 5]
Explain the components used in Ethernet cabling.
Answer:
1. **Patch Cable (Twisted pair):** Unshielded or shielded twisted pair cable (e.g., Cat5e, Cat6) used to connect network devices.
2. **RJ45 Connector:** An 8-pin modular jack attached to the ends of an Ethernet cable.
3. **Ethernet Ports:** Network interface sockets on computers, switches, and routers that accept RJ45 connectors.
4. **Crimping Tool:** A hand tool used to attach and press the RJ45 connector securely onto the twisted pair cable.

Question 35 (b). [ch: 14] [marks: 5]
Differentiate open source and proprietary software.
Answer:
1. **Source code:** In open-source software, the source code is freely available to view, modify, and distribute; in proprietary software, the source code is kept closed by the vendor.
2. **Cost & Licensing:** Open-source software is usually free of cost under open licenses (e.g., GPL, MIT); proprietary software requires purchasing a commercial license.
3. **Customization:** Users can customize open-source software to their needs; proprietary software cannot be modified by users.

Question 36 (a). [ch: 3] [marks: 5]
List the basic concepts of E-R model with suitable example.
Answer:
The three basic concepts of the Entity-Relationship (E-R) model are:
1. **Entity or Entity type:** A real-world object or thing distinguishable from other objects (e.g., `Student`, `Teacher`).
2. **Attributes:** Properties or characteristics that describe an entity (e.g., `RollNo`, `Name`, `Age` for `Student`).
3. **Relationship:** An association among two or more entities (e.g., `Teacher` *teaches* `Student`).

Question 36 (b). [ch: 12] [marks: 5]
Explain how the DNS is working.
Answer:
1. When the user enters the URL in the browser, the system first checks its DNS cache for the corresponding IP address.
2. If the IP address is found in the cache, the information is retrieved from cache. If not, the system queries the resolver.
3. Each resolver has its own cache and if found there, the information is retrieved. If not, the query is passed to the next domain server (root / TLD).
4. Until the query is resolved, it is passed to the next-level domains. Finally, the IP address is detected and the corresponding record is sent to the resolver.
5. The resolver returns the record back to the computer browser.

Question 37 (a). [ch: 17] [marks: 5]
Explain authentication protocols.
Answer:
1. **Secure Electronic Transaction (SET):** A security protocol developed by Visa and MasterCard for securing credit card transactions over the Internet using digital signatures and certificates to authenticate cardholders and merchants.
2. **Secure Sockets Layer (SSL):** A cryptographic protocol that provides end-to-end encryption and authentication between a web browser and a web server (HTTPS), ensuring data privacy and integrity during transmission.

Question 37 (b). [ch: 5] [marks: 5]
Explain user defined function concepts in PHP with suitable examples.
Answer:
- **User-defined function:** A block of reusable statements written by the programmer to perform a specific task.
- **Function definition / declaration:** Declared using the `function` keyword followed by the function name and parameter list:
  ```php
  function add($a, $b) {
    return $a + $b;
  }
  ```
- **Calling a function:** Invoked by writing the function name followed by arguments in parentheses:
  ```php
  echo add(10, 20); // Outputs 30
  ```

Question 38 (a). [ch: 1] [marks: 5]
Explain in detail about the roles of Multimedia production team and their responsibilities.
Answer:
Any five roles of a Multimedia production team:
1. **Production Manager:** Defines, coordinates, and oversees the entire multimedia project schedule and budget.
2. **Content Specialist:** Researches and prepares the accurate subject content for the multimedia application.
3. **Script Writer:** Writes the script, dialogue, and narrative flow for the project.
4. **Text Editor:** Edits, formats, and proofreads all textual content for clarity and correctness.
5. **Multimedia Architect:** Integrates text, graphics, audio, video, and animation using authoring tools.
(Other roles: Computer Graphic Artist, Audio and Video Specialist, Computer Programmer, Web Master.)

Question 38 (b). [ch: 7] [marks: 5]
Explain `'for'` looping structure with example.
Answer:
- **Use of `for` loop:** An entry-controlled loop used when the exact number of iterations is known in advance.
- **Syntax:**
  ```php
  for (initialization; condition; increment/decrement) {
    // statements to execute
  }
  ```
  - *Initialization* executes once at the start.
  - *Condition* is checked before each iteration.
  - *Increment/decrement* updates the loop counter after each iteration.
- **Example:**
  ```php
  for ($i = 1; $i <= 5; $i++) {
    echo $i . "<br>";
  }
  ```
