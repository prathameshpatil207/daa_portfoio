/**
 * Lab 2: Skip List (Insert, Delete, Search) vs Balanced Search Tree (std::set)
 * Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/04_skip_list.cpp -o skip_list
 * Run test cases: ./skip_list
 * Run benchmark:  ./skip_list --bench
 */

#include <iostream>
#include <vector>
#include <set>
#include <chrono>
#include <iomanip>
#include <random>
#include <limits>
#include <string>

using namespace std;

class SkipList {
private:
    struct Node {
        int key;
        vector<Node*> forward;
        Node(int k, int level) : key(k), forward(level + 1, nullptr) {}
    };

    int maxLevel;
    float p;
    int currentLevel;
    Node* header;
    mt19937 rng;
    uniform_real_distribution<float> dist;

    int randomLevel() {
        int lvl = 0;
        while (dist(rng) < p && lvl < maxLevel) {
            lvl++;
        }
        return lvl;
    }

public:
    SkipList(int maxLvl = 16, float prob = 0.5f, unsigned seed = 42)
        : maxLevel(maxLvl), p(prob), currentLevel(0), rng(seed), dist(0.0f, 1.0f) {
        header = new Node(numeric_limits<int>::min(), maxLevel);
    }

    ~SkipList() {
        Node* cur = header;
        while (cur) {
            Node* nxt = cur->forward[0];
            delete cur;
            cur = nxt;
        }
    }

    bool search(int key) const {
        Node* cur = header;
        for (int i = currentLevel; i >= 0; --i) {
            while (cur->forward[i] && cur->forward[i]->key < key) {
                cur = cur->forward[i];
            }
        }
        cur = cur->forward[0];
        return cur != nullptr && cur->key == key;
    }

    bool insert(int key) {
        vector<Node*> update(maxLevel + 1, nullptr);
        Node* cur = header;

        for (int i = currentLevel; i >= 0; --i) {
            while (cur->forward[i] && cur->forward[i]->key < key) {
                cur = cur->forward[i];
            }
            update[i] = cur;
        }

        cur = cur->forward[0];
        if (cur != nullptr && cur->key == key) {
            return false; // Duplicate key, already exists
        }

        int newLvl = randomLevel();
        if (newLvl > currentLevel) {
            for (int i = currentLevel + 1; i <= newLvl; ++i) {
                update[i] = header;
            }
            currentLevel = newLvl;
        }

        Node* newNode = new Node(key, newLvl);
        for (int i = 0; i <= newLvl; ++i) {
            newNode->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = newNode;
        }
        return true;
    }

    bool remove(int key) {
        vector<Node*> update(maxLevel + 1, nullptr);
        Node* cur = header;

        for (int i = currentLevel; i >= 0; --i) {
            while (cur->forward[i] && cur->forward[i]->key < key) {
                cur = cur->forward[i];
            }
            update[i] = cur;
        }

        cur = cur->forward[0];
        if (cur == nullptr || cur->key != key) {
            return false; // Not found
        }

        for (int i = 0; i <= currentLevel; ++i) {
            if (update[i]->forward[i] != cur) break;
            update[i]->forward[i] = cur->forward[i];
        }
        delete cur;

        while (currentLevel > 0 && header->forward[currentLevel] == nullptr) {
            currentLevel--;
        }
        return true;
    }

    void display() const {
        cout << "Skip List (levels=" << currentLevel + 1 << "):\n";
        for (int i = currentLevel; i >= 0; --i) {
            Node* node = header->forward[i];
            cout << "  L" << i << ": ";
            while (node) {
                cout << node->key << " -> ";
                node = node->forward[i];
            }
            cout << "NULL\n";
        }
    }
};

void runTestCases() {
    cout << "====================================================\n";
    cout << "Test Case 1 (Normal): Insert, Search, Delete\n";
    cout << "====================================================\n";
    SkipList sl1;
    for (int x : {15, 3, 27, 9, 42, 18, 6}) sl1.insert(x);
    sl1.display();
    cout << "Search 18: " << (sl1.search(18) ? "FOUND" : "NOT FOUND") << "\n";
    cout << "Search 25: " << (sl1.search(25) ? "FOUND" : "NOT FOUND") << "\n";
    cout << "Delete 9 : " << (sl1.remove(9) ? "DELETED" : "NOT FOUND") << "\n";
    cout << "Search 9 : " << (sl1.search(9) ? "FOUND" : "NOT FOUND") << "\n\n";

    cout << "====================================================\n";
    cout << "Test Case 2 (Boundary): Empty List & Missing Key\n";
    cout << "====================================================\n";
    SkipList sl2;
    cout << "Search 10 in empty list : " << (sl2.search(10) ? "FOUND" : "NOT FOUND") << "\n";
    cout << "Delete 10 in empty list : " << (sl2.remove(10) ? "DELETED" : "NOT FOUND") << "\n";
    cout << "Insert 10               : " << (sl2.insert(10) ? "INSERTED" : "DUPLICATE") << "\n";
    cout << "Delete 10               : " << (sl2.remove(10) ? "DELETED" : "NOT FOUND") << "\n";
    cout << "Search 10 after delete  : " << (sl2.search(10) ? "FOUND" : "NOT FOUND") << "\n\n";

    cout << "====================================================\n";
    cout << "Test Case 3 (Special): Sorted Input & Duplicate Keys\n";
    cout << "====================================================\n";
    SkipList sl3;
    for (int x : {1, 2, 3, 4, 5, 6}) sl3.insert(x);
    cout << "Insert duplicate 4: " << (sl3.insert(4) ? "INSERTED" : "IGNORED (DUPLICATE)") << "\n";
    sl3.display();
    cout << "\n";
}

void runBenchmark() {
    cout << "=== Benchmark: Skip List vs std::set (Red-Black Tree) ===\n";
    cout << setw(10) << "N"
         << setw(18) << "SkipList(ms)"
         << setw(18) << "std::set(ms)" << "\n";

    mt19937 rng(123);
    for (int n : {1000, 5000, 10000, 25000, 50000}) {
        vector<int> keys(n);
        for (int i = 0; i < n; ++i) keys[i] = rng() % (n * 10);

        auto t1 = chrono::high_resolution_clock::now();
        SkipList sl(18, 0.5f);
        for (int x : keys) sl.insert(x);
        for (int x : keys) sl.search(x);
        auto t2 = chrono::high_resolution_clock::now();

        set<int> rbTree;
        for (int x : keys) rbTree.insert(x);
        volatile int foundCount = 0;
        for (int x : keys) {
            if (rbTree.find(x) != rbTree.end()) foundCount++;
        }
        auto t3 = chrono::high_resolution_clock::now();

        double msSL = chrono::duration<double, milli>(t2 - t1).count();
        double msRB = chrono::duration<double, milli>(t3 - t2).count();
        cout << setw(10) << n
             << setw(18) << fixed << setprecision(3) << msSL
             << setw(18) << fixed << setprecision(3) << msRB << "\n";
    }
}

int main(int argc, char* argv[]) {
    if (argc > 1 && string(argv[1]) == "--bench") {
        runBenchmark();
        return 0;
    }
    runTestCases();
    return 0;
}
