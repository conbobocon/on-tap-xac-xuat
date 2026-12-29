# Ôn tập Xác suất thống kê UET.MAT1052

Trang tĩnh, không cần server hay bước build.

## Cấu trúc
- `index.html`: khung giao diện
- `css/styles.css`: giao diện, responsive, dark mode, in
- `js/app.js`: tìm kiếm, lọc, flashcard, quiz, tiến độ
- `data/lectures.js`: toàn bộ nội dung
- `404.html`, `.nojekyll`: dành cho GitHub Pages

## Chạy cục bộ
Mở trực tiếp `index.html`, hoặc chạy `python -m http.server 8000` rồi vào http://localhost:8000.

## Deploy
1. Đẩy toàn bộ file (kể cả `.nojekyll`) lên nhánh `main`, đặt ở thư mục gốc.
2. Vào Settings → Pages → Source: **Deploy from a branch** → `main` / `/ (root)` → Save.
3. Trang chạy tại `https://<username>.github.io/<ten-repo>/`.

## Thêm hoặc sửa bài
Sửa mảng `window.LECTURES` trong `data/lectures.js`. Mẫu một bài:

```js
{
  "week": 16,
  "title": "Tên bài",
  "status": "Ghi chú mức độ kiểm chứng",
  "tldr": ["Ý 1", "Ý 2"],
  "concepts": [{ "term": "Khái niệm", "def": "Định nghĩa" }],
  "formulas": ["a = b + c"],
  "trap": "Điểm dễ nhầm",
  "example": "Ví dụ",
  "sections": [{ "title": "Lưu ý", "items": ["..."] }],
  "quiz": [{ "q": "Câu hỏi?", "answer": "Đúng", "wrong": ["Sai 1", "Sai 2"], "explain": "Vì sao" }]
}
```
- `week` không được trùng. Mỗi câu quiz có đúng 2 phương án sai.
- Khái niệm và câu quiz đầu tiên tự thành flashcard.
- Nội dung được chèn dạng HTML: viết `&lt;` thay cho `<` nếu ngay sau nó là chữ cái. Công thức không chứa dấu `"`.
- Mục **Công thức** tự gom trường `formulas` của mọi bài.
- Trường `symbols` là chú thích ký hiệu: `[["b₀", "hệ số chặn"]]`.
