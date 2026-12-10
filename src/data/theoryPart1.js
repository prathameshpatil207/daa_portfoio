export const THEORY_PART_1 = {
  'master-theorem': {
    slug: 'master-theorem',
    num: 'i',
    group: 'Asymptotic Analysis',
    title: 'Master Theorem',
    subtitle: 'Solving divide-and-conquer recurrence relations of the form T(n) = aT(n/b) + f(n)',
    introduction: [
      'Divide-and-conquer algorithms break a problem of size $n$ into $a$ smaller subproblems of size $n/b$, solve them recursively, and combine their results in $f(n)$ time. Analyzing their running time produces recurrence relations rather than direct loops.',
      'The Master Theorem provides a direct, closed-form asymptotic bound $\\Theta(\\cdot)$ for standard divide-and-conquer recurrences without expanding recursion trees or guessing induction hypotheses from scratch.',
    ],
    description: [
      'Consider a recurrence $T(n) = aT(n/b) + f(n)$, where $a \\ge 1$ is the number of subproblems, $b > 1$ is the factor by which input size shrinks, and $f(n)$ is an asymptotically positive combine/divide cost function.',
      'We compare $f(n)$ against the critical polynomial $n^{\\log_b a}$, which represents the number of leaves in the recursion tree. Whichever grows polynomially faster dominates the total work:',
    ],
    equations: [
      {
        label: 'General Recurrence & Three Master Theorem Cases',
        lines: [
          'T(n) = a\\,T\\!\\left(\\frac{n}{b}\\right) + f(n), \\qquad a \\ge 1,\\; b > 1',
          '\\text{Case 1 (Leaf-Heavy): } f(n) = O\\!\\left(n^{\\log_b a - \\varepsilon}\\right) \\;\\Rightarrow\\; T(n) = \\Theta\\!\\left(n^{\\log_b a}\\right)',
          '\\text{Case 2 (Balanced): } f(n) = \\Theta\\!\\left(n^{\\log_b a} \\log^k n\\right) \\;\\Rightarrow\\; T(n) = \\Theta\\!\\left(n^{\\log_b a} \\log^{k+1} n\\right)',
          '\\text{Case 3 (Root-Heavy): } f(n) = \\Omega\\!\\left(n^{\\log_b a + \\varepsilon}\\right) \\text{ and } a f(n/b) \\le c f(n) \\;\\Rightarrow\\; T(n) = \\Theta(f(n))',
        ],
      },
    ],
    keyPoints: [
      {
        label: 'Case 1 (Leaf-Heavy)',
        detail: 'Total work is concentrated at the leaves of the recursion tree; $n^{\\log_b a}$ dominates $f(n)$ polynomially.',
      },
      {
        label: 'Case 2 (Balanced Work)',
        detail: 'Every level of the recursion tree contributes roughly equal work, adding a $\\log n$ factor.',
      },
      {
        label: 'Case 3 (Root-Heavy)',
        detail: 'Top-level divide/combine cost $f(n)$ dominates, provided the regularity condition $a\\,f(n/b) \\le c\\,f(n)$ holds for some $c < 1$.',
      },
    ],
    examples: [
      {
        title: 'Binary Search — $T(n) = T(n/2) + \\Theta(1)$ [Case 2]',
        steps: [
          'Identify parameters: $a = 1$, $b = 2$, $f(n) = 1$.',
          'Compute critical exponent: $n^{\\log_2 1} = n^0 = 1$.',
          'Compare $f(n) = 1$ with $n^0 = 1$: $f(n) = \\Theta(n^0 \\log^0 n)$, matching Case 2 with $k = 0$.',
        ],
        equations: {
          label: 'Derivation',
          lines: [
            'T(n) = T(n/2) + \\Theta(1)',
            'n^{\\log_2 1} = n^0 = 1 \\implies T(n) = \\Theta(\\log n)',
          ],
        },
      },
      {
        title: 'Merge Sort — $T(n) = 2T(n/2) + \\Theta(n)$ [Case 2]',
        steps: [
          'Identify parameters: $a = 2$, $b = 2$, $f(n) = n$.',
          'Compute critical exponent: $n^{\\log_2 2} = n^1 = n$.',
          'Since $f(n) = \\Theta(n^1 \\log^0 n)$, Case 2 applies with $k = 0$.',
        ],
        equations: {
          label: 'Derivation',
          lines: [
            'T(n) = 2T(n/2) + \\Theta(n)',
            'n^{\\log_2 2} = n \\implies T(n) = \\Theta(n \\log n)',
          ],
        },
      },
      {
        title: 'Leaf-Heavy Recurrence — $T(n) = 4T(n/2) + n$ [Case 1]',
        steps: [
          'Identify parameters: $a = 4$, $b = 2$, $f(n) = n$.',
          'Compute critical exponent: $n^{\\log_2 4} = n^2$.',
          'Since $f(n) = n = O(n^{2 - \\varepsilon})$ for $\\varepsilon = 1 > 0$, Case 1 applies.',
        ],
        equations: {
          label: 'Derivation',
          lines: [
            'T(n) = 4T(n/2) + n',
            'n^{\\log_2 4} = n^2 \\implies T(n) = \\Theta(n^2)',
          ],
        },
      },
      {
        title: 'Root-Dominated Recurrence — $T(n) = 2T(n/2) + n^2$ [Case 3]',
        steps: [
          'Identify parameters: $a = 2$, $b = 2$, $f(n) = n^2$.',
          'Critical exponent: $n^{\\log_2 2} = n$, and $f(n) = n^2 = \\Omega(n^{1 + \\varepsilon})$ for $\\varepsilon = 1$.',
          'Regularity check: $2\\,(n/2)^2 = n^2/2 \\le c\\,n^2$ holds for $c = 1/2 < 1$.',
        ],
        equations: {
          label: 'Derivation',
          lines: [
            'T(n) = 2T(n/2) + n^2',
            '2\\,f(n/2) = \\frac{n^2}{2} \\le \\frac{1}{2}n^2 \\implies T(n) = \\Theta(n^2)',
          ],
        },
      },
    ],
    pseudocode: `ALGORITHM ClassifyMasterRecurrence(a, b, f_growth_exp, log_power_k)
// Solves T(n) = a * T(n/b) + Theta(n^d * log^k n)
BEGIN
    crit <- log(a) / log(b)     // log_b(a)

    IF f_growth_exp < crit THEN
        RETURN "Case 1: Theta(n^" + crit + ")"
    ELSE IF f_growth_exp == crit AND log_power_k >= 0 THEN
        RETURN "Case 2: Theta(n^" + crit + " * log^" + (log_power_k + 1) + " n)"
    ELSE IF f_growth_exp > crit THEN
        IF CheckRegularity(a, b, f) == TRUE THEN
            RETURN "Case 3: Theta(f(n))"
        ELSE
            RETURN "Master Theorem Inapplicable (Regularity Fails)"
    ELSE
        RETURN "Gap between cases (Use Akra-Bazzi or Recursion Tree)"
END`,
    complexity: [
      { caseName: 'Case 1 (Leaf-dominated)', value: '$\\Theta(n^{\\log_b a})$', note: 'Total work is concentrated at the leaves of the recursion tree.' },
      { caseName: 'Case 2 (Balanced)', value: '$\\Theta(n^{\\log_b a} \\log^{k+1} n)$', note: 'Each level of the recursion tree contributes roughly equal work.' },
      { caseName: 'Case 3 (Root-dominated)', value: '$\\Theta(f(n))$', note: 'The top-level divide/combine step dominates all recursive calls.' },
    ],
    applications: [
      { domain: 'Sorting & Searching', detail: 'Deriving bounds for Binary Search O(log n), Merge Sort O(n log n), and Quickselect.' },
      { domain: 'Fast Matrix & Integer Arithmetic', detail: 'Analyzing Karatsuba multiplication O(n^1.585) and Strassen’s algorithm O(n^2.807).' },
      { domain: 'Computational Geometry', detail: 'Analyzing Closest Pair of Points O(n log n) and Divide-and-Conquer Convex Hull.' },
    ],
    references: [
      'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. — Introduction to Algorithms (CLRS), Chapter 4.',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Appendix B.',
    ],
  },

  strassen: {
    slug: 'strassen',
    num: 'ii.a',
    group: 'Classic Algorithm Design Paradigm',
    title: "Strassen's Matrix Multiplication",
    subtitle: 'Divide-and-conquer matrix multiplication using 7 recursive products instead of 8',
    introduction: [
      'Matrix multiplication is a cornerstone operation in scientific computing, graphics, and machine learning. The standard definition computes each entry $C[i][j]$ as a dot product of row $i$ of $A$ and column $j$ of $B$, taking $\\Theta(n^3)$ scalar multiplications.',
      'In 1969, Volker Strassen showed that two $2 \\times 2$ block matrices can be multiplied using only $7$ recursive multiplications instead of $8$, breaking the long-standing cubic barrier.',
    ],
    description: [
      'Given two $n \\times n$ matrices $A$ and $B$ (padded to a power of $2$ if needed), we partition each into four $(n/2) \\times (n/2)$ quadrants and compute $7$ intermediate products $M_1, \\dots, M_7$:',
    ],
    equations: [
      {
        label: 'Block Partitioning',
        lines: [
          'A = \\begin{bmatrix} A_{11} & A_{12} \\\\ A_{21} & A_{22} \\end{bmatrix}, \\qquad B = \\begin{bmatrix} B_{11} & B_{12} \\\\ B_{21} & B_{22} \\end{bmatrix}, \\qquad C = \\begin{bmatrix} C_{11} & C_{12} \\\\ C_{21} & C_{22} \\end{bmatrix}',
        ],
      },
      {
        label: 'Seven Strassen Products (M1 – M7)',
        lines: [
          'M_1 = (A_{11} + A_{22})(B_{11} + B_{22})',
          'M_2 = (A_{21} + A_{22})B_{11}',
          'M_3 = A_{11}(B_{12} - B_{22})',
          'M_4 = A_{22}(B_{21} - B_{11})',
          'M_5 = (A_{11} + A_{12})B_{22}',
          'M_6 = (A_{21} - A_{11})(B_{11} + B_{12})',
          'M_7 = (A_{12} - A_{22})(B_{21} + B_{22})',
        ],
      },
      {
        label: 'Result Quadrants & Complexity Recurrence',
        lines: [
          'C_{11} = M_1 + M_4 - M_5 + M_7',
          'C_{12} = M_3 + M_5',
          'C_{21} = M_2 + M_4',
          'C_{22} = M_1 - M_2 + M_3 + M_6',
          'T(n) = 7\\,T(n/2) + \\Theta(n^2) \\;\\implies\\; T(n) = \\Theta\\!\\left(n^{\\log_2 7}\\right) \\approx \\Theta\\!\\left(n^{2.8074}\\right)',
        ],
      },
    ],
    keyPoints: [
      { label: 'Fewer Multiplications', detail: 'Reduces $8$ recursive submatrix multiplications to $7$, trading $1$ multiplication for extra matrix additions.' },
      { label: 'Arbitrary Dimensions', detail: 'Non-power-of-$2$ matrices are zero-padded to $2^{\\lceil \\log_2 n \\rceil}$ and trimmed back.' },
      { label: 'Leaf Cutoff', detail: 'In practice, recursion switches to cache-friendly $O(n^3)$ multiplication below a threshold (e.g. $n \\le 32$).' },
    ],
    examples: [
      {
        title: '$2 \\times 2$ Matrix Multiplication using $M_1 \\dots M_7$',
        steps: [
          'Compute each of the $7$ scalar products and combine them into $C_{11}, C_{12}, C_{21}, C_{22}$:',
        ],
        equations: {
          label: 'Step-by-Step Calculation',
          lines: [
            'A = \\begin{bmatrix} 1 & 3 \\\\ 7 & 5 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 6 & 8 \\\\ 4 & 2 \\end{bmatrix}',
            'M_1 = (1+5)(6+2) = 48, \\quad M_2 = (7+5)(6) = 72, \\quad M_3 = 1(8-2) = 6, \\quad M_4 = 5(4-6) = -10',
            'M_5 = (1+3)(2) = 8, \\quad M_6 = (7-1)(6+8) = 84, \\quad M_7 = (3-5)(4+2) = -12',
            'C = \\begin{bmatrix} 48 - 10 - 8 - 12 & 6 + 8 \\\\ 72 - 10 & 48 - 72 + 6 + 84 \\end{bmatrix} = \\begin{bmatrix} 18 & 14 \\\\ 62 & 66 \\end{bmatrix}',
          ],
        },
      },
      {
        title: '$4 \\times 4$ Matrix Recursion Depth',
        steps: [
          'For $n = 4$, Strassen splits into $7$ recursive $2 \\times 2$ calls instead of $8$.',
          'At leaf size $1 \\times 1$, total scalar multiplications = $7^2 = 49$ (versus $4^3 = 64$ in conventional multiplication).',
        ],
      },
      {
        title: 'Non-Power-of-Two Matrix ($3 \\times 3$) with Zero Padding',
        steps: [
          'Pad both $3 \\times 3$ matrices with a $4$-th row and $4$-th column of zeros to form $4 \\times 4$ matrices.',
          'Run Strassen on the $4 \\times 4$ matrices and extract the top-left $3 \\times 3$ submatrix as the exact product.',
        ],
      },
    ],
    pseudocode: `ALGORITHM Strassen(A, B, n)
BEGIN
    IF n == 1 THEN
        RETURN [[ A[0][0] * B[0][0] ]]

    Partition A into A11, A12, A21, A22 of size n/2
    Partition B into B11, B12, B21, B22 of size n/2

    M1 <- Strassen(A11 + A22, B11 + B22, n/2)
    M2 <- Strassen(A21 + A22, B11, n/2)
    M3 <- Strassen(A11, B12 - B22, n/2)
    M4 <- Strassen(A22, B21 - B11, n/2)
    M5 <- Strassen(A11 + A12, B22, n/2)
    M6 <- Strassen(A21 - A11, B11 + B12, n/2)
    M7 <- Strassen(A12 - A22, B21 + B22, n/2)

    C11 <- M1 + M4 - M5 + M7
    C12 <- M3 + M5
    C21 <- M2 + M4
    C22 <- M1 - M2 + M3 + M6

    RETURN Combine(C11, C12, C21, C22)
END`,
    complexity: [
      { caseName: 'Time (Strassen)', value: '$\\Theta(n^{\\log_2 7}) \\approx \\Theta(n^{2.807})$', note: 'Solved via Master Theorem Case 1 from $T(n) = 7T(n/2) + \\Theta(n^2)$.' },
      { caseName: 'Time (Conventional)', value: '$\\Theta(n^3)$', note: 'Three nested loops; better cache locality for small $n$.' },
      { caseName: 'Space Complexity', value: '$O(n^2)$', note: 'Temporary submatrices allocated across recursion levels (geometric series).' },
    ],
    applications: [
      { domain: 'High-Performance Linear Algebra', detail: 'Hybrid BLAS routines switch to Strassen above a crossover threshold (e.g., n ≥ 512).' },
      { domain: 'Graph Algorithms', detail: 'Fast All-Pairs Shortest Paths (APSP) and transitive closure via Boolean matrix multiplication.' },
      { domain: 'Deep Learning & Graphics', detail: 'Large dense tensor contractions and 3D transformation pipelines.' },
    ],
    references: [
      'Strassen, V. (1969). Gaussian elimination is not optimal. Numerische Mathematik, 13(4), 354–356.',
      'Cormen et al. — Introduction to Algorithms (CLRS), Section 4.2.',
    ],
  },

  combinatorial: {
    slug: 'combinatorial',
    num: 'ii.b',
    group: 'Classic Algorithm Design Paradigm',
    title: 'Generating Combinatorial Objects',
    subtitle: 'Systematic generation of permutations, combinations, and subsets',
    introduction: [
      'Many search, optimization, and verification problems require enumerating all arrangements (permutations), $k$-selections (combinations), or power-set selections (subsets) of a finite collection.',
      'Because the output sizes grow factorially ($n!$) or exponentially ($2^n$), generating them systematically without duplicates and with minimal overhead is a classic algorithmic design topic.',
    ],
    description: [
      'Three fundamental combinatorial families are generated using Decrease-and-Conquer, Backtracking, and Bitmasking:',
    ],
    equations: [
      {
        label: 'Output Cardinalities',
        lines: [
          '\\text{Permutations: } P(n) = n!',
          '\\text{Combinations: } \\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
          '\\text{Subsets (Power Set): } |\\mathcal{P}(S)| = 2^n = \\sum_{k=0}^{n} \\binom{n}{k}',
        ],
      },
    ],
    keyPoints: [
      { label: 'Permutations ($n!$)', detail: 'Generated via swap-based backtracking or Johnson–Trotter minimal-change ordering.' },
      { label: 'Combinations $\\binom{n}{k}$', detail: 'Generated via recursive inclusion-exclusion with pruning when remaining elements $< k - |\\text{cur}|$.' },
      { label: 'Subsets ($2^n$)', detail: 'Generated via binary reflected Gray code, recursion tree, or iterating bitmasks $0$ to $2^n - 1$.' },
    ],
    examples: [
      {
        title: 'Permutations of $\\{1, 2, 3\\}$ via Swap Backtracking',
        steps: [
          'Fix index $0$: swap$(0,0) \\to 1$, recurse on $\\{2,3\\} \\to [1,2,3], [1,3,2]$.',
          'Swap$(0,1) \\to 2$ at index $0$, recurse on $\\{1,3\\} \\to [2,1,3], [2,3,1]$.',
          'Swap$(0,2) \\to 3$ at index $0$, recurse on $\\{2,1\\} \\to [3,2,1], [3,1,2]$. Total = $3! = 6$.',
        ],
      },
      {
        title: 'Combinations $\\binom{4}{2}$ from $\\{1, 2, 3, 4\\}$',
        steps: [
          'Start at index $0$: pick $1$, then pick from $\\{2,3,4\\} \\to \\{1,2\\}, \\{1,3\\}, \\{1,4\\}$.',
          'Start at index $1$: pick $2$, then pick from $\\{3,4\\} \\to \\{2,3\\}, \\{2,4\\}$.',
          'Start at index $2$: pick $3$, then pick $4 \\to \\{3,4\\}$. Total = $\\binom{4}{2} = 6$.',
        ],
      },
      {
        title: 'Subsets of $\\{A, B, C\\}$ via $3$-bit Bitmasks',
        steps: [
          '$000 \\to \\emptyset$, $001 \\to \\{A\\}$, $010 \\to \\{B\\}$, $011 \\to \\{A,B\\}$.',
          '$100 \\to \\{C\\}$, $101 \\to \\{A,C\\}$, $110 \\to \\{B,C\\}$, $111 \\to \\{A,B,C\\}$.',
          'Total = $2^3 = 8$ subsets.',
        ],
      },
    ],
    pseudocode: `ALGORITHM GeneratePermutations(A, idx, n)
BEGIN
    IF idx == n THEN
        OUTPUT A
        RETURN
    FOR i <- idx TO n - 1 DO
        SWAP(A[idx], A[i])
        GeneratePermutations(A, idx + 1, n)
        SWAP(A[idx], A[i])   // backtrack
END

ALGORITHM GenerateSubsetsBitmask(A, n)
BEGIN
    FOR mask <- 0 TO (2^n) - 1 DO
        subset <- []
        FOR i <- 0 TO n - 1 DO
            IF (mask AND (1 << i)) != 0 THEN
                APPEND A[i] TO subset
        OUTPUT subset
END`,
    complexity: [
      { caseName: 'Permutations', value: '$\\Theta(n \\cdot n!)$', note: '$n!$ permutations, each taking $O(n)$ to copy/output; space $O(n)$.' },
      { caseName: 'Combinations $\\binom{n}{k}$', value: '$\\Theta\\!\\left(k \\cdot \\binom{n}{k}\\right)$', note: '$\\binom{n}{k}$ outputs, each of size $k$; recursion depth $O(k)$.' },
      { caseName: 'Subsets (Power Set)', value: '$\\Theta(n \\cdot 2^n)$', note: '$2^n$ subsets; bitmask method uses $O(n)$ auxiliary space.' },
    ],
    applications: [
      { domain: 'Constraint Satisfaction & Puzzles', detail: 'N-Queens, Sudoku, and brute-force TSP baselines.' },
      { domain: 'Software Testing', detail: 'Combinatorial pair-wise and configuration space testing.' },
      { domain: 'Cryptography & Coding Theory', detail: 'Key-space analysis and subset-sum / knapsack exact solvers.' },
    ],
    references: [
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 4.3 (Generating Combinatorial Objects).',
      'Knuth, D. E. — The Art of Computer Programming, Vol. 4A: Combinatorial Algorithms.',
    ],
  },

  'topological-sort': {
    slug: 'topological-sort',
    num: 'ii.c',
    group: 'Classic Algorithm Design Paradigm',
    title: 'Topological Sorting (DFS)',
    subtitle: 'Linear ordering of vertices in a Directed Acyclic Graph (DAG)',
    introduction: [
      'In scheduling, build systems, and course prerequisite planning, tasks depend on other tasks. These dependencies form a Directed Acyclic Graph (DAG) where an edge $u \\to v$ means task $u$ must finish before task $v$ begins.',
      'Topological sorting produces a linear ordering of all vertices such that for every directed edge $(u, v) \\in E$, vertex $u$ appears before $v$ in the ordering.',
    ],
    description: [
      'The DFS-based method (Decrease-and-Conquer) explores the graph deeply. Whenever a vertex $u$ finishes exploring all of its outgoing neighbors, $u$ is pushed onto a stack.',
      'Because $u$ only finishes after every vertex reachable from $u$ has already finished and been pushed, popping from the stack yields a valid topological order. Using $3$-color states ($0 = \\text{Unvisited}$, $1 = \\text{Visiting}$, $2 = \\text{Visited}$) also detects cycles via back-edges.',
    ],
    equations: [
      {
        label: 'Topological Ordering Condition & Finish-Time Property',
        lines: [
          '\\forall\\,(u, v) \\in E : \\quad \\text{pos}(u) < \\text{pos}(v)',
          '\\text{DFS Property: } (u, v) \\in E \\;\\implies\\; \\text{finish}[v] < \\text{finish}[u]',
        ],
      },
    ],
    keyPoints: [
      { label: 'DAG Requirement', detail: 'A topological ordering exists if and only if the directed graph has no cycles.' },
      { label: 'Post-Order Stack', detail: 'Vertices are pushed onto the stack in reverse finish-time order.' },
      { label: 'Non-Uniqueness', detail: 'A DAG can have multiple valid topological orderings.' },
    ],
    examples: [
      {
        title: 'Course Prerequisites DAG ($V=4$: $C_0\\to C_1, C_0\\to C_2, C_1\\to C_3, C_2\\to C_3$)',
        steps: [
          'Start DFS at $C_0 \\to C_1 \\to C_3$ (finishes, push $C_3$) $\\to C_1$ finishes (push $C_1$).',
          'Backtrack to $C_0 \\to C_2 \\to C_3$ already visited $\\to C_2$ finishes (push $C_2$).',
          '$C_0$ finishes (push $C_0$). Pop stack: $[C_0, C_2, C_1, C_3]$.',
        ],
      },
      {
        title: '$6$-Vertex DAG ($5\\to 2, 5\\to 0, 4\\to 0, 4\\to 1, 2\\to 3, 3\\to 1$)',
        steps: [
          'DFS from $0$ pushes $0$; from $1$ pushes $1$; from $2$ visits $3 \\to 1$ (visited) $\\to$ pushes $3$, then $2$.',
          'DFS from $4$ pushes $4$; DFS from $5$ pushes $5$.',
          'Popping stack produces: $5, 4, 2, 3, 1, 0$.',
        ],
      },
      {
        title: 'Cyclic Graph Detection ($1 \\to 2 \\to 3 \\to 1$)',
        steps: [
          'Start DFS at $1$ (Visiting) $\\to 2$ (Visiting) $\\to 3$ (Visiting).',
          'Edge $3 \\to 1$ sees vertex $1$ is still Visiting (back-edge).',
          'Algorithm aborts immediately and reports CYCLE DETECTED.',
        ],
      },
    ],
    pseudocode: `ALGORITHM TopologicalSortDFS(G = (V, E))
BEGIN
    state[0..V-1] <- UNVISITED
    stack <- EMPTY_STACK

    FOR each u in V DO
        IF state[u] == UNVISITED THEN
            IF DFS(u, state, stack) == CYCLE THEN
                RETURN "Error: Graph contains a cycle"

    RETURN POP_ALL(stack)
END

PROCEDURE DFS(u, state, stack)
    state[u] <- VISITING
    FOR each v in Adj[u] DO
        IF state[v] == VISITING THEN RETURN CYCLE
        IF state[v] == UNVISITED THEN
            IF DFS(v, state, stack) == CYCLE THEN RETURN CYCLE
    state[u] <- VISITED
    PUSH(stack, u)
    RETURN OK`,
    complexity: [
      { caseName: 'Time Complexity', value: '$\\Theta(V + E)$', note: 'Every vertex and every directed edge is examined once.' },
      { caseName: 'Space Complexity', value: '$\\Theta(V)$', note: 'Color array, recursion call stack, and output stack.' },
    ],
    applications: [
      { domain: 'Build Systems & Compilers', detail: 'Resolving Make, Maven, or npm module compilation/build order.' },
      { domain: 'Task & Job Scheduling', detail: 'Ordering dependent tasks in Airflow DAGs and project PERT charts.' },
      { domain: 'Spreadsheet Evaluation', detail: 'Determining cell formula recalculation order without circular dependencies.' },
    ],
    references: [
      'Cormen et al. — Introduction to Algorithms (CLRS), Section 22.4 (Topological Sort).',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 4.2.',
    ],
  },
};
