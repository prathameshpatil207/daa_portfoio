/**
 * Lab 1(b): Generating Combinatorial Objects (Permutations, Combinations, Subsets)
 * Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/02_combinatorial.cpp -o combinatorial
 * Run test cases: ./combinatorial
 * Run benchmark:  ./combinatorial --bench
 */

#include <iostream>
#include <vector>
#include <chrono>
#include <iomanip>
#include <algorithm>
#include <string>

using namespace std;

// 1. Generate all permutations using backtracking (swap method)
void permuteHelper(vector<int>& nums, int idx, vector<vector<int>>& out) {
    if (idx == (int)nums.size()) {
        out.push_back(nums);
        return;
    }
    for (int i = idx; i < (int)nums.size(); ++i) {
        swap(nums[idx], nums[i]);
        permuteHelper(nums, idx + 1, out);
        swap(nums[idx], nums[i]); // backtrack
    }
}

vector<vector<int>> generatePermutations(vector<int> nums) {
    vector<vector<int>> out;
    permuteHelper(nums, 0, out);
    return out;
}

// 2. Generate all k-combinations from nums using backtracking
void combineHelper(const vector<int>& nums, int k, int start, vector<int>& cur, vector<vector<int>>& out) {
    if ((int)cur.size() == k) {
        out.push_back(cur);
        return;
    }
    for (int i = start; i <= (int)nums.size() - (k - (int)cur.size()); ++i) {
        cur.push_back(nums[i]);
        combineHelper(nums, k, i + 1, cur, out);
        cur.pop_back();
    }
}

vector<vector<int>> generateCombinations(const vector<int>& nums, int k) {
    vector<vector<int>> out;
    if (k < 0 || k > (int)nums.size()) return out;
    vector<int> cur;
    combineHelper(nums, k, 0, cur, out);
    return out;
}

// 3. Generate all subsets (Power Set) using iterative bitmasking
vector<vector<int>> generateSubsetsBitmask(const vector<int>& nums) {
    int n = nums.size();
    int total = 1 << n;
    vector<vector<int>> out;
    out.reserve(total);
    for (int mask = 0; mask < total; ++mask) {
        vector<int> sub;
        for (int i = 0; i < n; ++i) {
            if (mask & (1 << i)) sub.push_back(nums[i]);
        }
        out.push_back(move(sub));
    }
    return out;
}

// Print a list of vectors compactly
void printList(const string& label, const vector<vector<int>>& list) {
    cout << label << " (count = " << list.size() << "): ";
    for (size_t i = 0; i < list.size(); ++i) {
        cout << "{";
        for (size_t j = 0; j < list[i].size(); ++j) {
            cout << list[i][j] << (j + 1 < list[i].size() ? "," : "");
        }
        cout << "}" << (i + 1 < list.size() ? " " : "");
    }
    cout << "\n";
}

void runTestCase(const string& title, const vector<int>& nums, int k) {
    cout << "====================================================\n";
    cout << title << " | Input = {";
    for (size_t i = 0; i < nums.size(); ++i) cout << nums[i] << (i + 1 < nums.size() ? ", " : "");
    cout << "}, k = " << k << "\n";
    cout << "====================================================\n";

    auto perms = generatePermutations(nums);
    auto combs = generateCombinations(nums, k);
    auto subs  = generateSubsetsBitmask(nums);

    printList("Permutations", perms);
    printList("Combinations (k=" + to_string(k) + ")", combs);
    printList("Subsets (Power Set)", subs);
    cout << "\n";
}

void runBenchmark() {
    cout << "=== Benchmark: Combinatorial Generation ===\n";
    cout << setw(6) << "N"
         << setw(18) << "Permutations(ms)"
         << setw(18) << "Subsets(ms)"
         << setw(18) << "Comb(N,N/2)(ms)" << "\n";

    for (int n : {4, 6, 8, 9, 10}) {
        vector<int> nums(n);
        for (int i = 0; i < n; ++i) nums[i] = i + 1;

        auto t1 = chrono::high_resolution_clock::now();
        auto p = generatePermutations(nums);
        auto t2 = chrono::high_resolution_clock::now();
        auto s = generateSubsetsBitmask(nums);
        auto t3 = chrono::high_resolution_clock::now();
        auto c = generateCombinations(nums, n / 2);
        auto t4 = chrono::high_resolution_clock::now();

        double msP = chrono::duration<double, milli>(t2 - t1).count();
        double msS = chrono::duration<double, milli>(t3 - t2).count();
        double msC = chrono::duration<double, milli>(t4 - t3).count();

        cout << setw(6) << n
             << setw(18) << fixed << setprecision(3) << msP
             << setw(18) << fixed << setprecision(3) << msS
             << setw(18) << fixed << setprecision(3) << msC << "\n";
        (void)p; (void)s; (void)c;
    }
}

int main(int argc, char* argv[]) {
    if (argc > 1 && string(argv[1]) == "--bench") {
        runBenchmark();
        return 0;
    }

    // Test Case 1: Normal 3-element set, k = 2
    runTestCase("Test Case 1 (Normal): n=3, k=2", {1, 2, 3}, 2);

    // Test Case 2: Boundary single-element set, k = 1
    runTestCase("Test Case 2 (Boundary): n=1, k=1", {42}, 1);

    // Test Case 3: Special case k = 0 on 3-element set
    runTestCase("Test Case 3 (Special): n=3, k=0", {10, 20, 30}, 0);

    return 0;
}
