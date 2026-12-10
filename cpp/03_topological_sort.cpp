/**
 * Lab 1(c): Topological Sorting using DFS (compared with Kahn's BFS Algorithm)
 * Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/03_topological_sort.cpp -o topo_sort
 * Run test cases: ./topo_sort
 * Run benchmark:  ./topo_sort --bench
 */

#include <iostream>
#include <vector>
#include <stack>
#include <queue>
#include <chrono>
#include <iomanip>
#include <string>

using namespace std;

// DFS-based Topological Sort with 3-color cycle detection
// state: 0 = unvisited, 1 = visiting (in recursion stack), 2 = visited
bool dfsTopoHelper(int u, const vector<vector<int>>& adj, vector<int>& state, stack<int>& st) {
    state[u] = 1; // mark as visiting
    for (int v : adj[u]) {
        if (state[v] == 1) return false; // back-edge detected -> cycle!
        if (state[v] == 0) {
            if (!dfsTopoHelper(v, adj, state, st)) return false;
        }
    }
    state[u] = 2; // finished visiting
    st.push(u);   // push post-order
    return true;
}

bool topologicalSortDFS(int V, const vector<vector<int>>& adj, vector<int>& order) {
    vector<int> state(V, 0);
    stack<int> st;
    for (int i = 0; i < V; ++i) {
        if (state[i] == 0) {
            if (!dfsTopoHelper(i, adj, state, st)) return false;
        }
    }
    order.clear();
    while (!st.empty()) {
        order.push_back(st.top());
        st.pop();
    }
    return true;
}

// Kahn's BFS-based Topological Sort (for comparison)
bool topologicalSortKahn(int V, const vector<vector<int>>& adj, vector<int>& order) {
    vector<int> indeg(V, 0);
    for (int u = 0; u < V; ++u)
        for (int v : adj[u]) indeg[v]++;

    queue<int> q;
    for (int i = 0; i < V; ++i)
        if (indeg[i] == 0) q.push(i);

    order.clear();
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return (int)order.size() == V;
}

void runTestCase(const string& title, int V, const vector<pair<int, int>>& edges) {
    cout << "====================================================\n";
    cout << title << " (V=" << V << ", E=" << edges.size() << ")\n";
    cout << "====================================================\n";

    vector<vector<int>> adj(V);
    cout << "Edges: ";
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        cout << u << "->" << v << " ";
    }
    if (edges.empty()) cout << "(none)";
    cout << "\n";

    vector<int> dfsOrder, kahnOrder;
    bool okDFS = topologicalSortDFS(V, adj, dfsOrder);
    bool okKahn = topologicalSortKahn(V, adj, kahnOrder);

    if (okDFS) {
        cout << "DFS Topological Order : ";
        for (int x : dfsOrder) cout << x << " ";
        cout << "\n";
    } else {
        cout << "DFS Topological Order : CYCLE DETECTED (No valid ordering)\n";
    }

    if (okKahn) {
        cout << "Kahn BFS Order        : ";
        for (int x : kahnOrder) cout << x << " ";
        cout << "\n\n";
    } else {
        cout << "Kahn BFS Order        : CYCLE DETECTED (No valid ordering)\n\n";
    }
}

void runBenchmark() {
    cout << "=== Benchmark: DFS vs Kahn Topological Sort (Dense DAG) ===\n";
    cout << setw(10) << "V" << setw(12) << "E"
         << setw(16) << "DFS(ms)" << setw(16) << "Kahn(ms)" << "\n";

    for (int V : {1000, 2500, 5000, 7500, 10000}) {
        vector<vector<int>> adj(V);
        long long E = 0;
        for (int u = 0; u < V; ++u) {
            for (int step = 1; step <= 10; ++step) {
                int v = u + step * 17;
                if (v < V) {
                    adj[u].push_back(v);
                    E++;
                }
            }
        }

        vector<int> o1, o2;
        auto t1 = chrono::high_resolution_clock::now();
        topologicalSortDFS(V, adj, o1);
        auto t2 = chrono::high_resolution_clock::now();
        topologicalSortKahn(V, adj, o2);
        auto t3 = chrono::high_resolution_clock::now();

        double msDFS  = chrono::duration<double, milli>(t2 - t1).count();
        double msKahn = chrono::duration<double, milli>(t3 - t2).count();
        cout << setw(10) << V << setw(12) << E
             << setw(16) << fixed << setprecision(3) << msDFS
             << setw(16) << fixed << setprecision(3) << msKahn << "\n";
    }
}

int main(int argc, char* argv[]) {
    if (argc > 1 && string(argv[1]) == "--bench") {
        runBenchmark();
        return 0;
    }

    // Test Case 1: Normal 6-vertex DAG
    runTestCase("Test Case 1 (Normal): 6-Vertex DAG", 6,
                {{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}});

    // Test Case 2: Boundary disconnected vertices / no edges
    runTestCase("Test Case 2 (Boundary): 4 Disconnected Vertices", 4, {});

    // Test Case 3: Special cyclic graph (should detect cycle)
    runTestCase("Test Case 3 (Special): Graph with Cycle (1->2->3->1)", 4,
                {{0, 1}, {1, 2}, {2, 3}, {3, 1}});

    return 0;
}
