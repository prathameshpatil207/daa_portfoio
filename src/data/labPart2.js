import skipListCode from '../../cpp/04_skip_list.cpp?raw';
import boyerMooreCode from '../../cpp/05_boyer_moore.cpp?raw';
import tspCode from '../../cpp/06_tsp_bnb.cpp?raw';

export const LAB_PART_2 = {
  'skip-list': {
    slug: 'skip-list',
    num: '2',
    group: 'Advanced Structured Data Management',
    title: 'Skip Lists',
    subtitle: 'Randomized Skip List (insert, delete, search) compared with std::set (Red-Black Tree)',
    introduction: [
      'A Skip List is a probabilistic data structure that maintains a sorted sequence of elements using multiple levels of forward pointers. It achieves O(log n) expected time for search, insert, and delete without tree rotations.',
      'This lab implements a full C++ Skip List class and benchmarks its combined insert + search throughput against C++ std::set (a Red-Black balanced binary search tree).',
    ],
    problemDefinition: {
      statement: 'Implement an ordered integer dictionary supporting insert(key), remove(key), and search(key) using a randomized Skip List, and compare its runtime against std::set.',
      input: 'Sequence of integer keys for insertion, search, and deletion.',
      output: 'Boolean operation results (FOUND/NOT FOUND, INSERTED/DUPLICATE, DELETED) and multi-level list visualization.',
      constraints: 'maxLevel = 16–18, promotion probability p = 0.5; duplicate keys are ignored.',
    },
    cppFile: 'cpp/04_skip_list.cpp',
    driveUrl: 'https://drive.google.com/file/d/1LPr7WI0RZuXwX48XLKjL_nI8pIFtcPwD/view?usp=drive_link',
    cppCode: skipListCode,
    dryRun: {
      title: 'Dry Run: Inserting {15, 3, 27, 9, 42, 18, 6} then Searching 18 & Deleting 9',
      steps: [
        'Each key is inserted by walking from currentLevel down to L0, recording predecessors in update[].',
        'Random level generator promotes 6 to L6, 15 and 27 to L1, and keeps {3, 9, 18, 42} at L0.',
        'Search(18): L6..L2 skip 6 -> NULL; L1 advances 6 -> 15 (27 > 18, drop); L0 advances 15 -> 18 → FOUND.',
        'Remove(9): update[0] = 6; relinks 6 -> 15 and frees node 9.',
      ],
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: 'Insert {15,3,27,9,42,18,6}, Search 18/25, Delete 9',
        expected: '18 FOUND, 25 NOT FOUND, 9 DELETED then NOT FOUND',
        actual: '18 FOUND, 25 NOT FOUND, 9 DELETED then NOT FOUND',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: 'Search & Delete on empty list; insert 10 then delete 10',
        expected: 'NOT FOUND on empty; INSERTED -> DELETED -> NOT FOUND',
        actual: 'Matches expected behavior',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: 'Sorted input {1..6} + duplicate insert(4)',
        expected: 'Duplicate ignored; balanced multi-level pointers',
        actual: 'IGNORED (DUPLICATE); levels=2',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193632.png',
        label: 'Execution Output — All 3 Test Cases (Normal, Empty/Boundary, Sorted/Duplicate)',
        expectedPreview: 'Skip List Insert, Search & Delete output for all 3 test cases',
      },
    ],
    complexity: [
      { caseName: 'Best / Average', time: 'O(log n)', space: 'O(n)', note: 'Expected 2 pointers per node for p = 0.5.' },
      { caseName: 'Worst Case', time: 'O(n)', space: 'O(n · maxLevel)', note: 'Degenerates only with negligible probability 2^(-n).' },
    ],
    benchmark: {
      xLabel: 'Number of Elements (N)',
      series: [
        { key: 'skipList', name: 'Skip List (p=0.5)', color: '#004c4c' },
        { key: 'stdSet', name: 'std::set (Red-Black Tree)', color: '#66b2b2' },
      ],
      data: [
        { n: 1000, skipList: 0.281, stdSet: 0.382 },
        { n: 5000, skipList: 1.556, stdSet: 0.844 },
        { n: 10000, skipList: 1.998, stdSet: 1.306 },
        { n: 25000, skipList: 6.632, stdSet: 4.365 },
        { n: 50000, skipList: 17.541, stdSet: 10.250 },
      ],
    },
    comparison: {
      primaryName: 'Skip List',
      altName: 'std::set (Red-Black Tree)',
      rows: [
        { aspect: 'Balancing Mechanism', primary: 'Randomized coin flips (probabilistic)', alt: 'Deterministic rotations & recoloring' },
        { aspect: 'Worst-Case Guarantee', primary: 'O(n) theoretical, O(log n) w.h.p.', alt: 'Strict O(log n) worst-case' },
        { aspect: 'Implementation & Concurrency', primary: 'Simple; easy to make lock-free', alt: 'Complex rotations; harder to lock-free' },
      ],
    },
    conclusion: [
      'Logarithmic Scaling: Skip Lists match the $O(\\log n)$ expected scaling of Red-Black Trees (`std::set`) using simple local pointer splicing.',
      'Observed Throughput: At $N = 50{,}000$ keys, `std::set` ($10.250\\text{ ms}$) is $\\sim 1.7\\times$ faster than the Skip List ($17.541\\text{ ms}$) due to fixed-size node allocations.',
      'Practical Strength: Skip Lists avoid complex tree rotations and are far easier to make lock-free for concurrent systems.',
    ],
    references: [
      'Pugh, W. (1990). Skip lists: a probabilistic alternative to balanced trees. CACM.',
      'cppreference.com — std::set (Red-Black Tree).',
    ],
  },

  'boyer-moore': {
    slug: 'boyer-moore',
    num: '3',
    group: 'String Processing & Space-Time Trade-offs',
    title: 'Boyer–Moore Pattern Matching',
    subtitle: 'Bad-Character + Good-Suffix Boyer–Moore compared with Brute-Force string matching',
    introduction: [
      'Boyer–Moore is one of the fastest practical exact string-matching algorithms. By scanning the pattern from right to left and precomputing Bad-Character and Good-Suffix shift tables, it skips large portions of the text on mismatches.',
      'This lab implements full Boyer–Moore (both heuristics) in C++ and compares both character comparisons and wall-clock runtime against Brute-Force matching.',
    ],
    problemDefinition: {
      statement: 'Given a text string T of length n and a pattern string P of length m, find all starting indices where P occurs in T, and record character comparisons and runtime.',
      input: 'Text string T (length n) and Pattern string P (length m).',
      output: 'List of 0-based match indices, comparison counts, and benchmark timings.',
      constraints: 'ASCII alphabet (|Σ| = 256); 0 < m ≤ n for non-trivial matches.',
    },
    cppFile: 'cpp/05_boyer_moore.cpp',
    driveUrl: 'https://drive.google.com/file/d/1esh81mht48WUnDR2fV7XBu7fUj4nBmHl/view?usp=drive_link',
    cppCode: boyerMooreCode,
    dryRun: {
      title: 'Dry Run: T = "ABAAABCDABCABCABAB", P = "ABC" (m=3)',
      steps: [
        'BadChar table: A→0, B→1, C→2, others→-1. GoodSuffix shift[0]=3.',
        's=0: compare P[2]="C" vs T[2]="A" → mismatch! bcShift = 2 - 0 = 2 → s=2.',
        's=2: compare P[2]="C" vs T[4]="A" → mismatch! bcShift = 2 → s=4.',
        's=4: P[2..0] matches T[6..4] ("ABC") → MATCH at 4! Shift by shift[0]=3 → s=7.',
        'Continues and finds matches at indices 4, 8, 11 in only 13 comparisons (vs 28 for Brute Force).',
      ],
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: 'T="ABAAABCDABCABCABAB", P="ABC"',
        expected: 'Matches at 4, 8, 11',
        actual: 'Matches: 4, 8, 11 (BM: 13 comps vs BF: 28)',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: 'T="HELLO", P="HELLOWORLD"',
        expected: 'No matches (m > n)',
        actual: '(none), 0 comparisons',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: 'T="AAAAAAAAAAAAAAAAAAAB", P="AAAAAB"',
        expected: 'Match at 14; BM avoids O(nm) blowup',
        actual: 'Match: 14 (BM: 20 comps vs BF: 90)',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193915.png',
        label: 'Execution Output — All 3 Test Cases (Multiple Matches, Pattern > Text, Repetitive Trap)',
        expectedPreview: 'Boyer-Moore vs Brute-Force comparison counts for all 3 test cases',
      },
    ],
    complexity: [
      { caseName: 'Best / Average (Boyer–Moore)', time: 'Ω(n / m)', space: 'O(m + |Σ|)', note: 'Skips up to m characters per mismatch.' },
      { caseName: 'Worst Case (with Good Suffix)', time: 'O(n + m)', space: 'O(m + |Σ|)', note: 'Linear time with Galil’s rule.' },
      { caseName: 'Brute Force', time: 'O(n · m)', space: 'O(1)', note: 'Checks every alignment left-to-right.' },
    ],
    benchmark: {
      xLabel: 'Text Length (N), Pattern = "ALGORITHMS"',
      series: [
        { key: 'bm', name: 'Boyer–Moore', color: '#004c4c' },
        { key: 'bf', name: 'Brute Force', color: '#66b2b2' },
      ],
      data: [
        { n: 10000, bm: 0.005, bf: 0.011 },
        { n: 50000, bm: 0.021, bf: 0.064 },
        { n: 100000, bm: 0.040, bf: 0.107 },
        { n: 250000, bm: 0.102, bf: 0.268 },
        { n: 500000, bm: 0.212, bf: 0.526 },
      ],
    },
    comparison: {
      primaryName: 'Boyer–Moore',
      altName: 'Brute-Force Matching',
      rows: [
        { aspect: 'Scan Direction', primary: 'Right-to-left within pattern', alt: 'Left-to-right' },
        { aspect: 'Extra Space', primary: 'O(m + |Σ|) shift tables', alt: 'O(1) no preprocessing' },
        { aspect: 'Observed Speedup (500K chars)', primary: '0.212 ms (~2.5× faster)', alt: '0.526 ms' },
      ],
    },
    conclusion: [
      'Space-Time Tradeoff: Using $O(m + |\\Sigma|)$ preprocessing space, Boyer–Moore skips large text segments on mismatches.',
      'Observed Speedup: On $500{,}000$ characters, Boyer–Moore ($0.212\\text{ ms}$) is $\\sim 2.5\\times$ faster than Brute Force ($0.526\\text{ ms}$).',
      'Worst-Case Resilience: On repetitive prefix traps (`"AAAAAB"`), Boyer–Moore cuts comparisons by $4.5\\times$ ($20$ vs $90$).',
    ],
    references: [
      'Boyer, R. S., & Moore, J. S. (1977). A fast string searching algorithm. CACM.',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 7.2.',
    ],
  },

  tsp: {
    slug: 'tsp',
    num: '4',
    group: 'Backtracking, Branch-and-Bound & Intractability',
    title: 'Traveling Salesperson Problem (Branch-and-Bound)',
    subtitle: 'Least-cost Branch-and-Bound TSP compared with Brute-Force permutation search',
    introduction: [
      'The Traveling Salesperson Problem (TSP) is a classic NP-hard optimization problem: find the minimum-weight Hamiltonian cycle visiting all N cities.',
      'This lab implements Least-Cost Branch-and-Bound using Reduced Cost Matrices and a min-heap priority queue, and compares it against straightforward (N-1)! Brute-Force permutation search.',
    ],
    problemDefinition: {
      statement: 'Given an N × N weighted adjacency matrix (with INF for missing edges), find the minimum-cost tour starting and ending at city 0 that visits every city once.',
      input: 'N × N integer cost matrix.',
      output: 'Minimum tour cost, optimal city sequence, and number of state-space nodes / tours explored.',
      constraints: '2 ≤ N ≤ 10 for comparative benchmarking against (N-1)! Brute Force.',
    },
    cppFile: 'cpp/06_tsp_bnb.cpp',
    driveUrl: 'https://drive.google.com/file/d/11s_E9Tey-aCYJeydniacae7ze6fBIHLH/view?usp=drive_link',
    cppCode: tspCode,
    dryRun: {
      title: 'Dry Run on $4$-City TSP',
      steps: [
        'Root (city $0$): Row minima $(10,10,15,20)$ + Col minima $(0,0,5,5)$ $\\implies$ initial lower bound $= 65$.',
        'Branch from $0$ to $\\{1, 2, 3\\}$: $0\\to 2$ has lowest bound $65$; $0\\to 1$ has $70$; $0\\to 3$ has $75$.',
        'Expand $0\\to 2$ (bound $65$): $0\\to 2\\to 3$ has bound $70$; $0\\to 2\\to 1$ has $85$.',
        'Expand $0\\to 2\\to 3\\to 1\\to 0$: complete tour with cost $80$! Remaining nodes with bound $\\ge 80$ are pruned.',
      ],
      equations: {
        label: 'Cost Matrix & Optimal Tour',
        lines: [
          'C = \\begin{bmatrix} \\infty & 10 & 15 & 20 \\\\ 10 & \\infty & 35 & 25 \\\\ 15 & 35 & \\infty & 30 \\\\ 20 & 25 & 30 & \\infty \\end{bmatrix}',
          '\\text{Optimal Tour: } 0 \\to 2 \\to 3 \\to 1 \\to 0, \\qquad \\text{Minimum Cost} = 15 + 30 + 25 + 10 = 80',
        ],
      },
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: '4-city complete weighted graph',
        expected: 'Cost 80, tour 0→2→3→1→0',
        actual: 'Cost 80, 0→2→3→1→0 (BnB: 12 nodes, BF: 6 tours)',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: '2-city graph (0↔1 costs 12, 18)',
        expected: 'Cost 30, tour 0→1→0',
        actual: 'Cost 30, 0→1→0',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: '4-city disconnected graph (two 2-cliques)',
        expected: 'INF (No Hamiltonian Tour)',
        actual: 'INF (No Tour), BnB pruned in 2 nodes',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193959.png',
        label: 'Execution Output — All 3 Test Cases (4-City TSP, 2-City Minimal, Disconnected Graph)',
        expectedPreview: 'Branch & Bound vs Brute-Force TSP results for all 3 test cases',
      },
    ],
    complexity: [
      { caseName: 'Branch & Bound (Worst / Practical)', time: 'O(n² · 2ⁿ) worst / pruned', space: 'O(n² · frontier)', note: 'Prunes non-promising subtrees early as N grows.' },
      { caseName: 'Brute Force', time: 'Θ(n · (n-1)!) = Θ(n!)', space: 'O(n)', note: 'Explores every permutation blindly.' },
    ],
    benchmark: {
      xLabel: 'Number of Cities (N)',
      series: [
        { key: 'bnb', name: 'Branch & Bound', color: '#004c4c' },
        { key: 'bf', name: 'Brute Force (N-1)!', color: '#66b2b2' },
      ],
      data: [
        { n: 4, bnb: 0.010, bf: 0.001 },
        { n: 6, bnb: 0.027, bf: 0.002 },
        { n: 8, bnb: 0.106, bf: 0.038 },
        { n: 9, bnb: 0.085, bf: 0.232 },
        { n: 10, bnb: 0.294, bf: 2.168 },
      ],
    },
    comparison: {
      primaryName: 'Branch-and-Bound (Reduced Matrix)',
      altName: 'Brute-Force Permutations',
      rows: [
        { aspect: 'Pruning Capability', primary: 'Prunes subtrees with lowerBound ≥ bestCost', alt: 'None — evaluates all (N-1)! tours' },
        { aspect: 'Crossover Point', primary: 'Faster from N ≥ 9 onward (0.294 ms vs 2.168 ms at N=10)', alt: 'Faster for tiny N ≤ 8 due to zero matrix-copy overhead' },
        { aspect: 'Memory Usage', primary: 'Higher (stores reduced matrices in heap)', alt: 'O(N) in-place permutation array' },
      ],
    },
    conclusion: [
      'Small Input Overhead ($N \\le 8$): Brute Force is faster for tiny inputs because it avoids matrix-copy and priority-queue overhead.',
      'Crossover Point ($N = 9$): Factorial growth $(N-1)!$ overtakes Brute Force, making Branch-and-Bound faster from $N = 9$ onward ($0.085\\text{ ms}$ vs $0.232\\text{ ms}$).',
      'Scaling at $N = 10$: Branch-and-Bound ($0.294\\text{ ms}$) is already $7.4\\times$ faster than Brute Force ($2.168\\text{ ms}$), and the gap widens rapidly for larger $N$.',
    ],
    references: [
      'Horowitz, E., Sahni, S., & Rajasekaran, S. — Fundamentals of Computer Algorithms, Chapter 8.',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 12.2.',
    ],
  },
};
