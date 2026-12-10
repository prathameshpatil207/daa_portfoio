export const THEORY_PART_2 = {
  'skip-lists': {
    slug: 'skip-lists',
    num: 'iii.a',
    group: 'Advanced Structured Data Management',
    title: 'Skip Lists',
    subtitle: 'Probabilistic multi-level linked structure as an alternative to balanced search trees',
    introduction: [
      'Balanced binary search trees (AVL, Red-Black Trees) guarantee $O(\\log n)$ search, insertion, and deletion, but require complex pointer rotations and rebalancing rules.',
      'Invented by William Pugh in 1989, a Skip List achieves the same $O(\\log n)$ expected time complexity by augmenting a sorted linked list with randomized express-lane layers.',
    ],
    description: [
      'A Skip List consists of a hierarchy of sorted singly linked lists $L_0, L_1, \\dots, L_{\\max}$. Level $L_0$ contains all $n$ elements. Each higher level $L_i$ acts as an express lane containing a random subset of elements from $L_{i-1}$, promoted by flipping a biased coin with probability $p$ (typically $p = 1/2$).',
      'To search for a key, we start at the top-left header node, move right as long as the next key is strictly less than the target, and drop down one level when we cannot advance further.',
    ],
    equations: [
      {
        label: 'Probabilistic Level Distribution & Expected Space',
        lines: [
          '\\Pr(\\text{node level} \\ge k) = p^k, \\qquad \\mathbb{E}[\\text{levels}] = O(\\log_{1/p} n)',
          '\\mathbb{E}[\\text{pointers per node}] = \\sum_{k=0}^{\\infty} p^k = \\frac{1}{1 - p} = 2 \\quad (\\text{for } p = \\tfrac{1}{2})',
          '\\mathbb{E}[\\text{Search / Insert / Delete Time}] = O(\\log n)',
        ],
      },
    ],
    keyPoints: [
      { label: 'Randomized Levels', detail: 'Each inserted node gets level $k$ with probability $p^k(1 - p)$; expected number of levels is $O(\\log_{1/p} n)$.' },
      { label: 'Search / Update Path', detail: 'Record predecessors in an `update[]` array at each level so insertion and deletion only splice local pointers.' },
      { label: 'Lock-Free Friendly', detail: 'Unlike balanced trees that require global rotations, Skip Lists only modify forward pointers locally.' },
    ],
    examples: [
      {
        title: 'Searching for Key $18$ in a $3$-Level Skip List',
        steps: [
          '$L_2$: $6 \\to \\text{NULL}$. Since $6 < 18$, advance to $6$; next is NULL, drop to $L_1$ at $6$.',
          '$L_1$: $6 \\to 15 \\to 27 \\to \\text{NULL}$. Since $15 < 18$, advance to $15$; $27 > 18$, drop to $L_0$ at $15$.',
          '$L_0$: $15 \\to 18 \\to 27$. Next node is $18 = \\text{target} \\implies$ FOUND in $4$ comparisons.',
        ],
      },
      {
        title: 'Inserting Key $12$ with Random Level $= 1$',
        steps: [
          'Traverse from $L_2$ down to $L_0$, recording predecessors: $\\text{update}[1] = 6$, $\\text{update}[0] = 9$.',
          'Allocate $\\text{Node}(12)$ with $2$ forward pointers ($L_0$ and $L_1$).',
          'Splice at $L_0$ ($9 \\to 12 \\to 15$) and $L_1$ ($6 \\to 12 \\to 15$).',
        ],
      },
      {
        title: 'Deleting Key $9$ (Level $0$ only)',
        steps: [
          'Locate $9$ and record predecessor: $\\text{update}[0] = 6$.',
          'Update $\\text{update}[0].\\text{forward}[0] = \\text{node}_9.\\text{forward}[0]$ (linking $6 \\to 12$).',
          'Free $\\text{node}_9$ and decrement `currentLevel` if top levels become empty.',
        ],
      },
    ],
    pseudocode: `ALGORITHM SkipListSearch(header, key)
BEGIN
    cur <- header
    FOR i <- currentLevel DOWNTO 0 DO
        WHILE cur.forward[i] != NULL AND cur.forward[i].key < key DO
            cur <- cur.forward[i]
    cur <- cur.forward[0]
    IF cur != NULL AND cur.key == key THEN RETURN TRUE
    RETURN FALSE
END

ALGORITHM SkipListInsert(header, key)
BEGIN
    cur <- header
    FOR i <- currentLevel DOWNTO 0 DO
        WHILE cur.forward[i] != NULL AND cur.forward[i].key < key DO
            cur <- cur.forward[i]
        update[i] <- cur
    lvl <- RandomLevel(p = 0.5)
    newNode <- CreateNode(key, lvl)
    FOR i <- 0 TO lvl DO
        newNode.forward[i] <- update[i].forward[i]
        update[i].forward[i] <- newNode
END`,
    complexity: [
      { caseName: 'Search (Expected / Worst)', value: '$O(\\log n) \\;/\\; O(n)$', note: 'High-probability $O(\\log n)$; $O(n)$ only if all coin flips fail.' },
      { caseName: 'Insert (Expected / Worst)', value: '$O(\\log n) \\;/\\; O(n)$', note: 'Local pointer splicing after search.' },
      { caseName: 'Delete (Expected / Worst)', value: '$O(\\log n) \\;/\\; O(n)$', note: 'Local pointer unlinking after search.' },
      { caseName: 'Space (Expected)', value: '$O(n)$', note: 'With $p = 0.5$, average pointers per node is $1/(1-p) = 2$.' },
    ],
    applications: [
      { domain: 'In-Memory Databases', detail: 'Redis Sorted Sets (ZSET) use Skip Lists for O(log n) rank and range queries.' },
      { domain: 'LSM-Tree MemTables', detail: 'LevelDB and RocksDB use lock-free Skip Lists for concurrent write buffering.' },
      { domain: 'Distributed Systems', detail: 'ConcurrentSkipListMap in Java provides scalable lock-free ordered maps.' },
    ],
    references: [
      'Pugh, W. (1990). Skip lists: a probabilistic alternative to balanced trees. Communications of the ACM, 33(6), 668–676.',
      'Open Data Structures (Pat Morin) — Chapter 4: Skiplists.',
    ],
  },

  'boyer-moore': {
    slug: 'boyer-moore',
    num: 'iv.a',
    group: 'Dynamic Programming & Space-Time Tradeoffs',
    title: 'Boyer–Moore Pattern Matching',
    subtitle: 'Sublinear average-time string matching via bad-character and good-suffix heuristics',
    introduction: [
      'Exact string matching finds all occurrences of a pattern $P$ (length $m$) inside a text $T$ (length $n$). A brute-force scan aligns $P$ at every index and compares left-to-right, taking $O(nm)$ time in the worst case.',
      'Boyer and Moore (1977) observed that comparing characters from right to left lets the algorithm skip large sections of $T$ whenever a mismatch occurs, achieving sublinear $\\Omega(n/m)$ average time.',
    ],
    description: [
      'Boyer–Moore preprocesses the pattern $P$ using two space-time tradeoff tables and, upon a mismatch at $P[j] \\neq T[s + j]$, shifts $P$ right by the maximum of both heuristics:',
    ],
    equations: [
      {
        label: 'Shift Rules on Mismatch at P[j] ≠ T[s + j]',
        lines: [
          '\\Delta_{\\text{BC}} = \\max\\!\\bigl(1,\\; j - \\text{badChar}[T[s + j]]\\bigr)',
          '\\Delta_{\\text{GS}} = \\text{shift}[j + 1]',
          's_{\\text{next}} = s + \\max\\!\\left(\\Delta_{\\text{BC}},\\; \\Delta_{\\text{GS}}\\right)',
        ],
      },
    ],
    keyPoints: [
      { label: 'Bad-Character Heuristic', detail: 'Uses last-occurrence table $\\text{badChar}[c]$. If mismatched $T[s+j]$ appears in $P$ at $k < j$, align it; if absent ($-1$), jump past $s+j$.' },
      { label: 'Good-Suffix Heuristic', detail: 'If suffix $P[j+1..m-1]$ already matched, shift $P$ to align the next occurrence of that suffix (or its longest prefix-suffix border).' },
      { label: 'Space-Time Tradeoff', detail: '$O(m + |\\Sigma|)$ preprocessing memory yields massive speedups during the search phase.' },
    ],
    examples: [
      {
        title: 'Bad-Character Mismatch Not in Pattern',
        steps: [
          'Text: `"HERE IS A SIMPLE"`, Pattern: `"EXAMPLE"` ($m=7$).',
          'At $s=0$, compare $P[6]=\\text{"E"}$ vs $T[6]=\\text{"S"}$. Since `"S"` is not in `"EXAMPLE"`, $\\text{badChar}[\\text{"S"}] = -1$.',
          'Shift $= 6 - (-1) = 7$. The entire $7$-character block is skipped in $1$ comparison.',
        ],
      },
      {
        title: 'Bad-Character Alignment Inside Pattern',
        steps: [
          'Text: `"ABAAABCDABC"`, Pattern: `"ABC"` ($m=3$).',
          'At $s=0$: $P[2]=\\text{"C"}$ vs $T[2]=\\text{"A"}$. `"A"` last appears in `"ABC"` at index $0$.',
          'Shift $= \\max(1, 2 - 0) = 2 \\implies$ next alignment at $s=2$.',
        ],
      },
      {
        title: 'Repetitive Text Advantage (`"AAAAAAAAAAAAAAAAAAAB"`, $P=$ `"AAAAAB"`)',
        steps: [
          'Brute-force checks $5$–$6$ chars at every offset $\\implies 90$ comparisons.',
          'Boyer–Moore checks $P[5]=\\text{"B"}$ vs $T[5]=\\text{"A"}$ first, mismatches immediately at $j=5$, and shifts via good-suffix/bad-char $\\implies$ only $20$ comparisons total.',
        ],
      },
    ],
    pseudocode: `ALGORITHM BoyerMoore(T, n, P, m)
BEGIN
    badChar <- BuildBadCharTable(P, m)
    shift   <- BuildGoodSuffixTable(P, m)

    s <- 0
    WHILE s <= n - m DO
        j <- m - 1
        WHILE j >= 0 AND P[j] == T[s + j] DO
            j <- j - 1
        IF j < 0 THEN
            REPORT_MATCH(s)
            s <- s + shift[0]
        ELSE
            bcShift <- MAX(1, j - badChar[T[s + j]])
            gsShift <- shift[j + 1]
            s <- s + MAX(bcShift, gsShift)
END`,
    complexity: [
      { caseName: 'Best / Average Case', value: '$\\Omega(n / m)$', note: 'Sublinear when alphabet is large and mismatches occur near $P[m-1]$.' },
      { caseName: 'Worst Case (with Good Suffix)', value: '$O(n + m)$', note: 'Galil’s rule guarantees linear worst-case time.' },
      { caseName: 'Preprocessing & Space', value: '$O(m + |\\Sigma|)$', note: 'Stores bad-character table ($|\\Sigma|=256$) and good-suffix array ($m+1$).' },
    ],
    applications: [
      { domain: 'Command-Line Search', detail: 'GNU grep uses Boyer–Moore–Horspool as its core fast-search engine.' },
      { domain: 'Text Editors & IDEs', detail: 'Sublinear "Find in File" operations across multi-megabyte source files.' },
      { domain: 'Intrusion Detection & Bioinformatics', detail: 'Scanning network packets for signatures and DNA motif matching.' },
    ],
    references: [
      'Boyer, R. S., & Moore, J. S. (1977). A fast string searching algorithm. Communications of the ACM, 20(10), 762–772.',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 7.2.',
    ],
  },

  'tsp-branch-and-bound': {
    slug: 'tsp-branch-and-bound',
    num: 'v.a',
    group: 'Limitations of Algorithm Power, Backtracking & Intractability',
    title: 'Traveling Salesperson Problem (Branch-and-Bound)',
    subtitle: 'State-space tree construction, reduced cost matrix bounding, and pruning',
    introduction: [
      'The Traveling Salesperson Problem (TSP) asks for the minimum-cost Hamiltonian cycle visiting every city exactly once and returning to the origin. Because TSP is NP-hard, no known polynomial-time exact algorithm exists.',
      'Branch-and-Bound (BnB) solves NP-hard optimization problems exactly by systematically exploring a state-space tree while using tight lower bounds to prune branches that cannot improve upon the best tour found so far.',
    ],
    description: [
      'Starting from a cost matrix $C$ (with $\\infty$ on the diagonal), we compute a lower bound by subtracting the minimum value of each row and then each column (Matrix Reduction). Every valid tour must pay at least this total reduction cost.',
      'Using Least-Cost (LC) Branch-and-Bound with a min-heap priority queue, we always expand the partial tour with the smallest lower bound and prune any node whose bound meets or exceeds the best known tour cost:',
    ],
    equations: [
      {
        label: 'Reduced Cost Matrix Lower Bound & Branching Cost',
        lines: [
          '\\text{LB}(\\text{root}) = \\sum_{i=0}^{n-1} r_i + \\sum_{j=0}^{n-1} c_j',
          '\\text{cost}(\\text{child}) = \\text{cost}(\\text{parent}) + C_{\\text{parent}}[u][v] + \\text{Reduce}(M_{\\text{child}})',
          '\\text{Prune if: } \\text{cost}(\\text{node}) \\ge \\text{bestTourCost}',
        ],
      },
    ],
    keyPoints: [
      { label: 'State-Space Tree', detail: 'Root is city $0$; level $k$ represents partial tours of $k+1$ cities.' },
      { label: 'Lower Bound (Matrix Reduction)', detail: 'Sum of row minima + column minima guarantees an admissible (never overestimating) bound.' },
      { label: 'Pruning Rule', detail: 'If $\\text{node.lowerBound} \\ge \\text{bestTourCost}$, discard the entire subtree.' },
    ],
    examples: [
      {
        title: 'Root Matrix Reduction on $4$-City TSP',
        steps: [
          'Reduce rows and then columns of the $4 \\times 4$ cost matrix:',
        ],
        equations: {
          label: 'Initial Cost Matrix & Reduction',
          lines: [
            'C = \\begin{bmatrix} \\infty & 10 & 15 & 20 \\\\ 10 & \\infty & 35 & 25 \\\\ 15 & 35 & \\infty & 30 \\\\ 20 & 25 & 30 & \\infty \\end{bmatrix}',
            '\\text{Row minima} = (10, 10, 15, 20) \\implies \\sum r_i = 55',
            '\\text{Col minima after row reduction} = (0, 0, 5, 5) \\implies \\sum c_j = 10',
            '\\text{LB}(\\text{root}) = 55 + 10 = 65',
          ],
        },
      },
      {
        title: 'Branching $0 \\to 2$ vs $0 \\to 1$ and Pruning',
        steps: [
          'Branching $0 \\to 1$ gives lower bound $= 65 + 0 + 5 = 70$.',
          'Branching $0 \\to 2$ gives lower bound $= 65 + 0 + 0 = 65$ (lowest, expanded first).',
          'Once tour $0 \\to 2 \\to 3 \\to 1 \\to 0$ completes with cost $80$, any remaining node with bound $\\ge 80$ is pruned.',
        ],
      },
      {
        title: 'Disconnected Graph Early Termination',
        steps: [
          'If a component has no outgoing edges to unvisited cities, all available transitions have cost $\\infty$.',
          'Priority queue skips $\\infty$ edges and terminates in $2$ nodes instead of checking all $(n-1)!$ permutations.',
        ],
      },
    ],
    pseudocode: `ALGORITHM TSP_BranchAndBound(CostMatrix, n)
BEGIN
    bestCost <- INFINITY
    root.matrix <- CostMatrix
    root.cost <- ReduceMatrix(root.matrix)
    root.path <- [0]
    PQ.Push(root)

    WHILE NOT PQ.IsEmpty() DO
        cur <- PQ.PopMin()
        IF cur.cost >= bestCost THEN CONTINUE   // prune

        IF cur.level == n - 1 THEN
            IF cur.cost < bestCost THEN
                bestCost <- cur.cost
                bestTour <- cur.path + [0]
            CONTINUE

        FOR each unvisited city nxt DO
            IF cur.matrix[cur.vertex][nxt] == INFINITY THEN CONTINUE
            child <- CreateChild(cur, nxt)
            child.cost <- cur.cost + cur.matrix[cur.vertex][nxt] + ReduceMatrix(child.matrix)
            IF child.cost < bestCost THEN
                PQ.Push(child)

    RETURN bestCost, bestTour
END`,
    complexity: [
      { caseName: 'Worst-Case Time', value: '$O(n^2 \\cdot 2^n) \\;/\\; O((n-1)!)$', note: 'If bounds fail to prune (e.g., all edge weights equal), explores full tree.' },
      { caseName: 'Practical / Average Time', value: '$\\ll (n-1)!$', note: 'Tight matrix reduction prunes large subtrees early on structured inputs.' },
      { caseName: 'Space Complexity', value: '$O(n^2 \\cdot \\text{active\\_nodes})$', note: 'Priority queue stores reduced $n \\times n$ matrices for live frontier nodes.' },
    ],
    applications: [
      { domain: 'Logistics & Vehicle Routing', detail: 'Optimal delivery route planning for parcel fleets and school buses.' },
      { domain: 'VLSI & PCB Drilling', detail: 'Minimizing CNC drill-head travel distance across circuit board holes.' },
      { domain: 'Genome Sequencing', detail: 'Ordering overlapping DNA fragments into a shortest superstring.' },
    ],
    references: [
      'Horowitz, E., Sahni, S., & Rajasekaran, S. — Fundamentals of Computer Algorithms, Chapter 8 (Branch and Bound).',
      'Levitin, A. — Introduction to the Design and Analysis of Algorithms, Section 12.2.',
    ],
  },
};
