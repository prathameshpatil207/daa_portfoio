/**
 * Lab 4: Traveling Salesperson Problem (Branch-and-Bound vs Brute-Force)
 * Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/06_tsp_bnb.cpp -o tsp_bnb
 * Run test cases: ./tsp_bnb
 * Run benchmark:  ./tsp_bnb --bench
 */

#include <iostream>
#include <vector>
#include <queue>
#include <limits>
#include <algorithm>
#include <chrono>
#include <iomanip>
#include <random>
#include <string>

using namespace std;

const int INF = 1e9;

// Reduce matrix in-place and return total reduction cost (lower bound contribution)
int reduceMatrix(vector<vector<int>>& mat) {
    int n = mat.size();
    int reduction = 0;

    // Row reduction
    for (int i = 0; i < n; ++i) {
        int rowMin = INF;
        for (int j = 0; j < n; ++j) rowMin = min(rowMin, mat[i][j]);
        if (rowMin != INF && rowMin > 0) {
            reduction += rowMin;
            for (int j = 0; j < n; ++j)
                if (mat[i][j] != INF) mat[i][j] -= rowMin;
        }
    }

    // Column reduction
    for (int j = 0; j < n; ++j) {
        int colMin = INF;
        for (int i = 0; i < n; ++i) colMin = min(colMin, mat[i][j]);
        if (colMin != INF && colMin > 0) {
            reduction += colMin;
            for (int i = 0; i < n; ++i)
                if (mat[i][j] != INF) mat[i][j] -= colMin;
        }
    }
    return reduction;
}

struct BnBNode {
    vector<vector<int>> reducedMatrix;
    vector<int> path;
    int cost;
    int vertex;
    int level;

    bool operator>(const BnBNode& other) const {
        return cost > other.cost;
    }
};

struct TSPResult {
    int minCost;
    vector<int> tour;
    long long nodesExplored;
};

// Least-Cost Branch-and-Bound TSP
TSPResult solveTSPBranchAndBound(const vector<vector<int>>& costMatrix) {
    int n = costMatrix.size();
    TSPResult res{INF, {}, 0};
    if (n <= 1) return {0, {0}, 1};

    priority_queue<BnBNode, vector<BnBNode>, greater<BnBNode>> pq;

    BnBNode root;
    root.reducedMatrix = costMatrix;
    root.path = {0};
    root.vertex = 0;
    root.level = 0;
    root.cost = reduceMatrix(root.reducedMatrix);
    pq.push(move(root));

    while (!pq.empty()) {
        BnBNode cur = pq.top();
        pq.pop();
        res.nodesExplored++;

        // Prune if lower bound already >= best known tour cost
        if (cur.cost >= res.minCost) continue;

        if (cur.level == n - 1) {
            // Complete tour by returning to start vertex 0
            int returnEdge = costMatrix[cur.vertex][0];
            if (returnEdge != INF) {
                int totalCost = cur.cost; // already includes reduced edge costs
                if (totalCost < res.minCost) {
                    res.minCost = totalCost;
                    res.tour = cur.path;
                    res.tour.push_back(0);
                }
            }
            continue;
        }

        // Branch to all unvisited cities
        for (int nxt = 0; nxt < n; ++nxt) {
            if (cur.reducedMatrix[cur.vertex][nxt] == INF) continue;

            BnBNode child;
            child.reducedMatrix = cur.reducedMatrix;
            for (int k = 0; k < n; ++k) {
                child.reducedMatrix[cur.vertex][k] = INF;
                child.reducedMatrix[k][nxt] = INF;
            }
            child.reducedMatrix[nxt][0] = INF; // prevent premature subtour to 0

            int edgeCost = cur.reducedMatrix[cur.vertex][nxt];
            int red = reduceMatrix(child.reducedMatrix);
            child.cost = cur.cost + edgeCost + red;
            child.vertex = nxt;
            child.level = cur.level + 1;
            child.path = cur.path;
            child.path.push_back(nxt);

            if (child.cost < res.minCost) {
                pq.push(move(child));
            }
        }
    }
    return res;
}

// Straightforward Brute-Force TSP (checks all (n-1)! permutations)
TSPResult solveTSPBruteForce(const vector<vector<int>>& costMatrix) {
    int n = costMatrix.size();
    TSPResult res{INF, {}, 0};
    if (n <= 1) return {0, {0}, 1};

    vector<int> perm;
    for (int i = 1; i < n; ++i) perm.push_back(i);

    do {
        res.nodesExplored++;
        int cost = 0;
        bool valid = true;
        int prev = 0;
        for (int v : perm) {
            if (costMatrix[prev][v] == INF) { valid = false; break; }
            cost += costMatrix[prev][v];
            prev = v;
        }
        if (valid && costMatrix[prev][0] != INF) {
            cost += costMatrix[prev][0];
            if (cost < res.minCost) {
                res.minCost = cost;
                res.tour = {0};
                res.tour.insert(res.tour.end(), perm.begin(), perm.end());
                res.tour.push_back(0);
            }
        }
    } while (next_permutation(perm.begin(), perm.end()));

    return res;
}

void runTestCase(const string& title, const vector<vector<int>>& mat) {
    cout << "====================================================\n";
    cout << title << " (N=" << mat.size() << ")\n";
    cout << "====================================================\n";

    auto bnb = solveTSPBranchAndBound(mat);
    auto bf  = solveTSPBruteForce(mat);

    cout << "Branch & Bound Optimal Cost : " << (bnb.minCost == INF ? "INF (No Tour)" : to_string(bnb.minCost)) << "\n";
    cout << "Optimal Tour                : ";
    if (bnb.tour.empty()) cout << "(none)";
    else {
        for (size_t i = 0; i < bnb.tour.size(); ++i)
            cout << bnb.tour[i] << (i + 1 < bnb.tour.size() ? " -> " : "");
    }
    cout << "\n";
    cout << "BnB Nodes Explored          : " << bnb.nodesExplored << "\n";
    cout << "Brute-Force Tours Checked   : " << bf.nodesExplored << "\n";
    cout << "Matches Brute-Force         : " << (bnb.minCost == bf.minCost ? "PASS" : "FAIL") << "\n\n";
}

void runBenchmark() {
    cout << "=== Benchmark: TSP Branch & Bound vs Brute Force ===\n";
    cout << setw(6) << "N"
         << setw(16) << "BnB(ms)"
         << setw(16) << "BruteForce(ms)" << "\n";

    mt19937 rng(77);
    uniform_int_distribution<int> dist(10, 99);

    for (int n : {4, 6, 8, 9, 10}) {
        vector<vector<int>> mat(n, vector<int>(n, INF));
        for (int i = 0; i < n; ++i)
            for (int j = 0; j < n; ++j)
                if (i != j) mat[i][j] = dist(rng);

        auto t1 = chrono::high_resolution_clock::now();
        auto r1 = solveTSPBranchAndBound(mat);
        auto t2 = chrono::high_resolution_clock::now();
        auto r2 = solveTSPBruteForce(mat);
        auto t3 = chrono::high_resolution_clock::now();

        double msBnB = chrono::duration<double, milli>(t2 - t1).count();
        double msBF  = chrono::duration<double, milli>(t3 - t2).count();
        cout << setw(6) << n
             << setw(16) << fixed << setprecision(3) << msBnB
             << setw(16) << fixed << setprecision(3) << msBF << "\n";
        if (r1.minCost != r2.minCost) cerr << "Mismatch at N=" << n << "\n";
    }
}

int main(int argc, char* argv[]) {
    if (argc > 1 && string(argv[1]) == "--bench") {
        runBenchmark();
        return 0;
    }

    // Test Case 1: Normal 4-city asymmetric TSP
    runTestCase("Test Case 1 (Normal): 4-City Asymmetric TSP", {
        {INF, 10, 15, 20},
        {10, INF, 35, 25},
        {15, 35, INF, 30},
        {20, 25, 30, INF}
    });

    // Test Case 2: Boundary 2-city minimal cycle
    runTestCase("Test Case 2 (Boundary): 2-City Minimal TSP", {
        {INF, 12},
        {18, INF}
    });

    // Test Case 3: Special disconnected graph (no Hamiltonian cycle)
    runTestCase("Test Case 3 (Special): Disconnected Graph (No Tour)", {
        {INF, 5, INF, INF},
        {5, INF, INF, INF},
        {INF, INF, INF, 8},
        {INF, INF, 8, INF}
    });

    return 0;
}
