COMP3123 – Lab Test 1  
Student ID: 101505258  
Name: Tirth Rabadiya  

This project contains the solutions for COMP3123 Lab Test 1.  
All solutions are written in Node.js (tested in Visual Studio Code).  



Files Overview

Question 1
  - `lowerCaseWords.js` → Function to filter non-strings and convert remaining words to lowercase (returns a Promise).
  - `test_lowerCaseWords.js` → Test file for Question 1.

Question 2
  - `callbacks.js` → Demonstrates two Promises: one resolves after 500ms and one rejects after 500ms.

Question 3
  - `createLogs.js` → Creates a `Logs` directory with 10 log files (`log1.txt … log10.txt`).
  - `removeLogs.js` → Deletes all files in `Logs` and removes the directory.


Requirements

- Node.js (version 16 or higher recommended)
- Visual Studio Code (or any editor/terminal)

Check installation:
```bash
node -v

Run the project

Q1. Lowercase Words

node test_lowerCaseWords.js

Q2. Callbacks with Promises

node callbacks.js

Q3. File Module (Logs)

Create logs:
node createLogs.js

Remove logs:
node removeLogs.js