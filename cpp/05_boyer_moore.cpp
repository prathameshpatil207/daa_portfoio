/**
 * Lab 3: Boyer-Moore Pattern Matching (Bad Character + Good Suffix) vs Brute
 * Force Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/05_boyer_moore.cpp -o boyer_moore
 * Run test cases: ./boyer_moore
 * Run benchmark:  ./boyer_moore --bench
 */

#include <algorithm>
#include <chrono>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

// Brute-force string matching
vector<int> bruteForceSearch(const string &text, const string &pattern,
                             long long &comparisons) {
  vector<int> matches;
  comparisons = 0;
  int n = text.size(), m = pattern.size();
  if (m == 0 || m > n)
    return matches;

  for (int i = 0; i <= n - m; ++i) {
    int j = 0;
    while (j < m) {
      comparisons++;
      if (text[i + j] != pattern[j])
        break;
      j++;
    }
    if (j == m)
      matches.push_back(i);
  }
  return matches;
}

// Preprocess Bad Character table
vector<int> buildBadChar(const string &pattern) {
  vector<int> badChar(256, -1);
  for (int i = 0; i < (int)pattern.size(); ++i) {
    badChar[(unsigned char)pattern[i]] = i;
  }
  return badChar;
}

// Preprocess Good Suffix shift table
void buildGoodSuffix(const string &pattern, vector<int> &shift,
                     vector<int> &bpos) {
  int m = pattern.size();
  shift.assign(m + 1, 0);
  bpos.assign(m + 1, 0);

  int i = m, j = m + 1;
  bpos[i] = j;
  while (i > 0) {
    while (j <= m && pattern[i - 1] != pattern[j - 1]) {
      if (shift[j] == 0)
        shift[j] = j - i;
      j = bpos[j];
    }
    i--;
    j--;
    bpos[i] = j;
  }

  j = bpos[0];
  for (i = 0; i <= m; ++i) {
    if (shift[i] == 0)
      shift[i] = j;
    if (i == j)
      j = bpos[j];
  }
}

// Boyer-Moore search using Bad Character + Good Suffix heuristics
vector<int> boyerMooreSearch(const string &text, const string &pattern,
                             long long &comparisons) {
  vector<int> matches;
  comparisons = 0;
  int n = text.size(), m = pattern.size();
  if (m == 0 || m > n)
    return matches;

  vector<int> badChar = buildBadChar(pattern);
  vector<int> shift, bpos;
  buildGoodSuffix(pattern, shift, bpos);

  int s = 0;
  while (s <= n - m) {
    int j = m - 1;
    while (j >= 0) {
      comparisons++;
      if (pattern[j] != text[s + j])
        break;
      j--;
    }
    if (j < 0) {
      matches.push_back(s);
      s += shift[0];
    } else {
      int bcShift = max(1, j - badChar[(unsigned char)text[s + j]]);
      int gsShift = shift[j + 1];
      s += max(bcShift, gsShift);
    }
  }
  return matches;
}

void runTestCase(const string &title, const string &text,
                 const string &pattern) {
  cout << "====================================================\n";
  cout << title << "\n";
  cout << "====================================================\n";
  cout << "Text    : \"" << text << "\" (len=" << text.size() << ")\n";
  cout << "Pattern : \"" << pattern << "\" (len=" << pattern.size() << ")\n";

  long long bmComp = 0, bfComp = 0;
  auto bmRes = boyerMooreSearch(text, pattern, bmComp);
  auto bfRes = bruteForceSearch(text, pattern, bfComp);

  cout << "Matches at indices : ";
  if (bmRes.empty())
    cout << "(none)";
  else
    for (int idx : bmRes)
      cout << idx << " ";
  cout << "\n";
  cout << "Boyer-Moore Comparisons : " << bmComp << "\n";
  cout << "Brute-Force Comparisons : " << bfComp << "\n";
  cout << "Results Match           : " << (bmRes == bfRes ? "PASS" : "FAIL")
       << "\n\n";
}

void runBenchmark() {
  cout << "=== Benchmark: Boyer-Moore vs Brute-Force ===\n";
  cout << setw(10) << "TextLen" << setw(18) << "BoyerMoore(ms)" << setw(18)
       << "BruteForce(ms)" << "\n";

  string pattern = "ALGORITHMS";
  for (int n : {10000, 50000, 100000, 250000, 500000}) {
    string text(n, 'A');
    for (int i = 0; i < n; i += 97)
      text[i] = 'B';
    if (n >= 20)
      text.replace(n - 15, pattern.size(), pattern);

    long long c1 = 0, c2 = 0;
    auto t1 = chrono::high_resolution_clock::now();
    auto r1 = boyerMooreSearch(text, pattern, c1);
    auto t2 = chrono::high_resolution_clock::now();
    auto r2 = bruteForceSearch(text, pattern, c2);
    auto t3 = chrono::high_resolution_clock::now();

    double msBM = chrono::duration<double, milli>(t2 - t1).count();
    double msBF = chrono::duration<double, milli>(t3 - t2).count();
    cout << setw(10) << n << setw(18) << fixed << setprecision(3) << msBM
         << setw(18) << fixed << setprecision(3) << msBF << "\n";
    (void)r1;
    (void)r2;
  }
}

int main(int argc, char *argv[]) {
  if (argc > 1 && string(argv[1]) == "--bench") {
    runBenchmark();
    return 0;
  }

  // Test Case 1: Normal text with multiple occurrences
  runTestCase("Test Case 1 (Normal): Multiple Occurrences",
              "ABAAABCDABCABCABAB", "ABC");

  // Test Case 2: Boundary pattern longer than text
  runTestCase("Test Case 2 (Boundary): Pattern Longer Than Text", "HELLO",
              "HELLOWORLD");

  // Test Case 3: Special repetitive prefix trap (worst-case for naive brute
  // force)
  runTestCase("Test Case 3 (Special): Repetitive Characters",
              "AAAAAAAAAAAAAAAAAAAB", "AAAAAB");

  return 0;
}
