// Generated: DA1300 holiday practice quiz questions
window.QUIZZES = {
 "bash": {
  "title": "Linux & Bash",
  "desc": "Files, folders, pipes, redirection, permissions and simple scripts.",
  "questions": [
   {
    "type": "match",
    "level": "easy",
    "q": "Match each command to what it does.",
    "pairs": [
     [
      "`pwd`",
      "Print the current directory's full path"
     ],
     [
      "`cp a.txt b.txt`",
      "Copy a file"
     ],
     [
      "`mv a.txt b.txt`",
      "Move or rename a file"
     ],
     [
      "`touch notes.txt`",
      "Create an empty file (or update its timestamp)"
     ],
     [
      "`man ls`",
      "Open the manual page for a command"
     ]
    ],
    "hint": "Most command names are short forms of English words: print working directory, copy, move, manual.",
    "explain": "`pwd` = print working directory, `cp` = copy, `mv` = move (also used to rename), `touch` creates an empty file if it does not exist, and `man` shows a command's manual (press q to quit).",
    "code": null
   },
   {
    "level": "easy",
    "q": "You are in `/home/student/pds/labs`. Where are you after running `cd ..`?",
    "code": null,
    "options": [
     "`/home/student`",
     "`/home/student/pds`",
     "`/`",
     "`/home/student/pds/labs/..` (a new folder)"
    ],
    "answer": 1,
    "hint": "`..` always means 'one level up'.",
    "explain": "`..` refers to the parent directory, so `cd ..` moves from labs up to pds.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command creates a new, empty directory called `results`?",
    "code": null,
    "options": [
     "`touch results`",
     "`mkdir results`",
     "`cd results`",
     "`new results`"
    ],
    "answer": 1,
    "hint": "Its name is short for 'make directory'.",
    "explain": "`mkdir` makes a directory. `touch results` would create an empty file instead.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does `ls -a` show that plain `ls` does not?",
    "code": null,
    "options": [
     "File sizes",
     "Hidden files and folders, whose names start with a dot",
     "Only directories",
     "Files sorted by date"
    ],
    "answer": 1,
    "hint": "Think of files like `.bashrc` or `.gitignore`.",
    "explain": "Names that start with `.` are hidden by default. `-a` (all) shows them too, including `.` and `..`.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command prints the entire contents of `notes.txt` to the terminal?",
    "code": null,
    "options": [
     "`cat notes.txt`",
     "`ls notes.txt`",
     "`cd notes.txt`",
     "`echo notes.txt`"
    ],
    "answer": 0,
    "hint": "The command's name comes from 'concatenate'.",
    "explain": "`cat` prints file contents. `echo notes.txt` just prints the text 'notes.txt'.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "`log.txt` already has 3 lines. After running `echo hello >> log.txt`, how many lines does it have?",
    "code": "printf 'a\\nb\\nc\\n' > log.txt\necho hello >> log.txt\nwc -l < log.txt",
    "options": [
     "1",
     "3",
     "4",
     "0"
    ],
    "answer": 2,
    "hint": "`>` and `>>` are different: one overwrites, one appends.",
    "explain": "`>>` appends to the end of the file, so it now has 4 lines. A single `>` would have replaced the contents, leaving 1 line.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "In a path such as `~/data/input.csv`, what does `~` stand for?",
    "code": null,
    "options": [
     "The root directory /",
     "The current directory",
     "Your home directory",
     "The parent directory"
    ],
    "answer": 2,
    "hint": "Typing `cd ~` (or just `cd`) takes you there.",
    "explain": "`~` is shorthand for your home directory, for example /home/student.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command shows only the first 5 lines of `data.csv`?",
    "code": null,
    "options": [
     "`tail -n 5 data.csv`",
     "`head -n 5 data.csv`",
     "`cat -5 data.csv`",
     "`top 5 data.csv`"
    ],
    "answer": 1,
    "hint": "One command looks at the start of a file and another at the end.",
    "explain": "`head -n 5` prints the first 5 lines. `tail -n 5` would print the last 5.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command deletes the directory `old/` together with everything inside it?",
    "code": null,
    "options": [
     "`rm old`",
     "`rmdir old`",
     "`rm -r old`",
     "`del old`"
    ],
    "answer": 2,
    "hint": "Plain `rm` refuses to delete directories, and `rmdir` only removes empty ones.",
    "explain": "`-r` (recursive) lets `rm` remove a directory and all its contents. Be careful: there is no recycle bin in the shell.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does `wc -l report.txt` print?",
    "code": null,
    "options": [
     "The number of words in report.txt",
     "The number of lines in report.txt, followed by the file name",
     "The longest line in report.txt",
     "The last line of report.txt"
    ],
    "answer": 1,
    "hint": "`wc` is 'word count'; `-l` picks one of the things it counts.",
    "explain": "`wc -l` counts lines and prints the count followed by the file name, for example `42 report.txt`.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "A folder contains `a.py`, `b.py` and `notes.txt` (no hidden files). What does `ls | wc -l` print?",
    "code": "ls | wc -l",
    "options": [
     "1",
     "2",
     "3",
     "a.py b.py notes.txt"
    ],
    "answer": 2,
    "hint": "The pipe `|` sends the output of `ls` into `wc -l` as its input.",
    "explain": "When its output goes into a pipe, `ls` prints one name per line, so `wc -l` counts 3 lines.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "Which command finds lines containing 'error', 'Error' or 'ERROR' in `app.log`?",
    "code": null,
    "options": [
     "`grep error app.log`",
     "`grep -i error app.log`",
     "`grep -v error app.log`",
     "`grep -c error app.log`"
    ],
    "answer": 1,
    "hint": "One of these options makes the search ignore case.",
    "explain": "`-i` makes grep case-insensitive. `-v` prints lines that do NOT match, and `-c` prints only the count of matching lines.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "A file `fruits.txt` contains the lines: apple, banana, grape, pineapple (one per line). What does `grep -c apple fruits.txt` print?",
    "code": "grep -c apple fruits.txt",
    "options": [
     "1",
     "2",
     "3",
     "apple"
    ],
    "answer": 1,
    "hint": "grep matches the pattern anywhere inside a line, not just whole lines.",
    "explain": "'apple' appears in both 'apple' and 'pineapple', so 2 lines match and `-c` prints 2.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "A folder contains `data.csv`, `data1.csv`, `data2.csv` and `data10.csv`. Which files does `ls data?.csv` list?",
    "code": "ls data?.csv | tr '\\n' ' ' | sed 's/ $//' | sed 's/^/`/; s/$/`/'",
    "options": [
     "All four files",
     "`data1.csv data2.csv`",
     "`data1.csv data10.csv data2.csv`",
     "`data.csv` only"
    ],
    "answer": 1,
    "hint": "In a wildcard, `?` matches exactly one character and `*` matches any number.",
    "explain": "`?` stands for exactly one character, so it matches data1.csv and data2.csv. It does not match data.csv (zero characters) or data10.csv (two characters).",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "x=5\necho \"$x\" '$x'",
    "options": [
     "5 5",
     "$x $x",
     "5 $x",
     "$x 5"
    ],
    "answer": 2,
    "hint": "Double quotes and single quotes treat `$` differently.",
    "explain": "Inside double quotes, variables are expanded, so \"$x\" becomes 5. Inside single quotes everything is literal, so '$x' stays as $x.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "Why does `count = 10` fail in Bash with `count: command not found`?",
    "code": null,
    "options": [
     "Variable names cannot be words",
     "Bash assignments must not have spaces around `=`; with spaces, Bash runs `count` as a command",
     "Numbers must be quoted",
     "You must write `let count = 10`"
    ],
    "answer": 1,
    "hint": "Compare `count=10` and `count = 10`.",
    "explain": "Bash treats `count = 10` as the command `count` with the arguments `=` and `10`. Write `count=10` with no spaces.",
    "type": "mcq"
   },
   {
    "type": "fill",
    "level": "medium",
    "q": "`ls -l` shows `-rwxr-x--- run.sh`. Fill in the number that sets exactly these permissions.",
    "accept": [
     "750"
    ],
    "hint": "Use r = 4, w = 2, x = 1 and add them up for owner, group and others separately.",
    "explain": "Owner rwx = 4+2+1 = 7, group r-x = 4+1 = 5, others --- = 0, so the command is `chmod 750 run.sh`.",
    "code": "chmod ___ run.sh",
    "placeholder": "e.g. 644"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "echo \"Lines: $(wc -l < f.txt)\"",
    "options": [
     "Lines: 3",
     "Lines: $(wc -l < f.txt)",
     "Lines: 3 f.txt",
     "Lines:"
    ],
    "answer": 0,
    "hint": "`$( ... )` runs a command and puts its output in that place.",
    "explain": "Command substitution runs `wc -l < f.txt`. Because the input comes through `<`, wc prints only the number (no file name), giving 'Lines: 3'.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "Which command renames `draft.txt` to `final.txt` in the same folder?",
    "code": null,
    "options": [
     "`cp draft.txt final.txt`",
     "`mv draft.txt final.txt`",
     "`rename final.txt`",
     "`ln draft.txt final.txt`"
    ],
    "answer": 1,
    "hint": "Renaming is just moving a file to a new name.",
    "explain": "`mv` moves or renames. `cp` would leave the original draft.txt in place as well.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "`names.txt` has the lines: ravi, asha, ravi, meena, asha (one per line). Why should you use `sort names.txt | uniq` instead of just `uniq names.txt` to remove duplicates?",
    "code": null,
    "options": [
     "uniq only works on numbers",
     "uniq only removes duplicate lines that are next to each other, so they must be sorted first",
     "uniq cannot read files directly",
     "sort removes the duplicates and uniq just prints them"
    ],
    "answer": 1,
    "hint": "Run `uniq` on the file as it is: are the two 'ravi' lines adjacent?",
    "explain": "`uniq` collapses only consecutive repeated lines. Sorting first brings equal lines together, so `sort | uniq` leaves asha, meena, ravi.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "grep zzz words.txt\necho $?",
    "options": [
     "0",
     "1",
     "2",
     "Nothing"
    ],
    "answer": 1,
    "hint": "`$?` holds the exit status of the last command. What exit status does grep use when nothing matches?",
    "explain": "grep exits with 0 if it finds a match, 1 if it finds none, and 2 on an error such as a missing file. Here there is no match, so `$?` is 1.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "The folder `test` already exists. What happens with `mkdir test && cd test`?",
    "code": null,
    "options": [
     "mkdir fails, and cd still runs",
     "mkdir fails, so cd does not run",
     "mkdir silently overwrites test, then cd runs",
     "Both commands are skipped without any message"
    ],
    "answer": 1,
    "hint": "`&&` runs the second command only if the first succeeds.",
    "explain": "mkdir prints an error (File exists) and returns a non-zero status, so `&&` skips `cd test`. Use `;` to run both regardless, or `mkdir -p` to avoid the error.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "count=0\nfor f in a b c; do\n  count=$((count + 1))\ndone\necho $count",
    "options": [
     "0",
     "1",
     "3",
     "abc"
    ],
    "answer": 2,
    "hint": "`$(( ... ))` does integer arithmetic in Bash.",
    "explain": "The loop runs once for each of a, b and c, adding 1 each time, so count ends at 3.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "`nofile` does not exist. What appears on the screen after `ls nofile 2> err.txt`?",
    "code": null,
    "options": [
     "The error message",
     "Nothing; the error message goes into err.txt",
     "err.txt",
     "The contents of the folder"
    ],
    "answer": 1,
    "hint": "File descriptor 2 is standard error.",
    "explain": "`2>` redirects standard error, where `ls` writes its 'No such file' message. It goes into err.txt, so nothing is printed. Plain `>` only redirects standard output.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "`data.txt` holds unsorted lines. What is in `data.txt` after running `sort data.txt > data.txt`?",
    "code": "sort data.txt > data.txt\nwc -c < data.txt",
    "options": [
     "The same lines, sorted",
     "The same lines, unsorted",
     "Nothing; the file is now empty",
     "The lines twice"
    ],
    "answer": 2,
    "hint": "The shell sets up `>` before `sort` even starts.",
    "explain": "The shell opens data.txt for writing and truncates it to empty before running sort, so sort reads an empty file. Write to a new file, or use `sort -o data.txt data.txt`.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "You are in `/home/u/proj/src`. Where are you after `cd ../../docs` (assuming the folder exists)?",
    "code": null,
    "options": [
     "`/home/u/proj/docs`",
     "`/home/u/docs`",
     "`/home/docs`",
     "`/docs`"
    ],
    "answer": 1,
    "hint": "Each `..` goes up one level. Apply them one at a time.",
    "explain": "The first `..` takes you to /home/u/proj, the second to /home/u, and then docs gives /home/u/docs.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "`hello.sh` is in the current folder and is executable, but typing `hello.sh` gives `command not found`. Why does `./hello.sh` work?",
    "code": null,
    "options": [
     "`./` gives the script extra permissions",
     "Bash searches for commands only in the folders listed in PATH, which normally does not include the current folder",
     "The `.sh` extension must be hidden",
     "Scripts can only be run with sudo"
    ],
    "answer": 1,
    "hint": "Where does Bash look for programs such as `ls` or `python3`?",
    "explain": "Bash looks up command names in the PATH directories. The current folder is normally not on PATH (for safety), so you give an explicit path: `./hello.sh`.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "`show.sh` contains the single line `echo $1 $#`. What does `bash show.sh apple banana cherry` print?",
    "code": "bash show.sh apple banana cherry",
    "options": [
     "apple 3",
     "show.sh 3",
     "apple banana cherry",
     "apple 4"
    ],
    "answer": 0,
    "hint": "`$1` is the first argument, and `$#` is how many arguments there are. The script name is `$0`.",
    "explain": "$1 is 'apple' and $# counts the arguments, which is 3. The script name ($0) is not counted.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print, and what else happens?",
    "code": "if [ 5 > 10 ]; then echo yes; else echo no; fi",
    "options": [
     "no",
     "yes, and a file named 10 is created",
     "yes",
     "A syntax error"
    ],
    "answer": 1,
    "hint": "Inside `[ ]`, the `>` is not a comparison. What does `>` usually do in the shell?",
    "explain": "The shell treats `> 10` as output redirection: it creates a file named 10, and the test becomes `[ 5 ]`, which is true for any non-empty string. Use `-gt` for numbers: `[ 5 -gt 10 ]`.",
    "type": "mcq"
   },
   {
    "type": "order",
    "level": "hard",
    "q": "Put these pieces in order to build a pipeline that prints the 3 most common lines in `names.txt`, with their counts.",
    "items": [
     "`sort names.txt`",
     "`uniq -c`",
     "`sort -nr`",
     "`head -n 3`"
    ],
    "hint": "`uniq` only merges adjacent duplicates, so something must come before it. Counting has to happen before you can sort by count.",
    "explain": "`sort names.txt | uniq -c | sort -nr | head -n 3`. Sorting brings duplicates together, `uniq -c` counts them, `sort -nr` orders by count (numeric, largest first), and `head` keeps the top 3.",
    "code": null
   }
  ]
 },
 "git": {
  "title": "Git",
  "desc": "Commits, staging, branches, merging and working with remotes.",
  "questions": [
   {
    "level": "easy",
    "q": "Which command turns the current folder into a new Git repository?",
    "code": null,
    "options": [
     "`git start`",
     "`git init`",
     "`git clone`",
     "`git new`"
    ],
    "answer": 1,
    "hint": "It creates a hidden `.git` folder.",
    "explain": "`git init` creates a `.git` directory that stores the repository's history. `git clone` copies an existing repository instead.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command shows which files are modified, which are staged, and which are untracked?",
    "code": null,
    "options": [
     "`git log`",
     "`git status`",
     "`git diff`",
     "`git show`"
    ],
    "answer": 1,
    "hint": "Run it often; it also suggests what to do next.",
    "explain": "`git status` summarises the working directory and the staging area. `git log` shows commit history instead.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does `git add analysis.py` do?",
    "code": null,
    "options": [
     "Creates a new file called analysis.py",
     "Stages the current version of analysis.py for the next commit",
     "Commits analysis.py immediately",
     "Uploads analysis.py to GitHub"
    ],
    "answer": 1,
    "hint": "Git has a 'staging area' between your files and the history.",
    "explain": "`git add` copies the file's current contents into the staging area (the index). Nothing is recorded in history until you commit.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does `git commit -m \"Add BFS function\"` do?",
    "code": null,
    "options": [
     "Uploads the changes to GitHub",
     "Saves a snapshot of the staged changes in the repository's history, with that message",
     "Stages all modified files",
     "Creates a branch named 'Add BFS function'"
    ],
    "answer": 1,
    "hint": "A commit is a local snapshot. Uploading is a separate step.",
    "explain": "A commit records whatever is staged as a new snapshot in the local history, labelled with the message. It does not touch any remote.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command shows the list of past commits with their authors, dates and messages?",
    "code": null,
    "options": [
     "`git history`",
     "`git status`",
     "`git log`",
     "`git commits`"
    ],
    "answer": 2,
    "hint": "Add `--oneline` to it for a compact view.",
    "explain": "`git log` lists commits, newest first. `git log --oneline` shows one short line per commit.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does `git clone https://github.com/user/repo.git` do?",
    "code": null,
    "options": [
     "Creates an empty repository named repo",
     "Downloads a full copy of the repository, including its history, into a new folder",
     "Copies only the latest files, without history",
     "Uploads your folder to that URL"
    ],
    "answer": 1,
    "hint": "You get everything needed to work on the project offline.",
    "explain": "`git clone` makes a new folder with all files and the complete commit history, and remembers the URL as the remote `origin`.",
    "type": "mcq"
   },
   {
    "type": "order",
    "level": "easy",
    "q": "Put these steps in order, to get a change from your editor onto GitHub.",
    "items": [
     "Edit the file and save it",
     "`git add file`",
     "`git commit -m \"message\"`",
     "`git push`"
    ],
    "hint": "Working directory, then staging area, then local repository, then remote.",
    "explain": "You edit in the working directory, `git add` stages the change, `git commit` records it in your local history, and `git push` sends that commit to the remote.",
    "code": null
   },
   {
    "level": "easy",
    "q": "What is a `.gitignore` file for?",
    "code": null,
    "options": [
     "Listing files and patterns that Git should not track, such as `__pycache__/` or `*.log`",
     "Listing collaborators to ignore",
     "Deleting files from the repository",
     "Hiding the repository from GitHub search"
    ],
    "answer": 0,
    "hint": "Think about temporary files and large outputs you never want to commit.",
    "explain": "Patterns in .gitignore tell Git to leave matching untracked files out of `git status` and `git add`.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "You changed `main.py` but have not run `git add`. What does `git diff` (with no arguments) show?",
    "code": null,
    "options": [
     "Nothing, because only staged changes are shown",
     "The lines you changed in main.py since it was last staged or committed",
     "The list of all commits",
     "The differences between two branches"
    ],
    "answer": 1,
    "hint": "Plain `git diff` compares your working files with the staging area.",
    "explain": "With no arguments, `git diff` shows unstaged changes: what is different in your files compared with what is staged (or committed).",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which command sends your local commits to the remote repository, for example on GitHub?",
    "code": null,
    "options": [
     "`git pull`",
     "`git push`",
     "`git fetch`",
     "`git commit`"
    ],
    "answer": 1,
    "hint": "One command brings changes down, the other sends them up.",
    "explain": "`git push` uploads local commits to the remote branch. `git pull` and `git fetch` download changes from the remote.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "You run `git add notes.md`, then edit notes.md again, then run `git commit -m \"notes\"`. What does the commit contain?",
    "code": null,
    "options": [
     "The latest version, with your second edit",
     "The version as it was when you ran `git add`",
     "Both versions",
     "Nothing; the commit fails"
    ],
    "answer": 1,
    "hint": "`git add` takes a snapshot of the file at that moment.",
    "explain": "The commit records what is staged. The second edit was made after staging, so it stays as an unstaged change. Run `git add` again to include it.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "Which command shows the changes you have already staged (compared with the last commit)?",
    "code": null,
    "options": [
     "`git diff`",
     "`git diff --staged`",
     "`git log -p`",
     "`git status -s`"
    ],
    "answer": 1,
    "hint": "It is plain `git diff` with one extra option.",
    "explain": "`git diff --staged` (or `--cached`) compares the staging area with the last commit, so it shows exactly what the next commit will contain.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What is the difference between `git branch feature` and `git switch -c feature`?",
    "code": null,
    "options": [
     "They are identical",
     "`git branch feature` only creates the branch; `git switch -c feature` creates it and switches to it",
     "`git branch` deletes the branch",
     "`git switch -c` creates a copy of the repository"
    ],
    "answer": 1,
    "hint": "After `git branch feature`, check `git status`: which branch are you on?",
    "explain": "`git branch feature` creates the branch but leaves you where you were. `git switch -c feature` (or the older `git checkout -b feature`) creates it and moves you onto it.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does `git pull` do?",
    "code": null,
    "options": [
     "It only downloads new commits, without changing your files",
     "It downloads new commits from the remote and merges them into your current branch",
     "It uploads your commits",
     "It deletes your local changes and copies the remote"
    ],
    "answer": 1,
    "hint": "`git pull` is a combination of two other commands.",
    "explain": "`git pull` is `git fetch` (download) followed by `git merge` (integrate into the current branch).",
    "type": "mcq"
   },
   {
    "type": "match",
    "level": "medium",
    "q": "Match each command to what it does.",
    "pairs": [
     [
      "`git restore notes.md`",
      "Throw away unstaged edits to notes.md"
     ],
     [
      "`git restore --staged notes.md`",
      "Unstage notes.md but keep the edits"
     ],
     [
      "`git diff --staged`",
      "Show what the next commit will contain"
     ],
     [
      "`git log --oneline`",
      "Show history, one line per commit"
     ],
     [
      "`git stash`",
      "Put uncommitted changes aside for later"
     ]
    ],
    "hint": "`--staged` always means 'look at the staging area'.",
    "explain": "`restore` puts a file back (from the staging area, or with `--staged` it un-stages). `diff --staged` compares the staging area with the last commit. `log --oneline` is compact history, and `stash` shelves your changes.",
    "code": null
   },
   {
    "level": "medium",
    "q": "You accidentally ran `git add secrets.txt`. How do you unstage it while keeping your edits in the file?",
    "code": null,
    "options": [
     "`git restore --staged secrets.txt`",
     "`git rm secrets.txt`",
     "`git restore secrets.txt`",
     "`git reset --hard`"
    ],
    "answer": 0,
    "hint": "You want to change only the staging area, not the file.",
    "explain": "`git restore --staged` removes the file from the staging area and leaves the working file untouched. `git rm` would delete the file, and `reset --hard` throws away all uncommitted work.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does `HEAD` usually refer to in Git?",
    "code": null,
    "options": [
     "The first commit of the repository",
     "The latest commit on the branch you currently have checked out",
     "The remote repository",
     "The main branch, always"
    ],
    "answer": 1,
    "hint": "It moves when you commit or switch branches.",
    "explain": "HEAD points to your current branch, and so to its latest commit. `HEAD~1` means the commit before that.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "In the output of `git log --oneline`, what is the short code like `3f9a2c1` at the start of each line?",
    "code": null,
    "options": [
     "The commit's line count",
     "An abbreviated hash that uniquely identifies the commit",
     "The author's ID",
     "The date in hexadecimal"
    ],
    "answer": 1,
    "hint": "You can pass it to commands such as `git show 3f9a2c1`.",
    "explain": "Each commit has a SHA hash computed from its contents and history. The first few characters are usually enough to identify it.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "`data.csv` is already committed. You then add `data.csv` to `.gitignore`. What happens?",
    "code": null,
    "options": [
     "Git deletes data.csv",
     "Git stops tracking data.csv immediately",
     "Git keeps tracking data.csv; .gitignore only affects untracked files",
     "The next commit fails"
    ],
    "answer": 2,
    "hint": ".gitignore decides what to leave out when files are added. Is data.csv being added?",
    "explain": "Files that are already tracked are not affected by .gitignore. To stop tracking it but keep it on disk, run `git rm --cached data.csv` and commit.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "`git push` is rejected with a message saying the remote contains work that you do not have locally. What should you usually do?",
    "code": null,
    "options": [
     "Delete the repository and clone it again",
     "Run `git pull`, resolve any conflicts, then push again",
     "Run `git push` repeatedly until it works",
     "Make a new commit, then push"
    ],
    "answer": 1,
    "hint": "Someone else pushed first. You need their commits before Git will accept yours.",
    "explain": "Pull to bring in and merge the remote commits, fix conflicts if there are any, then push. Forcing the push would overwrite the other person's work.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "A merge stops with a conflict, and the file contains the block below. Which part is from the branch you were on when you ran `git merge`?",
    "code": "<<<<<<< HEAD\nthreshold = 0.5\n=======\nthreshold = 0.75\n>>>>>>> feature",
    "options": [
     "The lines between `<<<<<<< HEAD` and `=======`",
     "The lines between `=======` and `>>>>>>> feature`",
     "Both parts are from the feature branch",
     "Neither; Git wrote both parts"
    ],
    "answer": 0,
    "hint": "HEAD is the branch you are currently on.",
    "explain": "The part under `<<<<<<< HEAD` is your current branch's version; the part after `=======` comes from the branch being merged in. Edit the file to the final version, delete the markers, then `git add` and `git commit`.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "You create branch `feature` from `main`, make two commits on it, and make no new commits on `main`. What happens when you run `git merge feature` on main?",
    "code": null,
    "options": [
     "A merge conflict, always",
     "A fast-forward: main simply moves forward to feature's latest commit, without a merge commit",
     "Git creates a merge commit with two parents",
     "The feature commits are deleted"
    ],
    "answer": 1,
    "hint": "main has not moved since feature branched off it, so there is nothing to combine.",
    "explain": "Since main's tip is an ancestor of feature, Git just moves the main pointer forward. A merge commit is only needed when both branches have new commits.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does `git commit --amend` do, and when should you avoid it?",
    "code": null,
    "options": [
     "It adds a new commit after the last one; avoid it on main",
     "It replaces the last commit with a new one (for example to fix the message or add a forgotten file); avoid it on commits you have already pushed",
     "It undoes the last commit and deletes its changes; avoid it always",
     "It merges two branches; avoid it during conflicts"
    ],
    "answer": 1,
    "hint": "'Amend' rewrites the most recent commit. What if others already have the old one?",
    "explain": "Amending creates a new commit that replaces the previous one. If that commit was already pushed, others' history will no longer match yours, so amend only unpushed commits.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "A bad commit is already pushed to a shared branch. Which command undoes its changes safely, without rewriting history?",
    "code": null,
    "options": [
     "`git reset --hard HEAD~1`",
     "`git revert <commit-hash>`",
     "`git commit --amend`",
     "`git rm <commit-hash>`"
    ],
    "answer": 1,
    "hint": "One of these adds history instead of removing it.",
    "explain": "`git revert` makes a new commit that applies the opposite changes, so everyone's history stays consistent. `reset --hard` and `--amend` rewrite history.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "You have uncommitted edits, and you run `git reset --hard HEAD~1`. What happens?",
    "code": null,
    "options": [
     "Only the last commit's message is removed",
     "The branch moves back one commit, and both that commit's changes and your uncommitted edits are discarded from your files",
     "The uncommitted edits are kept and only the commit is removed",
     "Nothing, until you push"
    ],
    "answer": 1,
    "hint": "`--hard` makes the working directory match the target commit exactly.",
    "explain": "`--hard` moves the branch back and overwrites the staging area and working files to match HEAD~1. Your uncommitted edits are lost; `--soft` or `--mixed` would keep them.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What is a 'detached HEAD', which you get after `git checkout 3f9a2c1`?",
    "code": null,
    "options": [
     "The repository is corrupted",
     "HEAD points directly at a commit rather than at a branch; new commits are not on any branch unless you create one",
     "The remote is disconnected",
     "The branch has been deleted"
    ],
    "answer": 1,
    "hint": "Normally HEAD points to a branch name, which then points to a commit.",
    "explain": "In detached HEAD, you can look around and even commit, but those commits belong to no branch. Create one with `git switch -c new-branch` to keep them.",
    "type": "mcq"
   },
   {
    "type": "fill",
    "level": "hard",
    "q": "Starting in an empty repository, these commands are run. How many lines does the final command print?",
    "accept": [
     "2",
     "two"
    ],
    "hint": "Commits made on dev do not appear in main's log unless dev is merged.",
    "explain": "main has the first commit ('a') and the last one ('d'). The two commits on dev ('b' and 'c') are not part of main's history, so `git log --oneline` on main prints 2 lines.",
    "code": "git switch -c main\necho 1 > f.txt; git add f.txt; git commit -m a\ngit switch -c dev\necho 2 >> f.txt; git commit -am b\necho 3 >> f.txt; git commit -am c\ngit switch main\necho 4 > g.txt; git add g.txt; git commit -m d\ngit log --oneline | wc -l",
    "placeholder": "a number"
   },
   {
    "level": "hard",
    "q": "You committed `passwords.txt` by mistake (not pushed yet). Which command removes it from Git's tracking but keeps the file on your disk?",
    "code": null,
    "options": [
     "`git rm passwords.txt`",
     "`git rm --cached passwords.txt`",
     "`git restore passwords.txt`",
     "`rm passwords.txt`"
    ],
    "answer": 1,
    "hint": "One option touches only the index, which is also called the cache.",
    "explain": "`git rm --cached` removes the file from the index (so the next commit no longer has it) but leaves it on disk. Then add it to .gitignore. Note that the earlier commit still contains it unless you amend or rewrite it.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "You are halfway through some changes and need to switch branches quickly without committing. Which command puts your uncommitted changes aside so you can get them back later?",
    "code": null,
    "options": [
     "`git stash`",
     "`git reset`",
     "`git clean`",
     "`git revert`"
    ],
    "answer": 0,
    "hint": "Afterwards, `... pop` brings the changes back.",
    "explain": "`git stash` saves your uncommitted changes and gives you a clean working directory. `git stash pop` reapplies them later.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "After `git fetch`, `git status` says 'Your branch is behind origin/main by 3 commits'. What has happened to your working files?",
    "code": null,
    "options": [
     "They now contain the 3 new commits",
     "Nothing yet; fetch only downloaded the commits, and you must merge (or pull) to update your branch",
     "They were deleted",
     "They were pushed to origin"
    ],
    "answer": 1,
    "hint": "fetch and pull are not the same thing.",
    "explain": "`git fetch` updates your knowledge of the remote (origin/main) but never changes your branch or files. `git merge origin/main` or `git pull` brings the 3 commits into your branch.",
    "type": "mcq"
   }
  ]
 },
 "pybasic": {
  "title": "Basic Python",
  "desc": "Types, strings, lists, dicts, sets, functions, recursion and complexity.",
  "questions": [
   {
    "type": "fill",
    "level": "easy",
    "q": "Type exactly what this prints.",
    "accept": [
     "3 1"
    ],
    "hint": "`//` is floor division and `%` gives the remainder.",
    "explain": "7 // 2 is 3 (floor division drops the fractional part) and 7 % 2 is the remainder, 1. print separates them with a space: `3 1`.",
    "code": "print(7 // 2, 7 % 2)",
    "placeholder": "output"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "print(type(3 / 1))",
    "options": [
     "<class 'int'>",
     "<class 'float'>",
     "<class 'str'>",
     "3"
    ],
    "answer": 1,
    "hint": "What kind of number does `/` always produce in Python 3?",
    "explain": "In Python 3, `/` is true division and always returns a float, even when the result is a whole number (3.0).",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "s = \"data\"\nprint(s[-1])",
    "options": [
     "d",
     "a",
     "t",
     "IndexError"
    ],
    "answer": 1,
    "hint": "Negative indices count from the end of the sequence.",
    "explain": "Index -1 is the last character, so s[-1] is 'a'.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "print(len([1, [2, 3], 4]))",
    "options": [
     "4",
     "3",
     "2",
     "TypeError"
    ],
    "answer": 1,
    "hint": "A list nested inside a list counts as one element.",
    "explain": "The outer list has three elements: 1, the list [2, 3], and 4. len() does not look inside nested lists.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "print(\"ab\" * 3)",
    "options": [
     "ababab",
     "ab3",
     "ab ab ab",
     "TypeError"
    ],
    "answer": 0,
    "hint": "`*` between a string and an integer means repetition.",
    "explain": "Multiplying a string by an integer n repeats it n times: 'ab' * 3 is 'ababab'.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "x = [3, 1, 2]\nx.sort()\nprint(x)",
    "options": [
     "None",
     "[3, 1, 2]",
     "[1, 2, 3]",
     "[3, 2, 1]"
    ],
    "answer": 2,
    "hint": "`sort()` changes the list in place.",
    "explain": "list.sort() sorts the list itself in ascending order (and returns None, but we print x, not the return value).",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "print(bool(\"\"), bool(\" \"))",
    "options": [
     "False False",
     "False True",
     "True True",
     "True False"
    ],
    "answer": 1,
    "hint": "Only the empty string is 'falsy'. Is a space empty?",
    "explain": "An empty string is False. A string containing a single space is not empty, so it is True.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "d = {\"a\": 1}\nd[\"b\"] = 2\nprint(len(d))",
    "options": [
     "1",
     "2",
     "3",
     "KeyError"
    ],
    "answer": 1,
    "hint": "Assigning to a new key adds it to the dictionary.",
    "explain": "d['b'] = 2 adds a new key-value pair, so the dictionary now has two keys.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "for i in range(2, 10, 3):\n    print(i, end=\" \")",
    "options": [
     "2 5 8",
     "2 5 8 11",
     "2 3 4 5 6 7 8 9",
     "3 6 9"
    ],
    "answer": 0,
    "hint": "`range(start, stop, step)` never includes `stop`.",
    "explain": "Start at 2 and step by 3: 2, 5, 8. The next value, 11, is beyond the stop value 10.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which of these Python types is immutable (cannot be changed after it is created)?",
    "code": null,
    "options": [
     "list",
     "dict",
     "set",
     "tuple"
    ],
    "answer": 3,
    "hint": "Think about which type has no `append`, `add` or item assignment.",
    "explain": "Tuples are immutable: you cannot add, remove or reassign elements. Lists, dicts and sets can all be modified in place.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "a = [1, 2, 3]\nb = a[:]\nb.append(4)\nprint(len(a))",
    "options": [
     "3",
     "4",
     "[1, 2, 3, 4]",
     "None"
    ],
    "answer": 0,
    "hint": "What does the slice `a[:]` give you: the same list or a new one?",
    "explain": "a[:] makes a (shallow) copy. Appending to the copy b does not change a, so len(a) is still 3.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "print(\"Python\"[1:4])",
    "options": [
     "Pyt",
     "yth",
     "ytho",
     "ython"
    ],
    "answer": 1,
    "hint": "Slices include the start index but stop before the end index.",
    "explain": "Indices 1, 2, 3 of 'Python' are 'y', 't', 'h'. Index 4 is excluded.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "def f(x, y=2):\n    return x * y\n\nprint(f(3), f(3, 3))",
    "options": [
     "6 9",
     "6 6",
     "5 6",
     "TypeError"
    ],
    "answer": 0,
    "hint": "A default value is used only when the argument is not passed.",
    "explain": "f(3) uses the default y=2, giving 6. f(3, 3) overrides it, giving 9.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "s = {1, 2, 3}\ns.add(2)\ns.add(4)\nprint(len(s))",
    "options": [
     "5",
     "4",
     "3",
     "Error: duplicate element"
    ],
    "answer": 1,
    "hint": "Sets keep only unique elements, and adding a duplicate is not an error.",
    "explain": "Adding 2 again does nothing because it is already there. Adding 4 gives {1, 2, 3, 4}, so the length is 4.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "print([x * x for x in range(5) if x % 2 == 0])",
    "options": [
     "[0, 1, 4, 9, 16]",
     "[0, 4, 16]",
     "[1, 9]",
     "[4, 16]"
    ],
    "answer": 1,
    "hint": "The `if` filters which x values are kept; the expression before `for` transforms them.",
    "explain": "Even x in range(5) are 0, 2, 4. Squaring them gives [0, 4, 16].",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "x = 10\n\ndef g():\n    x = 5\n    return x\n\ng()\nprint(x)",
    "options": [
     "5",
     "10",
     "15",
     "UnboundLocalError"
    ],
    "answer": 1,
    "hint": "Does assigning to x inside a function change the global x?",
    "explain": "The assignment inside g() creates a new local variable x. The global x is untouched, so it is still 10.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "print(\"\".join(sorted(\"cab\")))",
    "options": [
     "cab",
     "abc",
     "['a', 'b', 'c']",
     "cba"
    ],
    "answer": 1,
    "hint": "`sorted` on a string gives a list of characters; `join` glues a list back into a string.",
    "explain": "sorted('cab') is ['a', 'b', 'c'] and ''.join(...) turns it into 'abc'.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "d = {\"x\": 1, \"y\": 2}\nprint(d.get(\"z\", 0) + d[\"y\"])",
    "options": [
     "2",
     "3",
     "KeyError",
     "None"
    ],
    "answer": 0,
    "hint": "`get` takes a second argument for when the key is missing.",
    "explain": "d.get('z', 0) returns the default 0 because 'z' is not a key. Adding d['y'] = 2 gives 2.",
    "type": "mcq"
   },
   {
    "type": "match",
    "level": "medium",
    "q": "Match each expression to its value.",
    "pairs": [
     [
      "`len(\"data\")`",
      "`4`"
     ],
     [
      "`\"Py\" * 2`",
      "`'PyPy'`"
     ],
     [
      "`[5, 6, 7][-1]`",
      "`7`"
     ],
     [
      "`10 % 3`",
      "`1`"
     ],
     [
      "`int(\"12\") + 3`",
      "`15`"
     ],
     [
      "`bool([])`",
      "`False`"
     ]
    ],
    "hint": "Work each one out on its own: negative indices count from the end, and an empty list is 'falsy'.",
    "explain": "`len` counts characters (4), `*` repeats a string, index -1 is the last element, `%` is the remainder, `int()` converts the string before adding, and an empty list is False.",
    "code": null
   },
   {
    "level": "medium",
    "q": "Binary search is run on a sorted list of 1024 numbers. Roughly how many elements does it compare in the worst case?",
    "code": null,
    "options": [
     "About 10",
     "About 32",
     "About 512",
     "About 1024"
    ],
    "answer": 0,
    "hint": "Each comparison halves the part of the list still being searched.",
    "explain": "Halving 1024 repeatedly reaches 1 after about log2(1024) = 10 steps (11 comparisons at most). Linear search could need all 1024.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "def add(item, lst=[]):\n    lst.append(item)\n    return lst\n\nadd(1)\nprint(add(2))",
    "options": [
     "[2]",
     "[1, 2]",
     "[1]",
     "[]"
    ],
    "answer": 1,
    "hint": "The default list is created once, when the function is defined, not on each call.",
    "explain": "Default argument values are evaluated only once. Both calls share the same list, so the second call sees the 1 left by the first. Use `lst=None` and create a new list inside to avoid this.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "print(round(2.5), round(3.5))",
    "options": [
     "3 4",
     "2 4",
     "3 3",
     "2 3"
    ],
    "answer": 1,
    "hint": "Python rounds exact halves to the nearest even number.",
    "explain": "Python 3 uses 'round half to even' (banker's rounding): 2.5 rounds to 2 and 3.5 rounds to 4. This avoids a bias towards rounding up.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "def f(n):\n    if n == 0:\n        return 0\n    return n % 10 + f(n // 10)\n\nprint(f(4072))",
    "options": [
     "4072",
     "13",
     "7",
     "4"
    ],
    "answer": 1,
    "hint": "`n % 10` is the last digit and `n // 10` removes it.",
    "explain": "The function adds digits recursively: 2 + 7 + 0 + 4 = 13. The base case n == 0 stops the recursion.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "x = [[0] * 2] * 2\nx[0][0] = 9\nprint(x)",
    "options": [
     "[[9, 0], [0, 0]]",
     "[[9, 0], [9, 0]]",
     "[[9, 9], [0, 0]]",
     "[[9, 9], [9, 9]]"
    ],
    "answer": 1,
    "hint": "`[row] * 2` copies the reference to the row, not the row itself.",
    "explain": "Both rows are the same list object. Changing x[0][0] changes the one shared row, which shows up twice. Use `[[0] * 2 for _ in range(2)]` to get independent rows.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "a = (1, [2, 3])\na[1].append(4)\nprint(a)",
    "options": [
     "(1, [2, 3, 4])",
     "(1, [2, 3])",
     "TypeError: tuple is immutable",
     "(1, [2, 3], 4)"
    ],
    "answer": 0,
    "hint": "The tuple cannot change which objects it holds. Can those objects change?",
    "explain": "The tuple still holds the same list object; it is the list that changes. Immutability of a tuple is 'shallow'.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What is the time complexity of this code as a function of n?",
    "code": "for i in range(n):\n    j = 1\n    while j < n:\n        j *= 2",
    "options": [
     "O(n)",
     "O(n²)",
     "O(n log n)",
     "O(log n)"
    ],
    "answer": 2,
    "hint": "How many times can j double before it reaches n?",
    "explain": "The inner loop doubles j each time, so it runs about log2(n) times. It runs once for each of the n outer iterations, giving O(n log n).",
    "type": "mcq"
   },
   {
    "type": "order",
    "level": "hard",
    "q": "Put these running times in order of growth, from slowest-growing (best) at the top to fastest-growing (worst) at the bottom.",
    "items": [
     "O(1)",
     "O(log n)",
     "O(n)",
     "O(n log n)",
     "O(n²)",
     "O(2ⁿ)"
    ],
    "hint": "Try n = 1024: what is each one roughly equal to?",
    "explain": "For n = 1024: 1, 10, 1024, about 10,000, about a million, and a number with 309 digits. Exponential time grows faster than any polynomial.",
    "code": null
   },
   {
    "level": "hard",
    "q": "What happens when this runs?",
    "code": "s = \"hello\"\ns[0] = \"H\"\nprint(s)",
    "options": [
     "It prints Hello",
     "It prints hello",
     "TypeError",
     "It prints Hhello"
    ],
    "answer": 2,
    "hint": "Can you change a single character of a string in place?",
    "explain": "Strings are immutable, so item assignment raises `TypeError: 'str' object does not support item assignment`. Build a new string instead: `'H' + s[1:]`.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "How many times is f called in total (including the first call)?",
    "code": "calls = 0\n\ndef f(n):\n    global calls\n    calls += 1\n    if n <= 1:\n        return n\n    return f(n - 1) + f(n - 2)\n\nf(5)\nprint(calls)",
    "options": [
     "5",
     "8",
     "9",
     "15"
    ],
    "answer": 3,
    "hint": "Draw the recursion tree for f(5) and count every node.",
    "explain": "Calls satisfy C(n) = 1 + C(n-1) + C(n-2) with C(0) = C(1) = 1, giving 1, 1, 3, 5, 9, 15. This repeated work is why plain recursive Fibonacci is exponential and memoisation helps.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "d = {1: \"a\", 1.0: \"b\", True: \"c\"}\nprint(len(d), d[1])",
    "options": [
     "3 a",
     "1 c",
     "1 a",
     "3 c"
    ],
    "answer": 1,
    "hint": "Are 1, 1.0 and True different keys? Check what `1 == 1.0 == True` and their hashes are.",
    "explain": "1, 1.0 and True are equal and have the same hash, so they are the same dictionary key. The first key (1) is kept, and its value is overwritten each time, ending as 'c'.",
    "type": "mcq"
   }
  ]
 },
 "pyadv": {
  "title": "Advanced Python",
  "desc": "OOP, stacks and queues, trees, heaps, hashing, sorting, graphs and regex.",
  "questions": [
   {
    "level": "easy",
    "q": "When is a class's `__init__` method called?",
    "code": null,
    "options": [
     "Only when you call obj.__init__() yourself",
     "Automatically, when a new object of the class is created",
     "When the object is deleted",
     "When the class is imported"
    ],
    "answer": 1,
    "hint": "Think about what happens in `p = Point(1, 2)`.",
    "explain": "`__init__` runs automatically right after a new object is created, to set up its attributes. It is an initialiser, and it must return None.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Inside a method, what does `self` refer to?",
    "code": null,
    "options": [
     "The class itself",
     "The object (instance) the method was called on",
     "The module the class is in",
     "The parent class"
    ],
    "answer": 1,
    "hint": "`p.move(3)` is really `Point.move(p, 3)`.",
    "explain": "`self` is the particular instance the method is called on. Python passes it automatically as the first argument.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What does this print?",
    "code": "class A:\n    def hi(self):\n        return \"A\"\n\nclass B(A):\n    pass\n\nprint(B().hi())",
    "options": [
     "A",
     "B",
     "AttributeError",
     "None"
    ],
    "answer": 0,
    "hint": "B does not define `hi`. Where does Python look next?",
    "explain": "B inherits from A. Since B has no `hi` method, Python finds A's version and calls it.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Items 1, 2, 3 are pushed onto an empty stack in that order. Which item does the next pop return?",
    "code": null,
    "options": [
     "1",
     "2",
     "3",
     "It depends on the size of the stack"
    ],
    "answer": 2,
    "hint": "A stack is LIFO: last in, first out.",
    "explain": "The last item pushed (3) is on top, so it is popped first.",
    "type": "mcq"
   },
   {
    "type": "match",
    "level": "easy",
    "q": "Match each data structure to the description that fits it best.",
    "pairs": [
     [
      "Stack",
      "Last in, first out: the undo button"
     ],
     [
      "Queue",
      "First in, first out: the order BFS visits vertices"
     ],
     [
      "Min-heap",
      "Smallest item always at the root: a priority queue"
     ],
     [
      "Hash table",
      "Average O(1) lookup by key: Python's dict"
     ],
     [
      "Binary search tree",
      "Inorder traversal gives sorted keys"
     ]
    ],
    "hint": "Think of where each one keeps the item you will take out next.",
    "explain": "A stack takes out the newest item, a queue the oldest, and a min-heap the smallest. A hash table finds keys by hashing, and a BST keeps smaller keys on the left and larger ones on the right.",
    "code": null
   },
   {
    "level": "easy",
    "q": "Which traversal of a binary search tree visits the keys in sorted (ascending) order?",
    "code": null,
    "options": [
     "Preorder",
     "Inorder",
     "Postorder",
     "Level order"
    ],
    "answer": 1,
    "hint": "Left subtree keys are smaller and right subtree keys are larger.",
    "explain": "Inorder visits left subtree, node, right subtree. In a BST that is exactly smallest to largest.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "In a min-heap, where is the smallest element?",
    "code": null,
    "options": [
     "At the root",
     "At the last leaf",
     "Somewhere in the left subtree",
     "It can be anywhere"
    ],
    "answer": 0,
    "hint": "Every parent is smaller than or equal to its children.",
    "explain": "The heap property makes every parent at most its children, so the minimum must be at the root. Reading it is O(1).",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Python's `dict` is built on a hash table. What is the average time to look up a key?",
    "code": null,
    "options": [
     "O(1)",
     "O(log n)",
     "O(n)",
     "O(n log n)"
    ],
    "answer": 0,
    "hint": "The hash of a key tells Python where to look directly.",
    "explain": "Hashing jumps straight to the right bucket, so lookups are O(1) on average. Many collisions can make the worst case O(n).",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "What is the time complexity of merge sort on a list of n elements?",
    "code": null,
    "options": [
     "O(n)",
     "O(n log n)",
     "O(n²)",
     "O(log n)"
    ],
    "answer": 1,
    "hint": "Count the levels of splitting, and the work per level.",
    "explain": "There are about log n levels of splitting, and merging at each level touches all n elements, giving O(n log n) in every case.",
    "type": "mcq"
   },
   {
    "level": "easy",
    "q": "Which data structure does breadth-first search (BFS) use to decide which vertex to visit next?",
    "code": null,
    "options": [
     "Stack",
     "Queue",
     "Heap",
     "Hash table"
    ],
    "answer": 1,
    "hint": "BFS visits vertices in order of their distance from the start.",
    "explain": "BFS uses a queue so that vertices discovered first are explored first, level by level. DFS uses a stack (or recursion).",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __str__(self):\n        return f\"Point({self.x}, {self.y})\"\n\nprint(Point(1, 2))",
    "options": [
     "<__main__.Point object at 0x...>",
     "Point(1, 2)",
     "(1, 2)",
     "None"
    ],
    "answer": 1,
    "hint": "Which dunder method does `print` use?",
    "explain": "print() calls str() on the object, which calls `__str__`. Here it returns 'Point(1, 2)'.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "class Money:\n    def __init__(self, amt):\n        self.amt = amt\n    def __eq__(self, other):\n        return self.amt == other.amt\n\na, b = Money(100), Money(100)\nprint(a == b, a is b)",
    "options": [
     "True True",
     "True False",
     "False False",
     "False True"
    ],
    "answer": 1,
    "hint": "`==` uses `__eq__`. What does `is` check?",
    "explain": "`==` calls the custom `__eq__`, which compares the stored values, so it is True. `is` checks whether both names refer to the same object; they are two separate objects, so it is False.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "class Bag:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        self.items.append(x)\n    def __len__(self):\n        return len(self.items)\n\nb = Bag()\nfor x in 'abc':\n    b.add(x)\nprint(len(b))",
    "options": [
     "0",
     "3",
     "TypeError",
     "None"
    ],
    "answer": 1,
    "hint": "`len(obj)` calls `obj.__len__()`.",
    "explain": "The class defines `__len__`, so len(b) returns the length of the items list, which is 3.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "The keys 50, 30, 70, 20, 40 are inserted, in this order, into an empty BST. What is its preorder traversal?",
    "code": null,
    "options": [
     "50 30 20 40 70",
     "20 30 40 50 70",
     "20 40 30 70 50",
     "50 30 70 20 40"
    ],
    "answer": 0,
    "hint": "Draw the tree first. Preorder is node, then left subtree, then right subtree.",
    "explain": "50 is the root, 30 and 70 are its children, and 20 and 40 are children of 30. Preorder gives 50, 30, 20, 40, 70. (20 30 40 50 70 is the inorder traversal.)",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "A singly linked list keeps only a `head` pointer. Which operation takes O(1) time?",
    "code": null,
    "options": [
     "Inserting at the end",
     "Inserting at the front",
     "Finding the middle node",
     "Deleting the last node"
    ],
    "answer": 1,
    "hint": "Which operations need you to walk along the list?",
    "explain": "Inserting at the front just makes the new node point to the old head. The other operations need a traversal, which is O(n).",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "A min-heap is stored in a Python list with the root at index 0. Where are the children of the node at index i?",
    "code": null,
    "options": [
     "i + 1 and i + 2",
     "2i and 2i + 1",
     "2i + 1 and 2i + 2",
     "i // 2 and i // 2 + 1"
    ],
    "answer": 2,
    "hint": "Check with the root: its children are at indices 1 and 2.",
    "explain": "With 0-based indexing, the children are at 2i + 1 and 2i + 2, and the parent is at (i - 1) // 2.",
    "type": "mcq"
   },
   {
    "type": "fill",
    "level": "medium",
    "q": "A hash table of size 7 uses h(k) = k % 7 and linear probing. Keys 10, 17 and 24 are inserted in that order into an empty table. Which slot number does 24 end up in?",
    "accept": [
     "5"
    ],
    "hint": "All three keys hash to the same slot. Linear probing tries the next slot each time.",
    "explain": "10 % 7 = 3, so 10 goes to slot 3. 17 also hashes to 3 and moves to 4. 24 also hashes to 3; slots 3 and 4 are full, so it goes to 5.",
    "code": null,
    "placeholder": "slot number"
   },
   {
    "level": "medium",
    "q": "Which of these sorting algorithms is NOT stable in its usual form?",
    "code": null,
    "options": [
     "Insertion sort",
     "Merge sort",
     "Bubble sort",
     "Selection sort"
    ],
    "answer": 3,
    "hint": "A stable sort keeps equal elements in their original order. Which algorithm swaps elements across long distances?",
    "explain": "Selection sort swaps the minimum into place, which can jump an element past another equal one. Insertion, merge and bubble sort keep equal elements in order.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What is the running time of insertion sort on a list that is already sorted?",
    "code": null,
    "options": [
     "O(1)",
     "O(n)",
     "O(n log n)",
     "O(n²)"
    ],
    "answer": 1,
    "hint": "How many comparisons does each new element need if it is already in place?",
    "explain": "Each element is compared once with its left neighbour and stays put, so the total is about n comparisons. Insertion sort is adaptive.",
    "type": "mcq"
   },
   {
    "level": "medium",
    "q": "What does this print?",
    "code": "import re\nprint(re.findall(r\"\\d+\", \"a12b3c456\"))",
    "options": [
     "['12', '3', '456']",
     "['1', '2', '3', '4', '5', '6']",
     "['12']",
     "['a', 'b', 'c']"
    ],
    "answer": 0,
    "hint": "`\\d` is a digit, and `+` means one or more.",
    "explain": "`\\d+` matches each maximal run of digits, giving the strings '12', '3' and '456'.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return self.name + \" makes a sound\"\n\nclass Cat(Animal):\n    def speak(self):\n        return super().speak() + \" (meow)\"\n\nprint(Cat(\"Tom\").speak())",
    "options": [
     "Tom makes a sound",
     "(meow)",
     "Tom makes a sound (meow)",
     "AttributeError"
    ],
    "answer": 2,
    "hint": "`super().speak()` calls the parent class's version of the method.",
    "explain": "Cat overrides speak but first calls Animal.speak via super(), then adds ' (meow)' to it.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "class Counter:\n    count = 0\n    def __init__(self):\n        Counter.count += 1\n\na = Counter()\nb = Counter()\nprint(Counter.count, a.count)",
    "options": [
     "2 2",
     "2 0",
     "1 1",
     "0 2"
    ],
    "answer": 0,
    "hint": "`count` belongs to the class, and it is shared by all instances.",
    "explain": "Each __init__ increments the class attribute Counter.count, so it becomes 2. a.count has no instance attribute of its own, so it reads the class attribute, also 2.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "class Task:\n    def __init__(self, p, name):\n        self.p, self.name = p, name\n    def __lt__(self, other):\n        return self.p < other.p\n\nts = [Task(3, \"c\"), Task(1, \"a\"), Task(2, \"b\")]\nprint([t.name for t in sorted(ts)])",
    "options": [
     "['c', 'a', 'b']",
     "['a', 'b', 'c']",
     "['c', 'b', 'a']",
     "TypeError"
    ],
    "answer": 1,
    "hint": "`sorted` only needs the `<` operator, which is `__lt__`.",
    "explain": "sorted() compares objects with `<`, which calls `__lt__`. Tasks are ordered by priority p, giving a, b, c. Without `__lt__` this would raise a TypeError.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "How many comparisons does insertion sort make on the list [5, 4, 3, 2, 1]?",
    "code": null,
    "options": [
     "4",
     "5",
     "10",
     "25"
    ],
    "answer": 2,
    "hint": "In reverse order, each new element must be compared with every element before it.",
    "explain": "Element i is compared with all i elements before it: 1 + 2 + 3 + 4 = 10 = n(n-1)/2. This is the worst case for insertion sort.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "The values 5, 3, 8, 1 are inserted one by one into an empty min-heap stored as a list. What is the list afterwards?",
    "code": "import heapq\nh = []\nfor x in [5, 3, 8, 1]:\n    heapq.heappush(h, x)\nprint(h)",
    "options": [
     "[1, 3, 5, 8]",
     "[1, 3, 8, 5]",
     "[1, 5, 3, 8]",
     "[3, 1, 8, 5]"
    ],
    "answer": 1,
    "hint": "Add each new value at the end, then sift it up while it is smaller than its parent.",
    "explain": "After 5, 3, 8 the list is [3, 5, 8]. 1 is appended at index 3, then swapped with its parent 5 (index 1) and then with 3 (index 0), giving [1, 3, 8, 5]. A heap is not a sorted list.",
    "type": "mcq"
   },
   {
    "type": "order",
    "level": "hard",
    "q": "A graph has these adjacency lists. Recursive DFS starts at A and visits neighbours in the listed order. Put the vertices in the order they are visited.",
    "items": [
     "A",
     "B",
     "D",
     "F",
     "C",
     "E"
    ],
    "hint": "DFS goes as deep as possible before backtracking. Follow A → B first and keep going.",
    "explain": "A goes to B, B to D, D to F (dead end). Back at A, go to C. C's neighbour D is already visited, so go to E. E's neighbour F is visited. Order: A B D F C E.",
    "code": "A: [B, C]\nB: [D]\nC: [D, E]\nD: [F]\nE: [F]\nF: []"
   },
   {
    "level": "hard",
    "q": "Undirected edges with weights: A–B 4, A–C 1, C–B 2, B–D 1, C–D 5. Using Dijkstra's algorithm from A, what is the shortest distance to D?",
    "code": null,
    "options": [
     "4",
     "5",
     "6",
     "7"
    ],
    "answer": 0,
    "hint": "The direct-looking route is not always shortest. Try going through C first.",
    "explain": "Settle C at 1. Through C, B gets 1 + 2 = 3 (better than 4), and D gets 6. Settle B at 3; through B, D gets 3 + 1 = 4. So the path is A, C, B, D with length 4.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "A directed graph has edges A→B, A→C, B→D, C→D, D→E. Which of these is NOT a valid topological order?",
    "code": null,
    "options": [
     "A B C D E",
     "A C B D E",
     "A B D C E",
     "All three orders above are valid"
    ],
    "answer": 2,
    "hint": "In a topological order, every edge must go from an earlier vertex to a later one.",
    "explain": "In 'A B D C E', D comes before C, but there is an edge C→D. The orders A B C D E and A C B D E both respect every edge.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "What does this print?",
    "code": "import re\ns = \"<a><b>\"\nprint(re.findall(r\"<.*>\", s), re.findall(r\"<.*?>\", s))",
    "options": [
     "['<a><b>']",
     "['<a>', '<b>']",
     "['<a>', '<b>'] ['<a><b>']",
     "['<a><b>'] ['<a>', '<b>']"
    ],
    "answer": 3,
    "hint": "`*` is greedy (matches as much as possible); `*?` is lazy (matches as little as possible).",
    "explain": "The greedy `.*` runs to the last '>' and matches the whole string. The lazy `.*?` stops at the first '>', giving two separate matches.",
    "type": "mcq"
   },
   {
    "level": "hard",
    "q": "You need a queue that handles millions of enqueue/dequeue operations. Why is `collections.deque` with `popleft()` better than a list with `pop(0)`?",
    "code": null,
    "options": [
     "deque uses less memory per element",
     "list.pop(0) is O(n) because every remaining element shifts left; deque.popleft() is O(1)",
     "list.pop(0) is not allowed on large lists",
     "There is no difference; both are O(1)"
    ],
    "answer": 1,
    "hint": "What happens to the other elements of a Python list when you remove the first one?",
    "explain": "A Python list is a dynamic array, so removing index 0 shifts all n-1 remaining elements. A deque is built from linked blocks and removes from either end in O(1).",
    "type": "mcq"
   }
  ]
 }
};
