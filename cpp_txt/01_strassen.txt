/**
 * Lab 1(a): Strassen's Matrix Multiplication vs Conventional Multiplication
 * Course: Design and Analysis of Algorithms Lab (Semester III)
 *
 * Compile: g++ -O2 -std=c++17 cpp/01_strassen.cpp -o strassen
 * Run test cases: ./strassen
 * Run benchmark:  ./strassen --bench
 */

#include <chrono>
#include <iomanip>
#include <iostream>
#include <random>
#include <string>
#include <vector>

using namespace std;
using Matrix = vector<vector<long long>>;

// Print a matrix neatly
void printMatrix(const Matrix &M, const string &label) {
  cout << label << " (" << M.size() << "x" << (M.empty() ? 0 : M[0].size())
       << "):\n";
  for (const auto &row : M) {
    cout << "  [ ";
    for (long long val : row) {
      cout << setw(4) << val << " ";
    }
    cout << "]\n";
  }
}

// Check if two matrices are identical
bool matricesEqual(const Matrix &A, const Matrix &B) {
  if (A.size() != B.size())
    return false;
  for (size_t i = 0; i < A.size(); ++i) {
    if (A[i] != B[i])
      return false;
  }
  return true;
}

// Conventional O(n^3) matrix multiplication
Matrix conventionalMultiply(const Matrix &A, const Matrix &B) {
  int n = A.size();
  Matrix C(n, vector<long long>(n, 0));
  for (int i = 0; i < n; ++i) {
    for (int k = 0; k < n; ++k) {
      long long aik = A[i][k];
      for (int j = 0; j < n; ++j) {
        C[i][j] += aik * B[k][j];
      }
    }
  }
  return C;
}

// Matrix addition: C = A + B
Matrix addMatrix(const Matrix &A, const Matrix &B) {
  int n = A.size();
  Matrix C(n, vector<long long>(n));
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      C[i][j] = A[i][j] + B[i][j];
  return C;
}

// Matrix subtraction: C = A - B
Matrix subMatrix(const Matrix &A, const Matrix &B) {
  int n = A.size();
  Matrix C(n, vector<long long>(n));
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      C[i][j] = A[i][j] - B[i][j];
  return C;
}

// Recursive Strassen's algorithm (assumes n is a power of 2)
Matrix strassenRecursive(const Matrix &A, const Matrix &B,
                         int leafThreshold = 32) {
  int n = A.size();
  if (n <= leafThreshold) {
    return conventionalMultiply(A, B);
  }

  int k = n / 2;
  Matrix A11(k, vector<long long>(k)), A12(k, vector<long long>(k)),
      A21(k, vector<long long>(k)), A22(k, vector<long long>(k));
  Matrix B11(k, vector<long long>(k)), B12(k, vector<long long>(k)),
      B21(k, vector<long long>(k)), B22(k, vector<long long>(k));

  // Partition A and B into k x k submatrices
  for (int i = 0; i < k; ++i) {
    for (int j = 0; j < k; ++j) {
      A11[i][j] = A[i][j];
      A12[i][j] = A[i][j + k];
      A21[i][j] = A[i + k][j];
      A22[i][j] = A[i + k][j + k];

      B11[i][j] = B[i][j];
      B12[i][j] = B[i][j + k];
      B21[i][j] = B[i + k][j];
      B22[i][j] = B[i + k][j + k];
    }
  }

  // 7 Strassen products (M1..M7)
  Matrix M1 = strassenRecursive(addMatrix(A11, A22), addMatrix(B11, B22),
                                leafThreshold);
  Matrix M2 = strassenRecursive(addMatrix(A21, A22), B11, leafThreshold);
  Matrix M3 = strassenRecursive(A11, subMatrix(B12, B22), leafThreshold);
  Matrix M4 = strassenRecursive(A22, subMatrix(B21, B11), leafThreshold);
  Matrix M5 = strassenRecursive(addMatrix(A11, A12), B22, leafThreshold);
  Matrix M6 = strassenRecursive(subMatrix(A21, A11), addMatrix(B11, B12),
                                leafThreshold);
  Matrix M7 = strassenRecursive(subMatrix(A12, A22), addMatrix(B21, B22),
                                leafThreshold);

  // Combine into result quadrants
  Matrix C11 = addMatrix(subMatrix(addMatrix(M1, M4), M5), M7);
  Matrix C12 = addMatrix(M3, M5);
  Matrix C21 = addMatrix(M2, M4);
  Matrix C22 = addMatrix(subMatrix(addMatrix(M1, M3), M2), M6);

  Matrix C(n, vector<long long>(n));
  for (int i = 0; i < k; ++i) {
    for (int j = 0; j < k; ++j) {
      C[i][j] = C11[i][j];
      C[i][j + k] = C12[i][j];
      C[i + k][j] = C21[i][j];
      C[i + k][j + k] = C22[i][j];
    }
  }
  return C;
}

// Wrapper that pads arbitrary n x n matrices to the next power of 2
Matrix strassenMultiply(const Matrix &A, const Matrix &B,
                        int leafThreshold = 1) {
  int n = A.size();
  if (n == 0)
    return {};
  int m = 1;
  while (m < n)
    m *= 2;

  if (m == n) {
    return strassenRecursive(A, B, leafThreshold);
  }

  Matrix Ap(m, vector<long long>(m, 0));
  Matrix Bp(m, vector<long long>(m, 0));
  for (int i = 0; i < n; ++i) {
    for (int j = 0; j < n; ++j) {
      Ap[i][j] = A[i][j];
      Bp[i][j] = B[i][j];
    }
  }

  Matrix Cp = strassenRecursive(Ap, Bp, leafThreshold);
  Matrix C(n, vector<long long>(n));
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      C[i][j] = Cp[i][j];
  return C;
}

void runTestCase(const string &title, const Matrix &A, const Matrix &B) {
  cout << "====================================================\n";
  cout << title << "\n";
  cout << "====================================================\n";
  printMatrix(A, "Matrix A");
  printMatrix(B, "Matrix B");

  Matrix C_conv = conventionalMultiply(A, B);
  Matrix C_stra = strassenMultiply(A, B, 1);

  printMatrix(C_stra, "Result (Strassen)");
  cout << "Matches Conventional O(n^3): "
       << (matricesEqual(C_conv, C_stra) ? "PASS" : "FAIL") << "\n\n";
}

void runBenchmark() {
  cout << "=== Benchmark: Strassen (leaf=32) vs Conventional ===\n";
  cout << setw(8) << "N" << setw(18) << "Conventional(ms)" << setw(18)
       << "Strassen(ms)" << "\n";
  mt19937_64 rng(42);
  uniform_int_distribution<long long> dist(-10, 10);

  for (int n : {32, 64, 128, 256, 512}) {
    Matrix A(n, vector<long long>(n)), B(n, vector<long long>(n));
    for (int i = 0; i < n; ++i)
      for (int j = 0; j < n; ++j) {
        A[i][j] = dist(rng);
        B[i][j] = dist(rng);
      }

    auto t1 = chrono::high_resolution_clock::now();
    Matrix C1 = conventionalMultiply(A, B);
    auto t2 = chrono::high_resolution_clock::now();
    Matrix C2 = strassenMultiply(A, B, 32);
    auto t3 = chrono::high_resolution_clock::now();

    double msConv = chrono::duration<double, milli>(t2 - t1).count();
    double msStra = chrono::duration<double, milli>(t3 - t2).count();
    cout << setw(8) << n << setw(18) << fixed << setprecision(3) << msConv
         << setw(18) << fixed << setprecision(3) << msStra << "\n";
    if (!matricesEqual(C1, C2))
      cerr << "Mismatch at n=" << n << "!\n";
  }
}

int main(int argc, char *argv[]) {
  if (argc > 1 && string(argv[1]) == "--bench") {
    runBenchmark();
    return 0;
  }

  // Test Case 1: Normal 4x4 matrix
  Matrix A1 = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 1, 2, 3}, {4, 5, 6, 7}};
  Matrix B1 = {{7, 6, 5, 4}, {3, 2, 1, 9}, {8, 7, 6, 5}, {4, 3, 2, 1}};
  runTestCase("Test Case 1 (Normal): 4x4 Matrices", A1, B1);

  // Test Case 2: Boundary 1x1 matrix
  Matrix A2 = {{7}};
  Matrix B2 = {{-3}};
  runTestCase("Test Case 2 (Boundary): 1x1 Base Case", A2, B2);

  // Test Case 3: Special non-power-of-2 (3x3 with negative & zero entries)
  Matrix A3 = {{2, -1, 0}, {0, 3, 4}, {-2, 5, 1}};
  Matrix B3 = {{1, 0, -2}, {4, 2, 1}, {0, -3, 5}};
  runTestCase("Test Case 3 (Special): 3x3 Non-Power-of-2 Padded", A3, B3);

  return 0;
}
