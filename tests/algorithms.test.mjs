import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { bfsViz } from '../src/algorithms/bfs.ts';
import { binarySearchViz } from '../src/algorithms/binarySearch.ts';
import { dfsViz } from '../src/algorithms/dfs.ts';
import { dijkstraViz } from '../src/algorithms/dijkstra.ts';
import { dpGridViz } from '../src/algorithms/dpGrid.ts';
import { euclidViz } from '../src/algorithms/euclid.ts';
import { fastPowViz } from '../src/algorithms/fastPow.ts';
import { queensViz } from '../src/algorithms/queens.ts';
import { recTreeViz } from '../src/algorithms/recursionTree.ts';
import { sieveViz } from '../src/algorithms/sieve.ts';

function finalState(viz, input) {
  return viz.build(input).at(-1).state;
}

function neighbours(rows, [r, c]) {
  return [[r - 1, c], [r, c + 1], [r + 1, c], [r, c - 1]].filter(
    ([nr, nc]) => rows[nr]?.[nc] === '.',
  );
}

const MAZE = bfsViz.defaultInput.rows;

const WALLED = ['.#.', '.##', '...'];

const OPEN = ['....', '....', '....'];

describe('Yêu cầu chung của mọi mô phỏng', () => {
  const all = [
    bfsViz, binarySearchViz, dfsViz, dijkstraViz, dpGridViz,
    euclidViz, fastPowViz, queensViz, recTreeViz, sieveViz,
  ];

  test('không có hai mô phỏng trùng slug', () => {
    assert.equal(new Set(all.map((viz) => viz.slug)).size, all.length);
  });

  for (const viz of all) {
    test(`${viz.slug}: mỗi frame có đủ lời giải thích và dòng pseudocode hợp lệ`, () => {
      const frames = viz.build(viz.defaultInput);
      assert.ok(frames.length >= 2, 'cần ít nhất frame đầu và frame cuối');

      frames.forEach((frame, i) => {
        for (const locale of ['vi', 'en']) {
          const text = frame.explain[locale];
          assert.ok(text.trim().length > 0, `frame ${i} thiếu lời giải thích (${locale})`);
          assert.doesNotMatch(text, /undefined|NaN|null/, `frame ${i} (${locale})`);
          if (frame.line !== undefined) {
            assert.ok(
              viz.pseudocode[frame.line]?.[locale].trim(),
              `frame ${i} tô sáng dòng ${frame.line}, nhưng dòng đó trống hoặc không tồn tại`,
            );
          }
        }
      });
    });

    test(`${viz.slug}: chạy lại cho cùng kết quả và không làm thay đổi input`, () => {
      const input = structuredClone(viz.defaultInput);
      const first = structuredClone(viz.build(input));
      const second = viz.build(input);
      assert.deepEqual(input, viz.defaultInput);
      assert.deepEqual(second, first);
    });
  }
});

describe('Euclid: ước chung lớn nhất', () => {
  function slowGcd(a, b) {
    for (let d = Math.min(a, b); d > 1; d -= 1) {
      if (a % d === 0 && b % d === 0) return d;
    }
    return 1;
  }

  test('ví dụ mặc định: ƯCLN(252, 105) = 21', () => {
    assert.equal(finalState(euclidViz, { a: 252, b: 105 }).gcd, 21);
  });

  test('đúng với mọi cặp số từ 1 đến 40, kể cả khi a < b', () => {
    for (let a = 1; a <= 40; a += 1) {
      for (let b = 1; b <= 40; b += 1) {
        assert.equal(finalState(euclidViz, { a, b }).gcd, slowGcd(a, b), `ƯCLN(${a}, ${b})`);
      }
    }
  });

  test('mỗi dòng là một phép chia có dư đúng: a = b × q + r và 0 ≤ r < b', () => {
    for (const { a, b, q, r } of finalState(euclidViz, { a: 99999, b: 70707 }).rows) {
      assert.equal(a, b * q + r);
      assert.ok(r >= 0 && r < b);
    }
  });

  test('khi một số bằng 0, ƯCLN là số còn lại', () => {
    assert.equal(finalState(euclidViz, { a: 7, b: 0 }).gcd, 7);
    assert.equal(finalState(euclidViz, { a: 0, b: 7 }).gcd, 7);
  });
});

describe('Lũy thừa nhanh theo modulo', () => {
  const slowPow = (a, n, m) => Number(BigInt(a) ** BigInt(n) % BigInt(m));

  test('đúng với ba bài có trong danh sách chọn trên web', () => {
    assert.equal(finalState(fastPowViz, { a: 3, n: 13, m: 100 }).result, 23);
    assert.equal(finalState(fastPowViz, { a: 2, n: 25, m: 1000 }).result, 432);
    assert.equal(finalState(fastPowViz, { a: 7, n: 100, m: 10 }).result, 1);
  });

  test('đúng với nhiều bộ (a, n, m) khác nhau, kể cả n = 0', () => {
    for (let a = 0; a <= 12; a += 1) {
      for (let n = 0; n <= 20; n += 1) {
        for (const m of [2, 7, 10, 97]) {
          assert.equal(
            finalState(fastPowViz, { a, n, m }).result,
            slowPow(a, n, m),
            `${a}^${n} mod ${m}`,
          );
        }
      }
    }
  });

  test('số phép nhân ít hơn hẳn so với nhân lần lượt', () => {
    assert.equal(finalState(fastPowViz, { a: 7, n: 100, m: 10 }).mults, 9);
  });
});

describe('Sàng Eratosthenes', () => {
  function slowIsPrime(k) {
    for (let d = 2; d < k; d += 1) if (k % d === 0) return false;
    return k >= 2;
  }

  test('các số nguyên tố đến 30', () => {
    assert.deepEqual(
      finalState(sieveViz, { n: 30 }).primes,
      [2, 3, 5, 7, 11, 13, 17, 19, 23, 29],
    );
  });

  test('đúng với mọi n từ 2 đến 130', () => {
    for (let n = 2; n <= 130; n += 1) {
      const expected = Array.from({ length: n + 1 }, (_, k) => k).filter(slowIsPrime);
      assert.deepEqual(finalState(sieveViz, { n }).primes, expected, `n = ${n}`);
    }
  });

  test('mỗi hợp số bị gạch đúng một lần, bởi thừa số nguyên tố nhỏ nhất của nó', () => {
    const struck = sieveViz.build({ n: 100 }).map((f) => f.state).filter((s) => s.striking !== null);
    for (const { striking, prime } of struck) {
      let smallest = 2;
      while (striking % smallest !== 0) smallest += 1;
      assert.equal(prime, smallest, `số ${striking}`);
    }
    assert.equal(struck.length, 74);
    assert.equal(new Set(struck.map((s) => s.striking)).size, 74);
  });
});

describe('Tìm kiếm nhị phân', () => {
  const { values } = binarySearchViz.defaultInput;

  test('tìm thấy mọi phần tử có trong dãy, đúng vị trí', () => {
    values.forEach((target, i) => {
      assert.equal(finalState(binarySearchViz, { values, target }).foundAt, i, `tìm ${target}`);
    });
  });

  test('báo không tìm thấy với mọi số không có trong dãy', () => {
    for (let target = 0; target <= 75; target += 1) {
      if (values.includes(target)) continue;
      const state = finalState(binarySearchViz, { values, target });
      assert.equal(state.foundAt, null, `tìm ${target}`);
      assert.equal(state.finished, true);
    }
  });

  test('dãy rỗng, dãy một phần tử và dãy chưa sắp xếp', () => {
    assert.equal(finalState(binarySearchViz, { values: [], target: 5 }).foundAt, null);
    assert.equal(finalState(binarySearchViz, { values: [5], target: 5 }).foundAt, 0);
    assert.equal(finalState(binarySearchViz, { values: [9, 1, 5], target: 9 }).foundAt, 2);
  });

  test('với 13 phần tử, không bao giờ cần quá 4 phép so sánh', () => {
    for (let target = 0; target <= 75; target += 1) {
      const looks = binarySearchViz.build({ values, target }).filter((f) => f.line === 2).length;
      assert.ok(looks <= 4, `tìm ${target} mất ${looks} lần`);
    }
  });
});

describe('BFS: khoảng cách theo số bước', () => {
  function slowDistances(rows, [sr, sc]) {
    const dist = rows.map((row) => Array(row.length).fill(Infinity));
    dist[sr][sc] = 0;
    let changed = true;
    while (changed) {
      changed = false;
      rows.forEach((row, r) => {
        [...row].forEach((ch, c) => {
          if (ch === '#') return;
          for (const [nr, nc] of neighbours(rows, [r, c])) {
            if (dist[nr][nc] + 1 < dist[r][c]) {
              dist[r][c] = dist[nr][nc] + 1;
              changed = true;
            }
          }
        });
      });
    }
    return dist.map((row) => row.map((d) => (d === Infinity ? null : d)));
  }

  for (const [name, rows] of Object.entries({ 'mê cung trên web': MAZE, 'có ô bị chắn': WALLED, 'phòng trống': OPEN })) {
    test(`mọi khoảng cách đều đúng: ${name}`, () => {
      const state = finalState(bfsViz, { rows, start: [0, 0], goal: null });
      assert.deepEqual(state.dist, slowDistances(rows, [0, 0]));
    });
  }

  for (const [name, input] of Object.entries({
    'mê cung trên web': bfsViz.defaultInput,
    'phòng trống': { rows: OPEN, start: [0, 0], goal: [2, 3] },
  })) {
    test(`đường đi liền mạch, không xuyên tường và ngắn nhất: ${name}`, () => {
      const { path, dist } = finalState(bfsViz, input);
      const [gr, gc] = input.goal;
      assert.deepEqual(path[0], input.start);
      assert.deepEqual(path.at(-1), input.goal);
      assert.equal(path.length - 1, dist[gr][gc]);
      for (let i = 1; i < path.length; i += 1) {
        const isStep = neighbours(input.rows, path[i - 1]).some(
          ([r, c]) => r === path[i][0] && c === path[i][1],
        );
        assert.ok(isStep, `bước ${i} không đi sang ô kề`);
      }
    });
  }

  test('không có đường tới đích thì đường đi rỗng', () => {
    const state = finalState(bfsViz, { rows: WALLED, start: [0, 0], goal: [0, 2] });
    assert.deepEqual(state.path, []);
    assert.equal(state.finished, true);
  });
});

describe('DFS: thứ tự thăm', () => {
  function recursiveOrder(rows, start) {
    const order = rows.map((row) => Array(row.length).fill(null));
    let counter = 0;
    const visit = ([r, c]) => {
      if (order[r][c] !== null) return;
      counter += 1;
      order[r][c] = counter;
      neighbours(rows, [r, c]).reverse().forEach(visit);
    };
    visit(start);
    return order;
  }

  for (const [name, rows] of Object.entries({ 'mê cung trên web': MAZE, 'có ô bị chắn': WALLED, 'phòng trống': OPEN })) {
    test(`trùng với DFS viết bằng đệ quy: ${name}`, () => {
      const state = finalState(dfsViz, { rows, start: [0, 0] });
      assert.deepEqual(state.order, recursiveOrder(rows, [0, 0]));
    });
  }

  test('DFS và BFS dùng cùng một mê cung, đúng như lời giải thích trên web', () => {
    assert.deepEqual(dfsViz.defaultInput.rows, bfsViz.defaultInput.rows);
    assert.deepEqual(dfsViz.defaultInput.start, bfsViz.defaultInput.start);
  });
});

describe('Dijkstra: đường đi ngắn nhất', () => {
  function allDistances(nodes, edges) {
    const ids = nodes.map((n) => n.id);
    const d = Object.fromEntries(
      ids.map((i) => [i, Object.fromEntries(ids.map((j) => [j, i === j ? 0 : Infinity]))]),
    );
    for (const { a, b, w } of edges) {
      d[a][b] = Math.min(d[a][b], w);
      d[b][a] = Math.min(d[b][a], w);
    }
    for (const k of ids) for (const i of ids) for (const j of ids) {
      d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
    }
    return d;
  }

  const { nodes, edges } = dijkstraViz.defaultInput;

  test('ví dụ mặc định: từ A tới F dài 13', () => {
    const state = finalState(dijkstraViz, dijkstraViz.defaultInput);
    assert.equal(state.dist.F, 13);
    assert.deepEqual(state.path, ['A', 'C', 'B', 'D', 'E', 'F']);
  });

  test('khoảng cách và đường đi đúng với mọi cặp đỉnh', () => {
    const expected = allDistances(nodes, edges);
    for (const { id: start } of nodes) {
      for (const { id: goal } of nodes) {
        const { dist, path } = finalState(dijkstraViz, { nodes, edges, start, goal });
        assert.deepEqual(dist, expected[start], `xuất phát từ ${start}`);

        assert.equal(path[0], start);
        assert.equal(path.at(-1), goal);
        let total = 0;
        for (let i = 1; i < path.length; i += 1) {
          const edge = edges.find(
            ({ a, b }) =>
              (a === path[i - 1] && b === path[i]) || (b === path[i - 1] && a === path[i]),
          );
          assert.ok(edge, `không có cạnh ${path[i - 1]}–${path[i]}`);
          total += edge.w;
        }
        assert.equal(total, expected[start][goal], `${start} tới ${goal}`);
      }
    }
  });
});

describe('Quy hoạch động: đếm đường đi trên lưới', () => {
  function countPaths(rows, r = 0, c = 0) {
    if (rows[r]?.[c] !== '.') return 0;
    if (r === rows.length - 1 && c === rows[0].length - 1) return 1;
    return countPaths(rows, r + 1, c) + countPaths(rows, r, c + 1);
  }

  const answer = (rows) => finalState(dpGridViz, { rows }).table.at(-1).at(-1);

  test('lưới trống 3×3 có 6 đường, bằng tổ hợp chập 2 của 4', () => {
    assert.equal(answer(['...', '...', '...']), 6);
  });

  for (const [name, rows] of Object.entries({
    'lưới trên web': dpGridViz.defaultInput.rows,
    'có tường': ['....', '.#..', '...#', '#...'],
    'bị chặn hoàn toàn': ['.#', '#.'],
    'ô xuất phát bị chặn': ['#.', '..'],
    'một ô duy nhất': ['.'],
  })) {
    test(`trùng với cách đếm từng đường: ${name}`, () => {
      assert.equal(answer(rows), countPaths(rows));
    });
  }
});

describe('Quay lui: N quân hậu', () => {
  for (const [n, expected] of [[1, 1], [2, 0], [3, 0], [4, 2], [5, 10], [6, 4]]) {
    test(`bàn ${n}×${n} có ${expected} nghiệm`, () => {
      assert.equal(finalState(queensViz, { n }).solutions, expected);
    });
  }

  test('không bao giờ có hai quân đã đặt ăn nhau', () => {
    for (const { state } of queensViz.build({ n: 6 })) {
      state.rows.forEach((r1, c1) => {
        state.rows.slice(0, c1).forEach((r2, c2) => {
          assert.notEqual(r1, r2, 'cùng hàng');
          assert.notEqual(Math.abs(r1 - r2), c1 - c2, 'cùng đường chéo');
        });
      });
    }
  });
});

describe('Cây đệ quy Fibonacci', () => {
  const FIB = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55];

  const answer = (state) => state.nodes.find((node) => node.parent === null).value;

  test('fib(0) đến fib(10) đúng, dù bật hay tắt bảng ghi nhớ', () => {
    FIB.forEach((expected, n) => {
      for (const memo of [false, true]) {
        assert.equal(answer(finalState(recTreeViz, { n, memo })), expected, `fib(${n}), memo = ${memo}`);
      }
    });
  });

  test('không ghi nhớ: số lời gọi là 2 × fib(n + 1) − 1', () => {
    for (let n = 0; n <= 9; n += 1) {
      const { calls, cacheHits } = finalState(recTreeViz, { n, memo: false });
      assert.equal(calls, 2 * FIB[n + 1] - 1, `n = ${n}`);
      assert.equal(cacheHits, 0);
    }
  });

  test('có ghi nhớ: chỉ còn 2n − 1 lời gọi', () => {
    for (let n = 1; n <= 10; n += 1) {
      assert.equal(finalState(recTreeViz, { n, memo: true }).calls, 2 * n - 1, `n = ${n}`);
    }
  });
});
