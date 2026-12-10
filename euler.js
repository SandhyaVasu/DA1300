// Generated: DA1300 Project Euler-style challenges. h = FNV-1a hash of the answer.
window.EULER = [
 {
  "level": "easy",
  "title": "Multiples of 4 or 7",
  "body": "<p>The natural numbers below 30 that are multiples of 4 or 7 are 4, 7, 8, 12, 14, 16, 20, 21, 24 and 28. Their sum is 154.</p>\n<p>Find the sum of all the multiples of 4 or 7 below <strong>5000</strong>.</p>",
  "hint": "A loop with <code>if n % 4 == 0 or n % 7 == 0</code> works. For an O(1) solution, use the formula for an arithmetic series and inclusion–exclusion: add the multiples of 4 and of 7, then subtract the multiples of 28, which you counted twice.",
  "h": "91cf4f28",
  "concept": "loops"
 },
 {
  "level": "easy",
  "title": "Digits of a big power",
  "body": "<p>2<sup>15</sup> = 32768, and the sum of its digits is 3 + 2 + 7 + 6 + 8 = 26.</p>\n<p>What is the sum of the digits of 2<sup>500</sup>?</p>",
  "hint": "Python integers have no size limit, so <code>2 ** 500</code> is exact. Turn it into a string and add up <code>int(d)</code> for each character. Can you also do it without converting to a string, using <code>% 10</code> and <code>// 10</code>?",
  "h": "7fa89519",
  "concept": "integers"
 },
 {
  "level": "easy",
  "title": "Odd Tribonacci numbers",
  "body": "<p>The Tribonacci sequence starts 1, 1, 2, and each later term is the sum of the previous <em>three</em>: 1, 1, 2, 4, 7, 13, 24, 44, 81, …</p>\n<p>Find the sum of the <strong>odd-valued</strong> terms that do not exceed ten million (10<sup>7</sup>).</p>",
  "hint": "Keep only the last three terms in variables, <code>a, b, c = b, c, a + b + c</code>, and stop as soon as the new term is larger than 10<sup>7</sup>. Remember to count the first terms (1 and 1) too.",
  "h": "e4921dd8",
  "concept": "loops"
 },
 {
  "level": "easy",
  "title": "How many digits?",
  "body": "<p>10! = 3628800 has 7 digits, two of which are trailing zeros.</p>\n<p>How many digits does <strong>1500!</strong> have?</p>",
  "hint": "<code>math.factorial</code> gives the exact value, and <code>len(str(...))</code> counts digits. Then think: could you get the answer without computing 1500! at all? (Hint: the number of digits of x is <code>floor(log10(x)) + 1</code>, and log turns a product into a sum.) As an extra, count the trailing zeros by counting factors of 5.",
  "h": "5708e3f0",
  "concept": "integers"
 },
 {
  "level": "medium",
  "title": "Palindromes in two bases",
  "body": "<p>151 is a palindrome in base 10, and in base 3 it is 12121, which is also a palindrome. 585 is a palindrome in base 10, but in base 3 it is 210200, which is not. The numbers below 200 that are palindromes in both bases are 1, 2, 4, 8, 121 and 151.</p>\n<p>Find the sum of all numbers below one million that are palindromes in <strong>both base 10 and base 3</strong>.</p>",
  "hint": "Write <code>to_base(n, b)</code> with repeated <code>% b</code> and <code>// b</code>, building the digit string. A string <code>s</code> is a palindrome when <code>s == s[::-1]</code>. Check base 10 first: it is cheap and rules out most numbers.",
  "h": "db18834d",
  "concept": "strings"
 },
 {
  "level": "medium",
  "title": "Primes with prime digit sums",
  "body": "<p>23 is prime, and its digit sum 2 + 3 = 5 is also prime, so it counts. 19 is prime, but its digit sum 1 + 9 = 10 is not, so it does not.</p>\n<p>How many primes below one million have a digit sum that is also prime?</p>",
  "hint": "Testing each number by trial division is slow. Build a <strong>Sieve of Eratosthenes</strong> once: a list of booleans where you cross out multiples of each prime starting from its square. Then both checks are just list lookups.",
  "h": "91827812",
  "concept": "sieve"
 },
 {
  "level": "medium",
  "title": "A shortcut Collatz",
  "body": "<p>Start with any positive n and repeat: if n is even, replace it with n / 2; if n is odd, replace it with (3n + 1) / 2. Stop when you reach 1. Starting from 6: 6 → 3 → 5 → 8 → 4 → 2 → 1, a chain of 7 numbers.</p>\n<p>Which starting number <strong>below 300,000</strong> produces the longest chain?</p>",
  "hint": "Chains overlap a lot: once you know the chain length from 5, every chain that reaches 5 can stop there. Store lengths in a dictionary (<strong>memoisation</strong>). Avoid deep recursion; a loop that records the numbers it passes through is safer.",
  "h": "af2a42f8",
  "concept": "memoisation"
 },
 {
  "level": "medium",
  "title": "Best path down a triangle",
  "body": "<p>Build a triangle of 100 rows, where row r has r numbers. Fill it row by row, left to right, from the generator <code>x = (x * 7919 + 13) % 100</code>, starting with <code>x = 42</code> (use each new x). The first three rows are:</p>\n<pre>      11\n    22  31\n   2  51  82</pre>\n<p>Starting at the top and moving to one of the two adjacent numbers in the row below each time, what is the <strong>maximum total</strong> from top to bottom?</p>",
  "hint": "There are 2<sup>99</sup> paths, so trying them all is impossible. Work <strong>bottom-up</strong>: replace each number by itself plus the larger of the two numbers below it. After processing every row, the top holds the answer. This is dynamic programming.",
  "h": "186d8fae",
  "concept": "dynamic programming"
 },
 {
  "level": "medium",
  "title": "Amicable pairs",
  "body": "<p>Let d(n) be the sum of the proper divisors of n (divisors less than n). If d(a) = b and d(b) = a with a ≠ b, then a and b are an amicable pair. The smallest pair is 220 and 284.</p>\n<p>Find the sum of all amicable numbers below <strong>50,000</strong>.</p>",
  "hint": "Divisors come in pairs i and n // i, so you only need to loop i up to √n. Compute d(n) for every n once and store it in a list, then check pairs with list lookups. Make sure you skip perfect numbers, where d(a) = a.",
  "h": "16e3a26b",
  "concept": "functions"
 },
 {
  "level": "hard",
  "title": "Paths around obstacles",
  "body": "<p>A 15 × 15 grid of cells has rows and columns numbered 0 to 14. Cell (i, j) is <strong>blocked</strong> when <code>(i * j) % 7 == 3</code>. Moving only right or down, through open cells, from (0, 0) to (14, 14), how many different paths are there?</p>\n<p>(Check: with no blocked cells, there would be C(28, 14) = 40,116,600 paths.)</p>",
  "hint": "The number of paths into a cell is the number into the cell above plus the number into the cell to its left, and 0 for a blocked cell. Fill a 2-D table row by row. Watch out for the <code>[[0] * n] * n</code> trap!",
  "h": "09cb1b61",
  "concept": "dynamic programming"
 },
 {
  "level": "hard",
  "title": "Triangle words in the dictionary",
  "body": "<p>Give each letter a value a = 1, b = 2, …, z = 26 (ignoring case), and add up the letters of a word: 'sky' is 19 + 11 + 25 = 55. The triangle numbers are 1, 3, 6, 10, 15, … (k(k+1)/2), and 55 is one of them, so 'sky' is a triangle word.</p>\n<p>Using the course file <a href=\"linuxwords.txt\" download>linuxwords.txt</a> (one word per line), how many words are triangle words? Ignore any characters that are not letters.</p>",
  "hint": "<code>ord(c) - ord('a') + 1</code> gives a letter's value after <code>c.lower()</code>, and <code>c.isalpha()</code> filters out apostrophes. Put the triangle numbers in a <strong>set</strong> so each check is O(1).",
  "h": "545ed116",
  "concept": "strings & sets"
 },
 {
  "level": "hard",
  "title": "Making ₹100",
  "body": "<p>Indian coins come in ₹1, ₹2, ₹5, ₹10 and ₹20, and say you also have a ₹50 coin. There are 4 ways to make ₹5 (5; 2+2+1; 2+1+1+1; 1+1+1+1+1).</p>\n<p>In how many different ways can you make <strong>₹100</strong> using any number of ₹1, ₹2, ₹5, ₹10, ₹20 and ₹50 coins? The order of the coins does not matter.</p>",
  "hint": "Let <code>ways[v]</code> be the number of ways to make v. Start with <code>ways[0] = 1</code>, then for each coin c (outer loop), for v from c to 100, do <code>ways[v] += ways[v - c]</code>. Looping over coins on the outside is what stops 2+1 and 1+2 being counted twice.",
  "h": "9f56b70a",
  "concept": "dynamic programming"
 },
 {
  "level": "hard",
  "title": "A pandigital square",
  "body": "<p>A number is <em>0-to-9 pandigital</em> if it uses each of the ten digits exactly once, like 1023456789.</p>\n<p>What is the <strong>smallest positive integer whose square</strong> is 0-to-9 pandigital? Enter the number itself, not its square.</p>",
  "hint": "A 10-digit square needs n ≥ √1023456789 ≈ 31992, so start there. <code>len(set(str(n * n))) == 10</code> together with a length check of 10 tests for pandigital.",
  "h": "f956125d",
  "concept": "sets"
 },
 {
  "level": "hard",
  "title": "Knight's distances",
  "body": "<p>A chess knight starts in a corner of an 8 × 8 board. For every one of the 64 squares, find the minimum number of knight moves needed to reach it (0 for the starting square).</p>\n<p>What is the <strong>sum</strong> of these 64 minimum move counts?</p>",
  "hint": "Every square is a vertex, and a knight move is an edge. <strong>Breadth-first search</strong> from the corner gives the shortest number of moves to every square. Use <code>collections.deque</code> as the queue and a dict for distances.",
  "h": "2fec7e8f",
  "concept": "BFS"
 },
 {
  "level": "hard",
  "title": "Happy numbers",
  "body": "<p>Replace a number by the sum of the squares of its digits, and repeat. 7 → 49 → 97 → 130 → 10 → 1, so 7 is <em>happy</em>. 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4 loops forever, so 4 is unhappy. The happy numbers below 50 are 1, 7, 10, 13, 19, 23, 28, 31, 32, 44 and 49.</p>\n<p>How many happy numbers are there <strong>below one million</strong>?</p>",
  "hint": "Detect a loop with a <strong>set</strong> of numbers already seen. To be fast: after one step, any number below a million becomes at most 6 × 81 = 486, so work out which numbers up to 486 are happy once, and cache the result.",
  "h": "2f475c74",
  "concept": "sets & caching"
 }
];
