import strassenCode from '../../cpp/01_strassen.cpp?raw';
import combinatorialCode from '../../cpp/02_combinatorial.cpp?raw';
import topoCode from '../../cpp/03_topological_sort.cpp?raw';

export const LAB_PART_1 = {
  strassen: {
    slug: 'strassen',
    num: '1(a)',
    group: 'Classic Algorithm Design Paradigms',
    title: "Strassen's Matrix Multiplication",
    subtitle: 'Divide-and-conquer matrix multiplication compared with conventional O(n³) multiplication',
    introduction: [
      'This lab implements Strassen’s recursive matrix multiplication algorithm in C++ with automatic zero-padding for arbitrary dimensions and a configurable leaf threshold (n ≤ 32) that falls back to cache-friendly conventional multiplication.',
      'We validate correctness against conventional O(n³) multiplication across normal, boundary, and non-power-of-two matrices, and benchmark both algorithms up to n = 512.',
    ],
    problemDefinition: {
      statement: 'Given two n × n integer matrices A and B, compute their matrix product C = A × B using Strassen’s 7-product divide-and-conquer algorithm and verify it against the standard cubic algorithm.',
      input: 'Two square matrices A and B of dimension n × n.',
      output: 'Product matrix C = A × B of dimension n × n, plus benchmark timings in milliseconds.',
      constraints: '1 ≤ n ≤ 512; non-power-of-2 sizes are padded to the next power of 2.',
    },
    cppFile: 'cpp/01_strassen.cpp',
    driveUrl: 'https://drive.google.com/file/d/1BmqLjJVUsxdHNNi-_EIgHITCZQykgAMM/view?usp=drive_link',
    cppCode: strassenCode,
    dryRun: {
      title: 'Dry Run on $2 \\times 2$ Matrices',
      steps: [
        'Given $A = \\begin{bmatrix} 2 & -1 \\\\ 0 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 0 \\\\ 4 & 2 \\end{bmatrix}$, compute $M_1 \\dots M_7$ and recombine:',
      ],
      equations: {
        label: 'Strassen Step-by-Step Products & Result',
        lines: [
          'M_1 = (2 + 3)(1 + 2) = 15, \\qquad M_2 = (0 + 3)(1) = 3',
          'M_3 = 2(0 - 2) = -4, \\qquad M_4 = 3(4 - 1) = 9',
          'M_5 = (2 - 1)(2) = 2, \\qquad M_6 = (0 - 2)(1 + 0) = -2',
          'M_7 = (-1 - 3)(4 + 2) = -24',
          'C_{11} = 15 + 9 - 2 - 24 = -2, \\qquad C_{12} = -4 + 2 = -2',
          'C_{21} = 3 + 9 = 12, \\qquad C_{22} = 15 - 3 - 4 - 2 = 6 \\;\\implies\\; C = \\begin{bmatrix} -2 & -2 \\\\ 12 & 6 \\end{bmatrix}',
        ],
      },
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: '4×4 integer matrices A1, B1',
        expected: 'Row 0: [53, 43, 33, 41], matches conventional',
        actual: 'Row 0: [53, 43, 33, 41], PASS',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: '1×1 matrices [[7]] and [[-3]]',
        expected: '[[-21]]',
        actual: '[[-21]], PASS',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: '3×3 non-power-of-2 matrices with negatives & zeros',
        expected: 'Exact 3×3 product via 4×4 padding',
        actual: 'Matches conventional O(n³), PASS',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193348.png',
        label: 'Execution Output — All 3 Test Cases (Normal 4×4, Boundary 1×1, Special 3×3)',
        expectedPreview: 'Result (Strassen) (4x4) ... Matches Conventional O(n^3): PASS',
      },
    ],
    complexity: [
      { caseName: 'Best / Average / Worst (Strassen)', time: '$\\Theta(n^{2.807})$', space: '$O(n^2)$', note: '$7$ recursive calls on $n/2 \\times n/2$ submatrices + $\\Theta(n^2)$ additions.' },
      { caseName: 'Conventional (`ikj` loop)', time: '$\\Theta(n^3)$', space: '$O(n^2)$', note: 'Cache-friendly sequential memory access.' },
    ],
    benchmark: {
      xLabel: 'Matrix Size (N × N)',
      series: [
        { key: 'conv', name: 'Conventional O(n³)', color: '#66b2b2' },
        { key: 'strassen', name: 'Strassen (leaf=32)', color: '#004c4c' },
      ],
      data: [
        { n: 32, conv: 0.019, strassen: 0.020 },
        { n: 64, conv: 0.158, strassen: 0.415 },
        { n: 128, conv: 0.772, strassen: 2.676 },
        { n: 256, conv: 4.699, strassen: 11.249 },
        { n: 512, conv: 59.985, strassen: 110.346 },
      ],
    },
    comparison: {
      primaryName: "Strassen's Algorithm",
      altName: 'Conventional Multiplication',
      rows: [
        { aspect: 'Asymptotic Time', primary: 'Θ(n^2.807)', alt: 'Θ(n³)' },
        { aspect: 'Constant Factor & Allocations', primary: 'High (18 matrix additions/subtractions per level)', alt: 'Minimal (zero temporary submatrices)' },
        { aspect: 'Practical Crossover (C++)', primary: 'Wins for very large matrices (n ≥ 1024+)', alt: 'Faster for n ≤ 512 due to L1/L2 cache locality' },
      ],
    },
    conclusion: [
      'Asymptotic Advantage: Strassen’s algorithm lowers the complexity exponent from $3$ to $\\log_2 7 \\approx 2.807$.',
      'Practical Crossover: For $n \\le 512$ in C++, dynamic submatrix allocations and extra additions make cache-optimized `ikj` conventional multiplication faster.',
      'Best Practice: Hybrid switching at a tuned leaf threshold ($n \\le 32$) combines Strassen’s asymptotic scaling with conventional cache locality.',
    ],
    references: [
      'Strassen, V. (1969). Gaussian elimination is not optimal. Numerische Mathematik.',
      'Cormen et al. — Introduction to Algorithms (CLRS), Chapter 4.2.',
    ],
  },

  combinatorial: {
    slug: 'combinatorial',
    num: '1(b)',
    group: 'Classic Algorithm Design Paradigms',
    title: 'Generating Combinatorial Objects',
    subtitle: 'C++ generation of permutations, combinations, and subsets with scaling benchmarks',
    introduction: [
      'Combinatorial generation algorithms systematically enumerate all permutations, k-element combinations, or subsets of a given set.',
      'This lab implements swap-based recursive permutation generation, pruned recursive k-combinations, and iterative bitmask subset generation in C++.',
    ],
    problemDefinition: {
      statement: 'Given a list of n distinct integers and an integer k (0 ≤ k ≤ n), generate all n! permutations, all C(n, k) combinations of size k, and all 2ⁿ subsets.',
      input: 'Array nums of n distinct integers and integer k.',
      output: 'Complete lists of permutations, k-combinations, and subsets, plus counts and execution times.',
      constraints: '0 ≤ k ≤ n; for benchmarking, n up to 10 (10! = 3,628,800 permutations).',
    },
    cppFile: 'cpp/02_combinatorial.cpp',
    driveUrl: 'https://drive.google.com/file/d/1MUsyFDhgWqVtHR1JBhzh-HKU9bLaEr_V/view?usp=drive_link',
    cppCode: combinatorialCode,
    dryRun: {
      title: 'Dry Run for nums = {1, 2, 3}, k = 2',
      steps: [
        'Permutations: Swap index 0 with {0,1,2} and recurse → produces {1,2,3}, {1,3,2}, {2,1,3}, {2,3,1}, {3,2,1}, {3,1,2} (6 total).',
        'Combinations (k=2): Pick 1 then {2 or 3} → {1,2}, {1,3}; Pick 2 then {3} → {2,3} (3 total).',
        'Subsets (mask 0..7): 000→{}, 001→{1}, 010→{2}, 011→{1,2}, 100→{3}, 101→{1,3}, 110→{2,3}, 111→{1,2,3} (8 total).',
      ],
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: 'nums = {1, 2, 3}, k = 2',
        expected: '6 perms, 3 combs, 8 subsets',
        actual: '6 perms, 3 combs, 8 subsets',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: 'nums = {42}, k = 1',
        expected: '1 perm, 1 comb, 2 subsets',
        actual: '1 perm, 1 comb, 2 subsets',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: 'nums = {10, 20, 30}, k = 0',
        expected: '6 perms, 1 comb ({}), 8 subsets',
        actual: '6 perms, 1 comb ({}), 8 subsets',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193423.png',
        label: 'Execution Output — All 3 Test Cases (n=3 k=2, n=1 k=1, n=3 k=0)',
        expectedPreview: 'Permutations, Combinations, and Subsets output for all 3 test cases',
      },
    ],
    complexity: [
      { caseName: 'Permutations', time: 'Θ(n · n!)', space: 'O(n) aux', note: 'Factorial growth; 10! = 3.63M items.' },
      { caseName: 'Subsets (Bitmask)', time: 'Θ(n · 2ⁿ)', space: 'O(n) aux', note: 'Exponential growth; 2¹⁰ = 1024 items.' },
      { caseName: 'Combinations C(n, k)', time: 'Θ(k · C(n, k))', space: 'O(k) aux', note: 'Peaks at k = n/2; C(10, 5) = 252 items.' },
    ],
    benchmark: {
      xLabel: 'Input Size (N)',
      series: [
        { key: 'perm', name: 'Permutations O(n·n!)', color: '#004c4c' },
        { key: 'sub', name: 'Subsets O(n·2ⁿ)', color: '#008080' },
        { key: 'comb', name: 'Comb(N, N/2)', color: '#66b2b2' },
      ],
      data: [
        { n: 4, perm: 0.004, sub: 0.004, comb: 0.001 },
        { n: 6, perm: 0.074, sub: 0.009, comb: 0.002 },
        { n: 8, perm: 3.254, sub: 0.060, comb: 0.009 },
        { n: 9, perm: 21.618, sub: 0.062, comb: 0.010 },
        { n: 10, perm: 228.160, sub: 0.169, comb: 0.014 },
      ],
    },
    comparison: {
      primaryName: 'Bitmask / Iterative Subsets',
      altName: 'Recursive Backtracking Subsets',
      rows: [
        { aspect: 'Call-Stack Overhead', primary: 'None (simple loop 0 .. 2ⁿ-1)', alt: 'O(n) recursion depth' },
        { aspect: 'Limit on n', primary: 'n ≤ 30 (32-bit) or 62 (64-bit)', alt: 'Arbitrary n (until output memory limit)' },
        { aspect: 'Speed', primary: 'Faster in practice due to zero recursion', alt: 'Slightly slower; easier to prune early' },
      ],
    },
    conclusion: [
      'Growth Comparison: The benchmark clearly contrasts factorial $\\Theta(n \\cdot n!)$, exponential $\\Theta(n \\cdot 2^n)$, and binomial $\\Theta(k \\cdot \\binom{n}{k})$ scaling.',
      'Observed Timing at $N = 10$: Permutations take $228.160\\text{ ms}$, while subsets take $0.169\\text{ ms}$ and combinations take only $0.014\\text{ ms}$.',
      'Implementation Choice: Iterative bitmasking eliminates recursion overhead for subsets when $n \\le 62$.',
    ],
    references: [
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 4.3.',
      'cppreference.com — std::next_permutation & bit manipulation.',
    ],
  },

  'topological-sort': {
    slug: 'topological-sort',
    num: '1(c)',
    group: 'Classic Algorithm Design Paradigms',
    title: 'Topological Sorting using DFS',
    subtitle: "DFS post-order topological sort with cycle detection compared against Kahn's BFS",
    introduction: [
      'Topological sorting orders vertices of a Directed Acyclic Graph (DAG) so that every directed edge u → v goes from earlier to later in the sequence.',
      'This lab implements 3-color DFS topological sorting (which also detects cycles via back-edges) and compares it against Kahn’s in-degree BFS algorithm.',
    ],
    problemDefinition: {
      statement: 'Given a directed graph G = (V, E), compute a valid topological ordering of all V vertices if G is a DAG, or report that a cycle exists.',
      input: 'Number of vertices V and list of directed edges (u, v).',
      output: 'A valid topological ordering of V vertices, or "CYCLE DETECTED".',
      constraints: '0 ≤ u, v < V; graph may be disconnected or contain cycles.',
    },
    cppFile: 'cpp/03_topological_sort.cpp',
    driveUrl: 'https://drive.google.com/file/d/1ZXgRl-dnodh8qNJIgbeqT-Dl_PGHLkfZ/view?usp=drive_link',
    cppCode: topoCode,
    dryRun: {
      title: 'Dry Run on 6-Vertex DAG (5→2, 5→0, 4→0, 4→1, 2→3, 3→1)',
      steps: [
        'Loop i=0..5: DFS(0) pushes 0; DFS(1) pushes 1.',
        'DFS(2) → visits 3 → 1 (already visited) → pushes 3, then pushes 2.',
        'DFS(4) → 0,1 already visited → pushes 4.',
        'DFS(5) → 2,0 already visited → pushes 5.',
        'Pop stack from top to bottom: 5, 4, 2, 3, 1, 0.',
      ],
    },
    testCases: [
      {
        id: 'TC1',
        type: 'Normal',
        input: '6-vertex DAG with 6 edges',
        expected: 'Valid order (e.g. 5 4 2 3 1 0)',
        actual: 'DFS: 5 4 2 3 1 0 | Kahn: 4 5 2 0 3 1',
        status: 'PASS',
      },
      {
        id: 'TC2',
        type: 'Boundary',
        input: '4 disconnected vertices, 0 edges',
        expected: 'Any permutation of 0..3',
        actual: 'DFS: 3 2 1 0 | Kahn: 0 1 2 3',
        status: 'PASS',
      },
      {
        id: 'TC3',
        type: 'Special',
        input: '4 vertices with cycle 1→2→3→1',
        expected: 'CYCLE DETECTED',
        actual: 'CYCLE DETECTED (both DFS & Kahn)',
        status: 'PASS',
      },
    ],
    screenshots: [
      {
        file: 'Screenshot 2026-12-10 193458.png',
        label: 'Execution Output — All 3 Test Cases (6-Vertex DAG, Disconnected, Cyclic Graph)',
        expectedPreview: 'DFS Topological Order & Kahn BFS Order for all 3 test cases',
      },
    ],
    complexity: [
      { caseName: 'Best / Average / Worst (DFS)', time: 'Θ(V + E)', space: 'Θ(V)', note: '3-color state array + recursion stack.' },
      { caseName: 'Best / Average / Worst (Kahn BFS)', time: 'Θ(V + E)', space: 'Θ(V)', note: 'In-degree array + FIFO queue.' },
    ],
    benchmark: {
      xLabel: 'Vertices V (E ≈ 10V)',
      series: [
        { key: 'dfs', name: 'DFS Topological Sort', color: '#004c4c' },
        { key: 'kahn', name: "Kahn's BFS Algorithm", color: '#66b2b2' },
      ],
      data: [
        { n: 1000, dfs: 0.022, kahn: 0.016 },
        { n: 2500, dfs: 0.059, kahn: 0.049 },
        { n: 5000, dfs: 0.159, kahn: 0.157 },
        { n: 7500, dfs: 0.200, kahn: 0.100 },
        { n: 10000, dfs: 0.276, kahn: 0.155 },
      ],
    },
    comparison: {
      primaryName: 'DFS Topological Sort',
      altName: "Kahn's BFS Algorithm",
      rows: [
        { aspect: 'Time & Space', primary: 'Θ(V + E) time, Θ(V) space', alt: 'Θ(V + E) time, Θ(V) space' },
        { aspect: 'Deep Graph Safety', primary: 'Recursive DFS can hit call-stack limits on long chains', alt: 'Iterative queue — immune to stack overflow' },
        { aspect: 'Lexicographic Order', primary: 'Harder to enforce min-vertex-first', alt: 'Easy by swapping queue for min-heap' },
      ],
    },
    conclusion: [
      'Linear Scaling: Both DFS and Kahn’s algorithm run in $\\Theta(V + E)$ time, completing in under $0.3\\text{ ms}$ for $V = 10{,}000$ vertices and $99{,}065$ edges.',
      'Cycle Detection: 3-color DFS detects back-edges immediately, while Kahn’s algorithm detects cycles when fewer than $V$ vertices are output.',
      'Deep Graph Safety: Kahn’s iterative BFS avoids recursion call-stack limits on long dependency chains.',
    ],
    references: [
      'Cormen et al. — Introduction to Algorithms (CLRS), Section 22.4.',
      'Kahn, A. B. (1962). Topological sorting of large networks. Communications of the ACM.',
    ],
  },
};
