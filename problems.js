// Generated: DA1300 holiday problem set
window.PROBLEMS = [
 {
  "area": "bash",
  "level": "easy",
  "title": "Set up a project folder",
  "body": "<p>Using only the command line, create this structure inside your home directory, then print it with <code>ls -R pds-project</code>:</p>\n<pre>pds-project/\n├── README.md\n├── data/\n├── docs/\n└── src/\n    ├── main.py\n    └── utils.py</pre>\n<p>Put the line <code># PDS holiday project</code> into <code>README.md</code> without opening an editor. Finally, print how many files (not folders) the project has.</p>",
  "hint": "<code>mkdir -p</code> creates parent folders as needed, and <code>touch</code> creates empty files. <code>echo \"...\" &gt; file</code> writes a line into a file. For the count, try <code>find pds-project -type f | wc -l</code>."
 },
 {
  "area": "bash",
  "level": "easy",
  "title": "Inspect a log file",
  "body": "<p>Create a file <code>server.log</code> with at least 15 lines, where each line starts with <code>INFO</code>, <code>WARNING</code> or <code>ERROR</code> followed by a message (type them in, or generate them with a loop). Then, with one command for each task:</p>\n<ol><li>Count how many lines contain <code>ERROR</code>.</li>\n<li>Save all the <code>ERROR</code> lines into <code>errors.txt</code>.</li>\n<li>Print the last 3 lines of the log.</li>\n<li>Print every line that is <em>not</em> an <code>INFO</code> line.</li></ol>",
  "hint": "Look at <code>grep -c</code>, <code>grep -v</code>, output redirection with <code>&gt;</code>, and <code>tail -n</code>."
 },
 {
  "area": "bash",
  "level": "medium",
  "title": "Most common words in a text",
  "body": "<p>Download any plain-text book (for example from Project Gutenberg) or use a long text file of your own. Using a single pipeline of basic commands, print the <strong>10 most frequent words</strong> with their counts, ignoring case.</p>\n<pre>$ ./topwords.sh book.txt\n   1532 the\n    921 and\n    ...</pre>\n<p>Put the pipeline into a script <code>topwords.sh</code> that takes the file name as its first argument.</p>",
  "hint": "Break the text into one word per line with <code>tr -cs 'A-Za-z' '\\n'</code>, lowercase it with <code>tr 'A-Z' 'a-z'</code>, then use <code>sort | uniq -c | sort -nr | head</code>. Inside the script, the file name is <code>$1</code>."
 },
 {
  "area": "bash",
  "level": "medium",
  "title": "A backup script",
  "body": "<p>Write <code>backup.sh</code> that takes a folder name as its argument and copies the folder to <code>backup_&lt;folder&gt;_&lt;YYYY-MM-DD&gt;</code>, for example <code>backup_src_2026-12-24</code>.</p>\n<ul><li>If no argument is given, print <code>Usage: ./backup.sh &lt;folder&gt;</code> and exit with status 1.</li>\n<li>If the folder does not exist, print an error and exit with status 2.</li>\n<li>Otherwise copy it and print <code>Backed up N files</code>.</li></ul>\n<p>Make the script executable and test all three cases, checking <code>echo $?</code> after each run.</p>",
  "hint": "<code>$#</code> is the number of arguments and <code>$1</code> the first one. <code>[ -d \"$1\" ]</code> tests for a directory, <code>$(date +%F)</code> gives today's date, and <code>cp -r</code> copies folders. Use <code>exit 1</code> to set the exit status."
 },
 {
  "area": "bash",
  "level": "hard",
  "title": "Rename files in bulk",
  "body": "<p>Create 20 files <code>note1.txt</code> … <code>note20.txt</code> with one loop. Then write a second loop that renames every <code>.txt</code> file in the folder to <code>.md</code> and prints how many files it renamed.</p>\n<pre>Renamed 20 files</pre>\n<p>Make sure your loop works even if a file name contains a space (create <code>my note.txt</code> to test this).</p>",
  "hint": "<code>for i in $(seq 1 20)</code> or <code>for i in {1..20}</code> creates the files. To swap the extension, <code>\"${f%.txt}.md\"</code> removes <code>.txt</code> from the end of <code>$f</code>. Always quote <code>\"$f\"</code> so names with spaces stay in one piece."
 },
 {
  "area": "git",
  "level": "easy",
  "title": "Your first repository",
  "body": "<p>Make a folder <code>git-practice</code>, turn it into a Git repository, and make three commits:</p>\n<ol><li>Add a <code>README.md</code> with a one-line description.</li>\n<li>Add <code>hello.py</code> that prints a greeting.</li>\n<li>Change the greeting in <code>hello.py</code>.</li></ol>\n<p>Before each commit, run <code>git status</code> and <code>git diff</code> and note what they show. At the end, <code>git log --oneline</code> should show three commits. Then use <code>git show</code> on the second commit.</p>",
  "hint": "The cycle is: edit, <code>git add</code>, <code>git commit -m \"message\"</code>. If Git asks who you are, set <code>git config --global user.name</code> and <code>user.email</code> once."
 },
 {
  "area": "git",
  "level": "medium",
  "title": "Branch, then merge",
  "body": "<p>In your practice repository, create a branch <code>stats</code>. On it, add <code>stats.py</code> with functions <code>mean(xs)</code> and <code>median(xs)</code>, committing after each function. Switch back to <code>main</code> and merge <code>stats</code>.</p>\n<p>Did Git make a merge commit or a fast-forward? Now repeat with a branch <code>plots</code>, but this time also make a commit on <code>main</code> before merging. Compare the two histories with <code>git log --oneline --graph --all</code>.</p>",
  "hint": "<code>git switch -c stats</code> creates and moves to the branch. A fast-forward happens when main has no new commits of its own since the branch was created."
 },
 {
  "area": "git",
  "level": "medium",
  "title": "Create and fix a merge conflict",
  "body": "<p>Deliberately cause a merge conflict: on two different branches, change <strong>the same line</strong> of the same file in two different ways and commit on both. Merge one branch into the other.</p>\n<p>Open the file, read the conflict markers, keep a sensible combined version, and finish the merge. Write down the exact commands you used.</p>",
  "hint": "The part between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> and <code>=======</code> is your current branch. After editing the file and removing all the markers, run <code>git add</code> on it and then <code>git commit</code>."
 },
 {
  "area": "git",
  "level": "medium",
  "title": "Push to GitHub and work from two places",
  "body": "<p>Create an empty repository on GitHub and push your practice repository to it. Then clone it into a <em>second</em> folder (pretend it is a friend's laptop).</p>\n<ol><li>In the clone, make a commit and push it.</li>\n<li>In the original folder, try to push a different commit. What happens?</li>\n<li>Fix it with <code>git pull</code> and push again.</li></ol>",
  "hint": "Use <code>git remote add origin &lt;url&gt;</code> and <code>git push -u origin main</code> for the first push. A push is rejected when the remote has commits you do not have yet, so you need to pull them first."
 },
 {
  "area": "git",
  "level": "hard",
  "title": "Undo a mistake",
  "body": "<p>Create a file <code>api_key.txt</code> containing some fake text and commit it together with a real change to <code>hello.py</code> (do not push). Now:</p>\n<ol><li>Remove <code>api_key.txt</code> from the last commit, while keeping the file on your disk and keeping the change to <code>hello.py</code> in the commit.</li>\n<li>Make sure Git never offers to add the file again.</li>\n<li>Separately, make a commit that breaks <code>hello.py</code>, then undo it with a command that does not rewrite history.</li></ol>",
  "hint": "<code>git rm --cached</code> unstages a file but keeps it on disk; <code>git commit --amend</code> rewrites the last commit. Use <code>.gitignore</code> for step 2 and <code>git revert</code> for step 3."
 },
 {
  "area": "python",
  "level": "easy",
  "title": "DataScience counting",
  "body": "<p>Print the numbers from 1 to 60, but print <code>Data</code> for multiples of 4, <code>Science</code> for multiples of 6, and <code>DataScience</code> for multiples of both. Then change your code so it also prints, at the end, how many times each word appeared.</p>\n<pre>1\n2\n3\nData\n5\nScience\n...\nDataScience   (for 12)</pre>",
  "hint": "Check the 'both' case first, or build the word up piece by piece. Is a multiple of both 4 and 6 the same as a multiple of 24?"
 },
 {
  "area": "python",
  "level": "easy",
  "title": "Palindrome sentences",
  "body": "<p>Write <code>is_palindrome(s)</code> that returns <code>True</code> if <code>s</code> reads the same forwards and backwards, ignoring case, spaces and punctuation.</p>\n<pre>&gt;&gt;&gt; is_palindrome(\"Never odd or even\")\nTrue\n&gt;&gt;&gt; is_palindrome(\"Was it a car or a cat I saw?\")\nTrue\n&gt;&gt;&gt; is_palindrome(\"Data structures\")\nFalse</pre>\n<p>Write these examples as <strong>doctests</strong> and run them with <code>doctest.testmod()</code>.</p>",
  "hint": "Keep only characters for which <code>ch.isalnum()</code> is true, lowercase them, and compare the result with its reverse <code>t[::-1]</code>."
 },
 {
  "area": "python",
  "level": "medium",
  "title": "Word frequencies with a dictionary",
  "body": "<p>Write <code>top_words(text, k)</code> that returns the <code>k</code> most frequent words in <code>text</code> as a list of <code>(word, count)</code> pairs, most frequent first. Break ties alphabetically. Do not use <code>collections.Counter</code>.</p>\n<pre>&gt;&gt;&gt; top_words(\"the cat and the hat and the bat\", 2)\n[('the', 3), ('and', 2)]</pre>",
  "hint": "Count with a dict: <code>counts[w] = counts.get(w, 0) + 1</code>. To sort by count descending, then word ascending, use <code>sorted(items, key=lambda p: (-p[1], p[0]))</code>."
 },
 {
  "area": "python",
  "level": "medium",
  "title": "Flatten a nested list",
  "body": "<p>Write a <strong>recursive</strong> function <code>flatten(lst)</code> that returns all the numbers in a list nested to any depth, in order.</p>\n<pre>&gt;&gt;&gt; flatten([1, [2, [3, 4]], [], [[5]], 6])\n[1, 2, 3, 4, 5, 6]</pre>\n<p>Then write <code>depth(lst)</code> that returns how deeply the list is nested (the example above has depth 3).</p>",
  "hint": "For each item: if <code>isinstance(item, list)</code>, extend the result with <code>flatten(item)</code>; otherwise append it. For depth, a list's depth is 1 + the largest depth among its list items."
 },
 {
  "area": "python",
  "level": "medium",
  "title": "Matrices without NumPy",
  "body": "<p>Represent a matrix as a list of lists. Write <code>transpose(A)</code> and <code>matmul(A, B)</code> using only loops (no NumPy). <code>matmul</code> should raise a <code>ValueError</code> if the shapes do not match.</p>\n<pre>&gt;&gt;&gt; matmul([[1, 2], [3, 4]], [[5], [6]])\n[[17], [39]]</pre>\n<p>What is the time complexity of multiplying two n × n matrices with your code?</p>",
  "hint": "Entry (i, j) of the product is <code>sum(A[i][k] * B[k][j] for k in range(len(B)))</code>. Watch out for the <code>[[0] * m] * n</code> trap when creating the result."
 },
 {
  "area": "python",
  "level": "hard",
  "title": "First occurrence with binary search",
  "body": "<p>Given a sorted list that may contain duplicates, write <code>first_index(xs, target)</code> that returns the index of the <strong>first</strong> occurrence of <code>target</code>, or <code>-1</code> if it is absent. It must run in O(log n): no <code>xs.index</code>, no linear scan.</p>\n<pre>&gt;&gt;&gt; first_index([1, 2, 2, 2, 5, 7], 2)\n1\n&gt;&gt;&gt; first_index([1, 2, 2, 2, 5, 7], 4)\n-1</pre>\n<p>Use it to write <code>count(xs, target)</code> in O(log n) as well.</p>",
  "hint": "When <code>xs[mid] == target</code>, do not stop: record <code>mid</code> and keep searching the <em>left</em> half. For the count, find the first index of <code>target</code> and the first index of something just larger."
 },
 {
  "area": "python",
  "level": "hard",
  "title": "Order of growth by experiment",
  "body": "<p>Write three functions that each take a list of n numbers: one that is O(n) (sum), one O(n log n) (sort), and one O(n²) (count pairs that add up to zero with two nested loops). Time each one for n = 1000, 2000, 4000, 8000 using <code>time.perf_counter()</code>.</p>\n<p>Print a table of times and of the ratio time(2n) / time(n). Which ratios do you expect for each function, and do your measurements agree?</p>",
  "hint": "If the time is about c·n², doubling n multiplies it by 4. For c·n it doubles, and for n log n it is a little more than 2. Repeat each timing a few times and take the minimum to reduce noise."
 },
 {
  "area": "ds",
  "level": "easy",
  "title": "A Stack class",
  "body": "<p>Implement a <code>Stack</code> class backed by a Python list, with <code>push</code>, <code>pop</code>, <code>peek</code>, <code>is_empty</code> and <code>__len__</code>. <code>pop</code> and <code>peek</code> on an empty stack should raise an <code>IndexError</code> with a clear message.</p>\n<p>Use your stack to reverse a string, and to convert a decimal number to binary.</p>\n<pre>&gt;&gt;&gt; to_binary(13)\n'1101'</pre>",
  "hint": "Push the remainders <code>n % 2</code> while dividing by 2, then pop them all: the last remainder pushed is the first binary digit."
 },
 {
  "area": "ds",
  "level": "medium",
  "title": "Where do the brackets break?",
  "body": "<p>Write <code>check_brackets(s)</code> that handles <code>()</code>, <code>[]</code> and <code>{}</code>. It returns <code>-1</code> if the string is balanced, otherwise the index of the first character where the check fails (or <code>len(s)</code> if brackets are still open at the end).</p>\n<pre>&gt;&gt;&gt; check_brackets(\"a[b(c)d]e\")\n-1\n&gt;&gt;&gt; check_brackets(\"{[}]\")\n2\n&gt;&gt;&gt; check_brackets(\"((x)\")\n4</pre>",
  "hint": "Push opening brackets with their index. On a closing bracket, the stack must be non-empty and its top must be the matching opener; a dict like <code>{')': '(', ']': '[', '}': '{'}</code> helps."
 },
 {
  "area": "ds",
  "level": "medium",
  "title": "A queue from two stacks",
  "body": "<p>Implement a <code>Queue</code> class using only two stacks (Python lists where you use only <code>append</code> and <code>pop()</code>). Support <code>enqueue</code>, <code>dequeue</code> and <code>__len__</code>.</p>\n<p>Explain why, although a single <code>dequeue</code> can be O(n), any sequence of n operations takes O(n) time in total (amortised O(1) per operation).</p>",
  "hint": "Push new items onto an <code>inbox</code> stack. To dequeue, if the <code>outbox</code> stack is empty, pop everything from inbox onto outbox (this reverses the order), then pop from outbox. Each item moves at most once."
 },
 {
  "area": "ds",
  "level": "medium",
  "title": "Linked list toolkit",
  "body": "<p>Write a <code>Node</code> class and a <code>LinkedList</code> class with <code>append</code>, <code>prepend</code>, <code>delete(value)</code>, <code>__len__</code>, <code>__str__</code> (showing <code>10 -&gt; 20 -&gt; 30</code>) and <code>__iter__</code>.</p>\n<p>Add <code>middle()</code>, which returns the middle value in a <strong>single pass</strong> without using the length.</p>",
  "hint": "Two pointers: <code>slow</code> moves one step and <code>fast</code> moves two steps at a time. When fast reaches the end, slow is in the middle. For <code>__iter__</code>, <code>yield</code> each node's value."
 },
 {
  "area": "ds",
  "level": "hard",
  "title": "Does the list loop back?",
  "body": "<p>A bug has made the last node of a linked list point back to some earlier node, creating a cycle. Write <code>has_cycle(head)</code> that detects this in O(n) time and <strong>O(1) extra memory</strong> (so no set of visited nodes).</p>\n<p>Extension: return the node where the cycle starts.</p>",
  "hint": "Floyd's 'tortoise and hare': move one pointer by 1 and another by 2. If there is a cycle they must meet; if the fast one reaches <code>None</code>, there is none. For the extension, after they meet, restart one pointer from head and move both one step at a time."
 },
 {
  "area": "ds",
  "level": "medium",
  "title": "Binary search tree",
  "body": "<p>Implement a <code>BST</code> class with <code>insert</code>, <code>contains</code>, <code>inorder</code> (returns a list), <code>height</code>, <code>min</code> and <code>max</code>.</p>\n<p>Insert the numbers 1 to 15 in sorted order and print the height. Then insert the same numbers in the order 8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15 and print the height again. Explain the difference.</p>",
  "hint": "Recursive helpers that take a node are easiest: <code>height(None)</code> is -1, and <code>height(node)</code> is 1 + the larger of the two subtree heights. Sorted insertion turns the tree into a linked list."
 },
 {
  "area": "ds",
  "level": "hard",
  "title": "Is it really a BST?",
  "body": "<p>Given the root of a binary tree (nodes with <code>key</code>, <code>left</code> and <code>right</code>), write <code>is_bst(root)</code>. Make sure your function returns <code>False</code> for this tree, where every parent-child pair looks fine:</p>\n<pre>      10\n     /  \\\n    5    15\n        /\n       6</pre>",
  "hint": "Checking only each node against its children is not enough: 6 is in the right subtree of 10, so it must be greater than 10. Pass down an allowed range <code>(low, high)</code> to every recursive call, or check that the inorder traversal is strictly increasing."
 },
 {
  "area": "ds",
  "level": "medium",
  "title": "Build your own min-heap",
  "body": "<p>Implement a <code>MinHeap</code> class stored in a Python list, with <code>push</code> (sift up), <code>pop</code> (remove the minimum, then sift down), <code>peek</code> and <code>__len__</code>. Do not use <code>heapq</code>.</p>\n<p>Use it to sort a list (heapsort), and check your answers against <code>sorted()</code> on 100 random lists.</p>",
  "hint": "For index i, the parent is <code>(i - 1) // 2</code> and the children are <code>2i + 1</code> and <code>2i + 2</code>. For <code>pop</code>, move the last element to the root, then keep swapping it with its smaller child."
 },
 {
  "area": "ds",
  "level": "hard",
  "title": "A hash table from scratch",
  "body": "<p>Implement a <code>HashTable</code> class using <strong>separate chaining</strong> (a list of buckets, each a list of <code>(key, value)</code> pairs). Support <code>put</code>, <code>get</code>, <code>remove</code>, <code>__len__</code> and <code>__contains__</code>.</p>\n<p>When the load factor goes above 0.75, double the number of buckets and rehash everything. Print the load factor and the longest chain length after inserting 10,000 random keys.</p>",
  "hint": "Use <code>hash(key) % len(self.buckets)</code> to choose a bucket. When resizing, you cannot copy buckets across as they are: each key's bucket index changes with the table size, so re-insert every pair."
 },
 {
  "area": "algo",
  "level": "medium",
  "title": "Count the comparisons",
  "body": "<p>Implement insertion sort, selection sort and merge sort so that each returns the number of comparisons it made. Run all three on lists of 1,000 numbers that are (a) already sorted, (b) reverse sorted, and (c) random.</p>\n<p>Present the counts in a table. Which algorithm is adaptive? Which one does the same amount of work no matter what?</p>",
  "hint": "Increment a counter right before each <code>&lt;</code> or <code>&lt;=</code> between two list elements. Selection sort always makes n(n-1)/2 comparisons. Insertion sort on sorted input needs only n-1."
 },
 {
  "area": "algo",
  "level": "hard",
  "title": "Rank list with a stable sort",
  "body": "<p>You have a list of <code>(name, marks)</code> records. Produce the class rank list: higher marks first, and students with equal marks in alphabetical order. Do it <strong>using your own merge sort</strong>, called twice, without a combined key.</p>\n<pre>[(\"Ravi\", 78), (\"Asha\", 91), (\"Meena\", 78), (\"Arun\", 91)]\n→ [(\"Arun\", 91), (\"Asha\", 91), (\"Meena\", 78), (\"Ravi\", 78)]</pre>\n<p>Explain why this only works because merge sort is stable, and show what goes wrong if you use selection sort instead.</p>",
  "hint": "Sort by the secondary key (name) first, then by the primary key (marks, descending). A stable second sort keeps the alphabetical order among equal marks. In the merge step, take from the left half on ties."
 },
 {
  "area": "algo",
  "level": "medium",
  "title": "Shortest path in a maze",
  "body": "<p>A maze is given as a list of strings, where <code>#</code> is a wall, <code>.</code> is open, <code>S</code> is the start and <code>E</code> is the exit. You can move up, down, left or right. Write <code>shortest_path(maze)</code> that returns the minimum number of moves from S to E, or -1 if E cannot be reached.</p>\n<pre>maze = [\"S.#.....\",\n        \".##.###.\",\n        \"....#...\",\n        \"#.#...#E\"]\nshortest_path(maze)  # 12</pre>",
  "hint": "Treat each open cell as a graph vertex and run BFS from S using <code>collections.deque</code>. Store each cell's distance when you first discover it; BFS reaches every cell by a shortest route first."
 },
 {
  "area": "algo",
  "level": "medium",
  "title": "Course prerequisites",
  "body": "<p>Given a dict of course prerequisites, such as <code>{\"DA1300\": [], \"DA2300\": [\"DA1300\"], \"DA3300\": [\"DA2300\", \"MA1100\"], \"MA1100\": []}</code>, write <code>study_order(prereqs)</code> that returns an order in which all courses can be taken, or raises a <code>ValueError</code> if the prerequisites contain a cycle.</p>",
  "hint": "Kahn's algorithm: count incoming edges for every course, start a queue with those that have 0, and each time you take a course, reduce the count of the courses that depend on it. If you take fewer courses than exist, there is a cycle."
 },
 {
  "area": "algo",
  "level": "medium",
  "title": "Friend groups",
  "body": "<p>Given a list of friendships (pairs of names), build an adjacency-list graph and count the number of separate friend groups (connected components). Also print the largest group.</p>\n<pre>pairs = [(\"A\", \"B\"), (\"B\", \"C\"), (\"D\", \"E\"), (\"F\", \"F\")]\n# 3 groups: {A, B, C}, {D, E}, {F}</pre>\n<p>Check your answer with <code>networkx.number_connected_components</code>.</p>",
  "hint": "Use a dict of sets for the graph. Loop over all vertices; each time you find one that is not visited yet, start a BFS or DFS from it and count one new component."
 },
 {
  "area": "algo",
  "level": "hard",
  "title": "Dijkstra with a path",
  "body": "<p>Implement Dijkstra's algorithm with <code>heapq</code> for a weighted graph given as <code>{u: [(v, w), ...]}</code>. Return both the distance to every vertex and the actual shortest path to a chosen target.</p>\n<p>Test it on a small map of 6–8 places you know (with made-up distances) and print the route, for example <code>Hostel → Library → GC → Main Gate (2.4 km)</code>.</p>",
  "hint": "Push <code>(distance, vertex)</code> pairs onto the heap and skip entries that are already out of date. Keep a <code>prev</code> dict that records where each vertex's best distance came from, then walk back from the target and reverse."
 },
 {
  "area": "algo",
  "level": "medium",
  "title": "Find a pattern in DNA",
  "body": "<p>Write <code>find_all(text, pattern)</code> that returns every index where <code>pattern</code> occurs in <code>text</code> (overlaps included), using the brute-force string-matching algorithm, without <code>str.find</code> or regex.</p>\n<pre>&gt;&gt;&gt; find_all(\"ATATATGCATAT\", \"ATAT\")\n[0, 2, 8]</pre>\n<p>Count the character comparisons it makes. What is the worst-case input for brute force, and how many comparisons does it need?</p>",
  "hint": "Try every start position j from 0 to n - m and compare characters until a mismatch. A text like <code>\"AAAA…AB\"</code> with pattern <code>\"AAAB\"</code> forces almost m comparisons at every position: O(nm)."
 },
 {
  "area": "regex",
  "level": "medium",
  "title": "Regex hunt in a dictionary",
  "body": "<p>Download <a href=\"linuxwords.txt\" download>linuxwords.txt</a> (one word per line). Using <code>grep -E</code>, find:</p>\n<ol><li>Words that contain all five vowels a, e, i, o, u in that order (not necessarily together).</li>\n<li>Words with a <code>q</code> that is not followed by <code>u</code>.</li>\n<li>Words that start and end with the same letter and have at least 6 letters.</li>\n<li>Words made only of the letters in <code>\"python\"</code>, with at least 4 letters.</li></ol>\n<p>Count the matches for each with <code>grep -c</code>, then do item 1 again in Python with the <code>re</code> module.</p>",
  "hint": "<code>a.*e.*i.*o.*u</code> handles the vowel order. For 3, capture the first letter with <code>^([a-z])</code> and repeat it at the end with <code>\\1$</code>. <code>^[python]{4,}$</code> limits the allowed letters."
 },
 {
  "area": "regex",
  "level": "hard",
  "title": "Extract data from messy text",
  "body": "<p>You are given a block of text (say, a copied email thread). Write a Python function that extracts:</p>\n<ol><li>All email addresses.</li>\n<li>All IIT Madras-style roll numbers, such as <code>DA24B012</code> or <code>BT23D401</code> (2 letters, 2 digits, 1 letter, 3 digits).</li>\n<li>All dates written as <code>DD-MM-YYYY</code> or <code>DD/MM/YYYY</code>, returned as <code>(day, month, year)</code> integer tuples.</li></ol>\n<p>Write at least three doctests for each, including text that should <em>not</em> match, such as <code>DA2B012</code> or <code>99-99-2026</code>.</p>",
  "hint": "Use <code>\\b</code> for word boundaries so that a roll number is not matched inside a longer string: <code>\\b[A-Z]{2}\\d{2}[A-Z]\\d{3}\\b</code>. Capture groups <code>( )</code> make <code>re.findall</code> return tuples. Check the day and month ranges in Python afterwards."
 },
 {
  "area": "capstone",
  "level": "hard",
  "title": "Capstone: a mini library system",
  "body": "<p>Bring the whole course together in one small project, kept in a Git repository from the start:</p>\n<ol><li><strong>OOP:</strong> classes <code>Book</code>, <code>Member</code> and <code>Library</code>. Members can borrow and return books, with at most 3 books at a time.</li>\n<li><strong>Data structures:</strong> look up books by ISBN in a dict, keep a waiting <em>queue</em> for each book that is out, and keep each member's borrowing history.</li>\n<li><strong>Algorithms:</strong> list books sorted by title, or by number of times borrowed (use your own merge sort), and search titles with a regex.</li>\n<li><strong>Testing:</strong> doctests for every public method, and a Bash script <code>run_tests.sh</code> that runs them and prints <code>ALL TESTS PASSED</code> or the failures.</li>\n<li><strong>Git:</strong> make one commit per feature on its own branch, merge each into main, and push to GitHub with a README explaining how to run it.</li></ol>",
  "hint": "Start small: get <code>Book</code> and <code>Library.add_book</code> working with tests, commit, and only then add borrowing. Raise clear exceptions (<code>ValueError</code>, <code>KeyError</code>) for things like borrowing a fourth book. <code>python -m doctest -v library.py</code> runs all doctests."
 }
];
