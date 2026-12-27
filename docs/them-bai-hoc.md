# Thêm hoặc sửa một bài học

Bạn không cần biết React để làm việc này. Chủ yếu là soạn thảo văn bản. Riêng khi thêm bài mới, bạn cần chép thêm một đoạn khai báo ngắn vào một file code, theo mẫu có sẵn bên dưới.

Website hiện có đủ 20 bài, mỗi bài có bản tiếng Việt (`vi.mdx`) và bản tiếng Anh (`en.mdx`).

## Sửa một bài đã có

1. Mở `content/lessons/<slug>/vi.mdx`. `<slug>` là tên thư mục của bài, ví dụ `04-phep-chia-co-du`.
2. Sửa như sửa file văn bản thường.
3. Nếu thay đổi ảnh hưởng tới nội dung, sửa cả `en.mdx` trong cùng thư mục để hai bản khớp nhau.
4. Lưu lại. Nếu đang sửa trên GitHub thì bấm **Commit changes**. Website tự cập nhật sau khoảng một đến hai phút.

**Muốn đổi tên bài** thì sửa trong `src/lib/curriculum.ts`. Dòng `title` ở đầu file `.mdx` chỉ để người soạn dễ nhận ra bài, website không đọc dòng đó.

## Thêm một bài mới

Ví dụ dưới đây thêm bài 21 về dãy con tăng dài nhất. Hãy thay tên và nội dung bằng bài của bạn.

### Bước 1. Khai báo bài trong `src/lib/curriculum.ts`

Website chỉ hiển thị những bài có trong danh sách `LESSONS` của file này. Tìm bài cuối cùng (bài 20), rồi dán đoạn sau vào ngay dưới nó, phía trên dòng `];`:

```ts
  {
    slug: '21-day-con-tang-dai-nhat', number: 21, chapter: 5, minutes: 15,
    title: { vi: 'Dãy con tăng dài nhất', en: 'Longest increasing subsequence' },
    mathIdea: { vi: 'Quan hệ thứ tự trên dãy số', en: 'Order relations on a sequence' },
    algorithm: { vi: 'Quy hoạch động trên dãy', en: 'Dynamic programming on a sequence' },
  },
```

| Trường | Ý nghĩa |
| --- | --- |
| `slug` | Tên thư mục của bài, cũng là phần cuối của địa chỉ trang. Viết không dấu, chữ thường, nối bằng dấu gạch ngang, không trùng bài khác |
| `number` | Số thứ tự của bài |
| `chapter` | Số của chương, từ 1 đến 5 (xem bảng dưới) |
| `minutes` | Số phút đọc ước tính |
| `title` | Tên bài hiển thị trên website |
| `mathIdea` | Ý tưởng Toán, nằm bên trái sơ đồ cầu nối |
| `algorithm` | Thuật toán tương ứng, nằm bên phải sơ đồ cầu nối |

Một số bài có thêm trường `viz` ghi tên mô phỏng đi kèm. Trường này không bắt buộc và không tự chèn mô phỏng vào bài. Muốn mô phỏng hiện ra, bạn phải nhúng nó trong file `.mdx` (xem mục [Mô phỏng](#mô-phỏng)).

| Chương | Tên |
| --- | --- |
| 1 | Nền tảng tư duy thuật toán |
| 2 | Số học và modular arithmetic |
| 3 | Lý thuyết đồ thị |
| 4 | Đệ quy và tìm kiếm |
| 5 | Greedy và quy hoạch động |

Nếu tên bài có dấu nháy đơn, ví dụ `Dijkstra's algorithm`, hãy bao cả cụm bằng dấu nháy kép: `"Dijkstra's algorithm"`.

### Bước 2. Tạo file nội dung

Tạo file `content/lessons/21-day-con-tang-dai-nhat/vi.mdx`. Tên thư mục phải giống hệt `slug` ở bước 1.

Trên GitHub: mở thư mục `content/lessons`, bấm **Add file**, chọn **Create new file**, rồi gõ `21-day-con-tang-dai-nhat/vi.mdx` vào ô tên file. Khi bạn gõ dấu `/`, GitHub tự tạo thư mục.

### Bước 3. Viết theo đúng sáu mục

Dán khung này vào `vi.mdx` rồi điền nội dung:

````mdx
---
title: Tên bài học
---

## 1. Bài toán mở đầu

> Một câu hỏi Toán quen thuộc, đặt sau dấu > để hiển thị thành khung trích dẫn.

Vài câu dẫn dắt.

## 2. Ý tưởng Toán

Phân tích quy luật, quy nạp, bất biến hoặc cấu trúc tổ hợp.

## 3. Chuyển thành thuật toán

Cần lưu gì, mỗi bước làm gì, dừng khi nào.

## 4. Mô phỏng

<Viz name="dp-grid" />

## 5. Pseudocode và Python

```python
# code ở đây
```

## 6. Điều đáng nhớ

Một đoạn ngắn nói rõ bài này để lại điều gì.
````

Thay `dp-grid` bằng mô phỏng phù hợp với bài. Nếu chưa có mô phỏng nào phù hợp, bỏ dòng `<Viz ... />` và viết một câu dẫn tới mô phỏng gần nhất, như bài 4 đang làm.

### Bước 4. Viết bản tiếng Anh

Tạo file `en.mdx` trong cùng thư mục, cũng theo sáu mục trên. Nếu chưa kịp dịch, bạn có thể bổ sung sau: trang tiếng Anh sẽ tạm hiển thị bản tiếng Việt kèm một dòng thông báo.

### Bước 5. Cập nhật số lượng bài

Con số 20 được viết tay ở vài chỗ, không tự tăng. Sau khi thêm bài, hãy tìm số `20` và sửa những chỗ nói về số lượng bài, cả tiếng Việt lẫn tiếng Anh, trong các file sau:

- `src/i18n/dictionary.ts`
- `src/app/[locale]/page.tsx`
- `src/app/[locale]/map/page.tsx`
- `content/about.json`
- `README.md`

## Những thứ viết được trong file MDX

MDX là văn bản Markdown thông thường, có thêm vài thẻ đặc biệt như `<Note>` và `<Viz>`.

### Công thức Toán

Viết bằng LaTeX. Công thức nằm trong câu thì kẹp giữa hai dấu `$`, ví dụ `$\gcd(a,b)$`. Công thức đứng riêng một dòng thì kẹp giữa hai cặp `$$`, và để một dòng trống ở trên và ở dưới:

```
$$\gcd(a, b) = \gcd(b, r)$$
```

### Bảng

```
| Cột A | Cột B |
| --- | --- |
| nội dung | nội dung |
```

### Khung ghi chú

Dùng khi muốn nhấn mạnh một điểm dễ hiểu nhầm:

```mdx
<Note>
Nội dung ghi chú.
</Note>
```

### Mô phỏng

Nhúng bằng một dòng:

```mdx
<Viz name="bfs" />
```

Hiện có 10 mô phỏng. Chép đúng tên ở cột đầu, kể cả dấu gạch ngang:

| Tên dùng trong `name` | Nội dung | Đang dùng ở bài |
| --- | --- | --- |
| `euclid` | Thuật toán Euclid tìm ƯCLN | 5 |
| `fast-pow` | Lũy thừa nhanh theo modulo | 6 |
| `sieve` | Sàng Eratosthenes | 7 |
| `bfs` | Duyệt đồ thị theo chiều rộng | 10 |
| `dfs` | Duyệt đồ thị theo chiều sâu | 11 |
| `dijkstra` | Đường đi ngắn nhất Dijkstra | 12 |
| `recursion-tree` | Cây đệ quy | 14 |
| `queens` | Quay lui với bài toán xếp hậu | 15 |
| `binary-search` | Tìm kiếm nhị phân | 16 |
| `dp-grid` | Quy hoạch động trên lưới | 19 |

Nếu gõ sai tên, trang sẽ hiện một khung đỏ nhắc bạn, phần còn lại của bài vẫn bình thường.

Danh sách gốc nằm trong `VIZ_REGISTRY` ở `src/components/viz/index.tsx`. Cách tạo một mô phỏng hoàn toàn mới cần viết code, xem mục "How the simulations work" trong `README.md`.

### Liên kết tới bài khác

Nhớ ghi cả tiền tố ngôn ngữ: `/vi/` trong file `vi.mdx`, `/en/` trong file `en.mdx`.

```
[bài về BFS](/vi/lessons/10-bfs-va-khoang-cach/)
```

## Thêm bài tập

Bài tập nằm trong hai file: `content/exercises/mvp.json` (bài 1, 3, 5, 10, 16) và `content/exercises/full.json` (các bài còn lại). Bạn có thể thêm vào một trong hai file, hoặc tạo file `.json` mới trong cùng thư mục.

Mỗi file là một danh sách nằm trong cặp ngoặc vuông `[ ]`, các bài tập cách nhau bằng dấu phẩy. Mỗi bài tập có dạng:

```json
{
  "id": "L21-E1",
  "lesson": "21-day-con-tang-dai-nhat",
  "topic": "Quy hoạch động",
  "difficulty": "easy",
  "statement": { "vi": "...", "en": "..." },
  "hint": { "vi": "...", "en": "..." },
  "solution": { "vi": "...", "en": "..." }
}
```

- `id` gồm số bài học và số thứ tự bài tập, không được trùng. Ví dụ bài 4 đã có `L04-E1` đến `L04-E3` thì bài tập tiếp theo là `L04-E4`.
- `lesson` phải giống hệt `slug` của bài học.
- `topic` nên dùng một trong tám chủ đề có sẵn: `Nền tảng`, `Độ phức tạp`, `Số học`, `Đồ thị`, `Tìm kiếm`, `Đệ quy`, `Greedy`, `Quy hoạch động`. Nếu đặt chủ đề mới, hãy thêm tên tiếng Anh của nó vào `src/i18n/topics.ts`.
- `difficulty` chỉ nhận ba giá trị: `easy`, `medium`, `hard`.
- Điền đủ cả `vi` và `en`, vì phần bài tập không tự lấy bản tiếng Việt thay cho bản tiếng Anh.
- Viết công thức bằng chữ thường, ví dụ `a^2 + b^2`. Phần bài tập không hiển thị LaTeX.
- Muốn dùng dấu nháy kép bên trong nội dung thì viết `\"`.

Bài tập tự động xuất hiện ở hai chỗ: cuối trang bài học tương ứng, và trong kho bài tập chung có bộ lọc.

## Kiểm tra sau khi commit

Mở tab **Actions** trên GitHub và xem dòng **Deploy to GitHub Pages** mới nhất:

- **Tích xanh:** website đã cập nhật. Nếu chưa thấy thay đổi, hãy tải lại trang.
- **Dấu X đỏ:** có lỗi trong file vừa sửa. Website vẫn giữ nguyên bản cũ nên người đọc không bị ảnh hưởng. Bấm vào dòng đó để xem thông báo lỗi, sửa file rồi commit lại.

Nếu làm trên máy cá nhân, chạy `npm run build` trước khi commit để phát hiện lỗi sớm.

## Lỗi hay gặp

**Quên đóng thẻ.** Ví dụ viết `<Note>` mà thiếu `</Note>`, hoặc `<Viz name="bfs">` mà thiếu dấu `/`. Deploy sẽ báo X đỏ với dòng chữ `Expected a closing tag`.

**Dấu nhỏ hơn viết sát chữ hoặc số.** MDX hiểu `<` là chỗ bắt đầu một thẻ, nên `n<5` hay `n <= 5` viết thẳng trong câu sẽ gây X đỏ. Hãy đặt trong công thức: `$n < 5$`, `$n \le 5$`.

**Chữ trong ngoặc nhọn biến mất.** MDX hiểu `{` là chỗ bắt đầu một đoạn mã, nên `{1, 2, 3}` viết thẳng trong câu sẽ bị xoá khỏi trang mà không báo lỗi. Hãy viết tập hợp trong công thức, `$\{1, 2, 3\}$`, và viết code trong khối ba dấu backtick.

**Dấu nháy cong.** Khi chép từ Word, `"bfs"` có thể biến thành `“bfs”` và gây X đỏ. Hãy gõ lại dấu nháy thẳng.

**Công thức không hiện đúng.** Kiểm tra xem có đủ cặp dấu `$` không. Tên hàm phải có dấu gạch chéo ngược, `\gcd` chứ không phải `gcd`. Lệnh LaTeX gõ sai sẽ hiện thành chữ đỏ trên trang.

**Bài mới không xuất hiện.** Kiểm tra xem đã khai báo trong `src/lib/curriculum.ts` chưa. Nếu bài hiện trong danh sách nhưng ghi "Sắp có", tên thư mục chưa khớp với `slug`.

**Lỗi trong file bài tập.** Thường do thừa hoặc thiếu dấu phẩy giữa hai bài tập. Dấu phẩy sau bài tập cuối cùng trong danh sách cũng là lỗi.
