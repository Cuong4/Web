# Cẩm nang Tham chiếu Thiết kế & Kỹ thuật: Lucian Labs UX/UI Catalog

> **Nguồn tham chiếu gốc:** [Lucian Labs UX/UI Prompt Catalog](https://lucianlabs.dev/en/uxui-prompt/)  
> **Giấy phép & Nền tảng:** MIT License · 100% Pure HTML / CSS / Vanilla JS (Zero External Libraries)  
> **Định hướng thẩm mỹ dự án `WEB`:** Monochrome Apple Liquid Glass — *Sáng (Alabaster / Pearl)* & *Tối (Obsidian / Smoked Glass)*  
> **Phạm vi áp dụng:** Cụm giao diện **Cài đặt (`Settings UI`)** hiện tại và toàn bộ các phân khu mở rộng trên `#app-canvas` trong tương lai.

---

## Mục lục

1. [Tổng quan & Triết lý Tích hợp](#1-tổng-quan--triết-lý-tích-hợp)
2. [Quy mô & Kiến trúc Kho Mẫu (480 Mẫu · 4 Bộ · 27 Danh mục)](#2-quy-mô--kiến-trúc-kho-mẫu-480-mẫu--4-bộ--27-danh-mục)
3. [Hệ thống Design Tokens & Vật lý Chuyển động](#3-hệ-thống-design-tokens--vật-lý-chuyển-động)
4. [Phân tích Chuyên sâu 10 Thành phần Tiêu biểu](#4-phân-tích-chuyên-sâu-10-thành-phần-tiêu-biểu)
5. [Bản đồ Ứng dụng Thực tế cho Dự án `WEB`](#5-bản-đồ-ứng-dụng-thực-tế-cho-dự-án-web)
6. [Quy chuẩn Kỹ thuật & Checklist Kiểm định (QA Guardrails)](#6-quy-chuẩn-kỹ-thuật--checklist-kiểm-định-qa-guardrails)

---

## 1. Tổng quan & Triết lý Tích hợp

**Lucian Labs UX/UI Catalog** là thư viện gồm **480 thành phần giao diện tương tác trực tiếp (live interactive UI elements)** được xây dựng hoàn toàn bằng **HTML, CSS và JavaScript thuần**, không phụ thuộc bất kỳ framework hay thư viện bên ngoài nào, phát hành theo giấy phép mở **MIT**.

Sự tương đồng về triết lý kỹ thuật giúp kho mẫu này trở thành nguồn tham chiếu lý tưởng cho dự án `WEB`:

- **Kiến trúc Zero-Dependency & Dual-Protocol:** Hoạt động trơn tru trên cả giao thức `http://` lẫn mở tệp trực tiếp qua `file://`, đồng nhất tuyệt đối với cấu trúc `index.html` + `styles.css` + `app.js` hiện tại.
- **Ngôn ngữ Đơn sắc Tinh khiết (Strict Monochrome):** Hệ biến gốc (`--ux-*`) của Lucian Labs ưu tiên sắc độ trung tính, tương phản mực đen – nền sáng và kính mờ phân lớp, khớp tự nhiên với bảng màu **Alabaster / Pearl** (`data-theme="light"`) và **Obsidian / Smoked Glass** (`data-theme="dark"`).
- **Vật lý Tương tác Có Trọng lượng (Tactile & Optical Physics):** Mọi thành phần đều kết hợp phản hồi quang học (khúc xạ kính mờ, dải phản quang viền trên, vệt sáng theo con trỏ) với chuyển động cơ học bất đối xứng (nảy lò xo khi mở, hút gọn dứt khoát khi đóng).

---

## 2. Quy mô & Kiến trúc Kho Mẫu (480 Mẫu · 4 Bộ · 27 Danh mục)

### 2.1. Phân tầng 4 Bộ (4 Sets)

Toàn bộ 480 mẫu được đánh mã thứ tự từ `#001` đến `#480` và chia thành **4 bộ** theo cấp độ phức tạp:

| Bộ (Set) | Dải mã số | Số lượng | Trọng tâm kiến trúc | Vai trò trong dự án `WEB` |
| :--- | :---: | :---: | :--- | :--- |
| **Set 1** | `001–100` | 100 | **Core screen parts** — Thành phần hạt nhân của màn hình (nút bấm, ô nhập, tab, hộp thoại, bảng lệnh). | Nền tảng vi tương tác cho cụm `Settings UI`, nút công cụ, thanh chuyển đổi và hộp thoại hệ thống. |
| **Set 2** | `101–200` | 100 | **Standalone tools** — Công cụ độc lập & tiện ích tự thân (trình chọn, bộ tính, bảng điều khiển chuyên biệt). | Nguồn mẫu cho các widget nổi hoặc tiện ích cá nhân đặt trực tiếp trên `#app-canvas`. |
| **Set 3** | `201–400` | 200 | **Website sections & motion** — Phân khu trang web, thanh dock, bố cục cuộn, chữ chuyển động và tương tác con trỏ. | Khung tham chiếu khi phát triển thanh điều hướng nổi, khu vực trưng bày nội dung và hiệu ứng thị giác không gian. |
| **Set 4** | `401–480` | 80 | **Modern essentials & AI patterns** — Tương tác thế hệ mới, morphing surface, công tắc ngày–đêm vật lý, thẻ kính đa phương tiện & luồng AI. | Nguồn cảm hứng cao cấp để nâng tầm chất liệu Apple Liquid Glass và chuyển đổi hình thái liên tục (continuous morphing). |

### 2.2. Danh mục Đầy đủ 27 Nhóm Chức năng (Tổng cộng: 480 Mẫu)

| Nhóm hệ thống | Danh mục gốc (Category) | Số mẫu | Định hướng ứng dụng tiêu biểu |
| :--- | :--- | :---: | :--- |
| **Điều hướng & Khung màn hình** | `Navigation` | 23 | App dock phóng đại (`#208`), thanh điều hướng nổi, bảng cài đặt nhanh (`#289`). |
| | `Menus & Tabs` | 16 | Segmented pill tabs (`#039`), Command palette `⌘K` (`#046`), Morphing popover (`#475`). |
| | `App Screens` | 20 | Khung bố cục ứng dụng tối giản, cửa sổ đa nhiệm phân lớp. |
| | `Hero & Backgrounds` | 20 | Trường ánh sáng nền (ambient light field), mặt phẳng chiều sâu đơn sắc. |
| **Điều khiển & Nhập liệu** | `Buttons` | 18 | Nút Liquid Glass (`#001`), nút mũi tên từ tính (`#002`), menu giọt lỏng Gooey (`#460`). |
| | `Toggles & Pickers` | 19 | Công tắc Sáng–Tối Mặt trời/Mặt trăng (`#447`), thanh trượt vật lý, bộ chọn sắc độ. |
| | `Forms & Input` | 23 | Trường nhập liệu viền mảnh tinh tế, kiểm tra hợp lệ tức thời. |
| | `Inputs & Search` | 20 | Thanh tìm kiếm kính mờ, gợi ý tức thời, bộ lọc phím tắt. |
| | `Sign-in & Sign-up` | 17 | Luồng xác thực gọn nhẹ trong hộp thoại đồng tâm (concentric modal). |
| **Nội dung, Thẻ & Thương mại** | `Cards & Content` | 17 | Thẻ phát nhạc kính mờ (`#474`), thẻ thông tin có ánh sáng nền nhịp thở. |
| | `Sections & Content` | 24 | Khối nội dung biên tập phân tầng, bố cục lưới Bento đơn sắc. |
| | `Commerce & Pricing` | 24 | Bảng gói dịch vụ tối giản, công tắc chu kỳ thanh toán trượt mượt. |
| | `Social Proof` | 10 | Cụm trích dẫn, huy hiệu tín nhiệm tối giản không gây nhiễu thị giác. |
| | `Promos & Rewards` | 9 | Thẻ thông báo ưu đãi/thành tựu dạng kính phản quang tinh tế. |
| **Trạng thái & Phản hồi** | `Alerts & Feedback` | 14 | Toast nổi kiểu Dynamic Island / macOS HUD, thông báo không chặn luồng. |
| | `Loading & Progress` | 14 | Thanh tiến trình mảnh, hiệu ứng shimmer kính mờ đơn sắc. |
| | `Empty & Error States` | 7 | Trạng thái khung trống giàu thẩm mỹ, thông báo lỗi nhẹ nhàng kèm thao tác khôi phục. |
| **Chuyển động & Tương tác Thị giác** | `Text Motion` | 18 | Chữ trượt theo mặt nạ (masked line slide), chuyển đổi nhãn trạng thái mượt. |
| | `Scroll Motion` | 17 | Thị sai chiều sâu nhẹ (subtle parallax), ghim phân đoạn khi cuộn. |
| | `Cursor & Hover` | 8 | Lực hút từ tính (magnetic pull), vệt phản quang bám tọa độ con trỏ. |
| | `Data Motion` | 18 | Bộ đếm số mượt, chuyển cảnh biểu đồ và chỉ số thời gian thực. |
| **Dữ liệu, Quy trình & Công cụ Thiết kế** | `Widgets & Charts` | 8 | Widget mặt bàn tối giản, biểu đồ đường/cột sắc xám – trắng – đen. |
| | `Analytics & Data` | 25 | Bảng chỉ số trực quan, thẻ KPI phân cấp độ đậm nhạt của mực (`ink`). |
| | `Workflow & Systems` | 25 | Sơ đồ nút (node flow), bảng trạng thái tiến trình và tự động hóa. |
| | `Document & Data Editing` | 25 | Trình soạn thảo inline, thanh công cụ ngữ cảnh nổi, bảng dữ liệu. |
| | `Layout/Schedule & Design` | 25 | Lịch biểu, dòng thời gian (timeline), thước căn chỉnh không gian. |
| | `Site Builder Tools` | 16 | Thanh thuộc tính trực quan, bộ chỉnh sửa thông số giao diện trực tiếp. |

---

## 3. Hệ thống Design Tokens & Vật lý Chuyển động

### 3.1. Bảng Ánh xạ Token (`Lucian Labs --ux-*` ↔ `WEB styles.css`)

Lucian Labs định nghĩa 13 biến bề mặt, mực và kính cốt lõi. Khi chuyển thể bất kỳ mẫu nào từ kho Lucian Labs vào dự án `WEB`, đội ngũ cần ánh xạ sang hệ biến trong `styles.css` theo bảng chuẩn dưới đây để bảo toàn tuyệt đối chất liệu **Monochrome Apple Liquid Glass**:

| Token gốc Lucian Labs | Vai trò ngữ nghĩa | Ánh xạ trong `styles.css` (`WEB`) | Giá trị Sáng (`light` — Alabaster/Pearl) | Giá trị Tối (`dark` — Obsidian/Smoked) |
| :--- | :--- | :--- | :--- | :--- |
| `--ux-page` | Nền không gian chính | `--canvas-base` | `#F7F7F9` (+ radial `#FFFFFF`) | `#09090B` (+ radial `#131317`) |
| `--ux-surface` | Bề mặt thẻ / cửa sổ cấp 1 | `--panel-bg` | `rgba(255, 255, 255, 0.72)` | `rgba(20, 20, 24, 0.72)` |
| `--ux-surface-2` | Bề mặt lồng bên trong (row/group) | `--row-bg` | `rgba(17, 17, 19, 0.032)` | `rgba(255, 255, 255, 0.038)` |
| `--ux-surface-3` | Rãnh điều khiển / bề mặt cấp 3 | `--seg-bg` / `--btn-bg` | `rgba(17, 17, 19, 0.055)` | `rgba(0, 0, 0, 0.34)` |
| `--ux-ink` | Chữ & biểu tượng chính | `--text-primary` | `#111113` | `#F5F5F7` |
| `--ux-ink-2` | Chữ phụ / mô tả trạng thái | `--text-secondary` | `rgba(17, 17, 19, 0.56)` | `rgba(245, 245, 247, 0.56)` |
| `--ux-ink-3` | Chữ mờ / trạng thái trung gian | `--text-hover-muted` *(hoặc 36% alpha)* | `rgba(17, 17, 19, 0.38)` | `rgba(245, 245, 247, 0.38)` |
| `--ux-line` | Đường viền mảnh tiêu chuẩn | `--row-border` / `--panel-border` | `rgba(17, 17, 19, 0.08)` | `rgba(255, 255, 255, 0.12)` |
| `--ux-line-2` | Đường viền nhấn / khi hover | `--btn-border-hover` | `rgba(17, 17, 19, 0.14)` | `rgba(255, 255, 255, 0.20)` |
| `--ux-glass` | Lớp phủ kính mờ (frosted fill) | `--btn-bg` / `--panel-bg` | `rgba(255, 255, 255, 0.76)` | `rgba(28, 28, 33, 0.72)` |
| `--ux-glass-line` | Viền khúc xạ mép kính (`1px`) | `--btn-border` / `inset 0 1px` | `rgba(17, 17, 19, 0.085)` | `rgba(255, 255, 255, 0.12)` |
| `--ux-shadow` | Đổ bóng nổi cho nút & con trượt | `--btn-shadow` / `--thumb-shadow` | Đa lớp + `inset 0 1px 0.5px #FFF` | Đa lớp + `inset 0 1px rgba(255,255,255,0.24)` |
| `--ux-shadow-strong` | Đổ bóng sâu cho cửa sổ / popover | `--panel-shadow` | `0 24px 56px -12px rgba(17,17,19,0.12)` | `0 28px 64px -12px rgba(0,0,0,0.68)` |

#### Lớp Tương thích Nhanh (CSS Alias Snippet khi thử nghiệm mẫu mới)

Khi tích hợp thử nghiệm một thành phần từ Lucian Labs trước khi chuẩn hóa tên biến, có thể khai báo cầu nối trực tiếp từ token hiện hành:

```css
/* Cầu nối không đổi màu: ánh xạ chuẩn hệ --ux-* vào hệ Monochrome Liquid Glass */
:root {
  --ux-page: var(--canvas-base);
  --ux-surface: var(--panel-bg);
  --ux-surface-2: var(--row-bg);
  --ux-surface-3: var(--seg-bg);
  --ux-ink: var(--text-primary);
  --ux-ink-2: var(--text-secondary);
  --ux-ink-3: color-mix(in srgb, var(--text-primary) 38%, transparent);
  --ux-line: var(--panel-border);
  --ux-line-2: var(--btn-border-hover);
  --ux-glass: var(--btn-bg);
  --ux-glass-line: var(--btn-border);
  --ux-shadow: var(--btn-shadow);
  --ux-shadow-strong: var(--panel-shadow);

  --ux-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ux-spring: cubic-bezier(0.34, 1.45, 0.64, 1);
}
```

### 3.2. Hệ Đường cong Chuyển động & Nguyên lý Bất đối xứng (Motion Physics)

Một dấu ấn quan trọng xuyên suốt 480 mẫu của Lucian Labs là **sự bất đối xứng có chủ đích giữa chiều Mở và chiều Đóng**, kết hợp hai đường cong chủ đạo:

1. **Đường cong Mượt Chuẩn (`--ux-ease`):**
   - Khai báo chuẩn trong `:root` (`styles.css`): `--ux-ease: cubic-bezier(0.2, 0.8, 0.2, 1)` (song hành cùng `--ease-theme: cubic-bezier(0.22, 1, 0.36, 1)`).
   - **Ứng dụng:** Quét vệt sáng chéo `.liquid-sheen` (`850ms`), chuyển màu nền Sáng/Tối (`360ms`), làm mờ lớp phủ, trượt thanh highlight, thay đổi độ trong suốt phản quang.
2. **Đường cong Đàn hồi Lò xo (`--ux-spring`):**
   - Khai báo chuẩn trong `:root` (`styles.css`): `--ux-spring: cubic-bezier(0.34, 1.45, 0.64, 1)` (song hành cùng biến tinh chỉnh êm `--ease-spring: cubic-bezier(0.22, 1.18, 0.36, 1)`).
   - **Ứng dụng:** Bung nhãn nổi `.trigger-tooltip` (`340ms`), lăn con trượt ngày–đêm `#theme-toggle`, mở popover neo từ nút kích hoạt, kéo từ tính (magnetic pull) và bung menu vệ tinh.
3. **Bất đối xứng Mở / Đóng (Asymmetric Open Overshoot vs. Crisp Close Suction):**
   - **Khi Mở (Open / Expand):** Tăng tốc nhanh ngay đầu pha và vượt ngưỡng nhẹ (`320ms–420ms` với `--ux-spring` hoặc `--ease-theme`), tạo cảm giác vật chất có sức sống bung ra không gian.
   - **Khi Đóng (Close / Collapse):** Thu gọn nhanh, dứt khoát như lực hút chân không (`180ms–220ms` với `--ease-exit: cubic-bezier(0.32, 0, 0.67, 0)`), **tuyệt đối không nảy ngược khi đóng** để giao diện luôn nhạy bén.
4. **Hỗ trợ Trợ năng Chuyển động (`@media (prefers-reduced-motion: reduce)`):**
   - Tắt mọi biến dạng không gian (`scale`, `translate`, `rotate`, `skew`, `filter: blur()`, lực kéo con trỏ từ tính và quét `.sheen`).
   - Bảo toàn phản hồi trạng thái rõ ràng qua `opacity`, `background-color`, và `border-color` trong khoảng `120ms–140ms`.

---

## 4. Phân tích Chuyên sâu 10 Thành phần Tiêu biểu

Dưới đây là hồ sơ giải phẫu kỹ thuật của **10 thành phần xuất sắc nhất** đã được kiểm chứng từ Lucian Labs, kèm hướng dẫn chuyển thể chuẩn xác sang hệ thống **Monochrome Apple Liquid Glass** của dự án `WEB`.

---

### 4.1. `#001` — Liquid Glass Button (`Buttons`)

- **Giải phẫu kỹ thuật gốc:**
  - **Lớp kính khúc xạ:** `backdrop-filter: blur(18px) saturate(180%)` kết hợp viền mảnh `1px` và bóng sáng mép trong (`1px` inset rim).
  - **Dải phản quang đỉnh kính (`::before`):** Đặt cố định phía trên (`left: 9%; right: 9%; top: 7%; height: 42%`) tạo vòm bóng thủy tinh cong như giọt nước.
  - **Quầng sáng bám con trỏ:** Radial gradient đọc tọa độ `--mx, --my` thời gian thực từ `pointermove`.
  - **Vệt lướt ánh sáng chéo (`.sheen`):** Dải sáng nghiêng `skewX(-12deg)` quét ngang từ `translateX(-150%)` sang `translateX(300%)` khi di chuột qua.
  - **Tương tác cơ học kép:** Lực hút từ tính nhẹ theo tâm con trỏ bằng `--ux-spring` và biến dạng đàn hồi khi nhấn `scale(1.03, 0.92)` (squash-and-stretch).
- **Đối chiếu & Triển khai trong `WEB`:**
  - Hệ thống hiện tại (`index.html` + `styles.css` + `app.js`) đã tích hợp trọn vẹn tinh hoa của `#001` theo chuẩn Monochrome Apple Liquid Glass:
    - Lớp kính `[data-liquid]` (`blur(26px) saturate(180%)`, theo dõi tâm sáng `--px, --py`) kết hợp dải vòm phản quang đỉnh kính `::before` (`left: 10%; right: 10%; top: 6%; height: 38%`) trên `.liquid-btn` và `.liquid-panel`.
    - Vệt lướt chéo `.liquid-sheen` (`translateX(-160%) skewX(-14deg)` → `translateX(310%) skewX(-14deg)` trong `850ms var(--ux-ease)`) trên nút khi `:hover` dưới `@media (hover: hover)`.
    - Lực hút từ tính `[data-magnetic]` ánh xạ độ lệch chuột vào `[-3, 3]px` qua thuộc tính CSS độc lập `translate: var(--mag-x, 0px) var(--mag-y, 0px)` để không bao giờ xung đột với biến đổi `transform: scale(...)` của WAAPI `[data-pudding]` (`scale(0.92, 0.96)` → rebound `scale(1.055, 0.965)`).

```css
/* Blueprint chuyển thể #001 sang chuẩn Monochrome Liquid Glass */
.liquid-cta {
  position: relative;
  overflow: hidden;
  border-radius: 999px;
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
  background: var(--btn-bg);
  border: 1px solid var(--btn-border);
  box-shadow: var(--btn-shadow);
  transition: transform 380ms var(--ux-spring), background-color 320ms var(--ease-theme);
}

/* Dải phản quang vòm kính phía trên */
.liquid-cta::before {
  content: '';
  position: absolute;
  left: 9%;
  right: 9%;
  top: 7%;
  height: 42%;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(180deg, var(--shine-btn-spot), transparent);
  opacity: 0.55;
}

/* Vệt ánh sáng lướt chéo (.sheen) khi hover */
.liquid-cta .sheen {
  position: absolute;
  inset: -20% auto -20% 0;
  width: 36%;
  pointer-events: none;
  background: linear-gradient(90deg, transparent, var(--shine-btn-spot), transparent);
  transform: translateX(-150%) skewX(-12deg);
  transition: transform 650ms var(--ux-ease);
}

@media (hover: hover) {
  .liquid-cta:hover .sheen {
    transform: translateX(300%) skewX(-12deg);
  }
}
```

---

### 4.2. `#002` — Magnetic Arrow Button (`Buttons`)

- **Giải phẫu kỹ thuật gốc:**
  - **Thị sai từ tính đa tầng (Multi-depth magnetic parallax):** Vỏ nút, nhãn chữ và biểu tượng mũi tên dịch chuyển cùng hướng con trỏ nhưng với hệ số biên độ khác nhau (ví dụ: vỏ nút `0.18x`, nhãn chữ `0.26x`, vòng tròn mũi tên `0.36x`), tạo chiều sâu không gian 3D ngay trên mặt phẳng 2D.
  - **Mặt nạ tràn hình tròn (`Circular clip-path flood reveal`):** Lớp nền đảo sắc (`--ux-ink`) nở ra từ điểm chạm bằng `clip-path: circle(0% at var(--mx) var(--my))` lên `circle(150% at var(--mx) var(--my))`.
  - **Trượt chữ dọc (Vertical text slide):** Hai lớp nhãn xếp chồng dịch chuyển ngược chiều theo trục `Y` (`translateY(0) -> -100%` và `100% -> 0`), đồng bộ với mũi tên phóng chéo/ngang.
- **Quy tắc Monochrome & Ứng dụng:**
  - Lớp flood sử dụng đúng cặp đảo tương phản đơn sắc: nền Sáng tràn mực đen `#111113` (chữ chuyển trắng `#F5F5F7`); nền Tối tràn ngọc trai `#F5F5F7` (chữ chuyển `#111113`).
  - Lý tưởng cho nút hành động chính (Primary Action) khi `#app-canvas` bổ sung khu vực giới thiệu hoặc điều hướng dự án.

---

### 4.3. `#039` — Sliding Pill Tabs (`Menus & Tabs`)

- **Giải phẫu kỹ thuật gốc:**
  - **Viên thuốc chỉ báo co giãn lò xo (Spring-stretching monochrome indicator pill):** Khi chuyển tab, viên thuốc nền không chỉ dịch chuyển `translateX` mà còn giãn nhẹ chiều ngang theo khoảng cách bước nhảy trước khi thu về kích thước tab đích theo `--ux-spring`.
  - **Chuyển cảnh nội dung có hướng (Directional row entrance):** Nội dung tab mới trượt vào từ bên phải nếu chọn tab có chỉ số lớn hơn (`index_new > index_old`), và trượt từ bên trái nếu quay lại tab trước (`index_new < index_old`).
- **Đối chiếu & Ứng dụng trong `WEB`:**
  - Khi cửa sổ **Cài đặt (`#settings-modal`)** mở rộng thành nhiều phân mục (ví dụ: *Giao diện · Âm thanh · Phím tắt · Thông tin*) hoặc cần bộ chọn đa mức (*Sáng · Tối · Tự động*), `#039` là mẫu chuẩn mực để xây dựng thanh chuyển tab viên thuốc co giãn đàn hồi (`composite: 'add'`).

---

### 4.4. `#046` — Command Palette (`Menus & Tabs`)

- **Giải phẫu kỹ thuật gốc:**
  - **Phím tắt toàn cục `⌘K` / `Ctrl+K`:** Gọi bảng lệnh trung tâm tức thì từ bất kỳ trạng thái nào mà không cần tìm menu trên màn hình.
  - **Mở gập đơn bề mặt bằng `clip-path` (`Single-surface fold`):** Thay vì chỉ fade + scale toàn khối, tấm kính mở ra mượt mà từ dải thanh tìm kiếm bằng `clip-path: inset(0 0 calc(100% - 56px) 0 round 28px)` bung xuống `inset(0 0 0% 0 round 28px)`, giữ nguyên bán kính bo góc `28px` xuyên suốt quá trình mở.
  - **Thanh sáng trượt theo mục chọn (`Gliding highlight bar`):** Một lớp nền kính mỏng dùng chung trượt mượt theo trục `Y` bám theo phím mũi tên `↑/↓` hoặc con trỏ chuột.
- **Quy tắc Monochrome & Ứng dụng:**
  - Giữ triết lý trang chính tối giản tuyệt đối ("một cái web chưa có gì" trên `#app-canvas`), nhưng trao quyền truy cập siêu tốc vào mọi lệnh (Đổi Sáng/Tối, Mở Cài đặt, Tìm kiếm, Chuyển trang) chỉ bằng `⌘K` / `Ctrl+K`.
  - Bo góc `round 28px` khớp hoàn hảo với `border-radius: 28px` của `#settings-modal` hiện tại.

```css
/* Blueprint hiệu ứng mở gập một bề mặt của #046 Command Palette */
.cmd-palette {
  border-radius: 28px;
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  box-shadow: var(--panel-shadow);
  backdrop-filter: blur(26px) saturate(180%);
  clip-path: inset(0 0 calc(100% - 56px) 0 round 28px);
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
  transition:
    clip-path 380ms var(--ux-spring),
    transform 360ms var(--ux-ease),
    opacity 220ms ease;
}

.cmd-palette[data-state="open"] {
  clip-path: inset(0 0 0% 0 round 28px);
  opacity: 1;
  transform: translateY(0) scale(1);
}
```

---

### 4.5. `#208` — Cursor-Magnified App Dock (`Navigation`)

- **Giải phẫu kỹ thuật gốc:**
  - **Phóng đại tiệm cận theo hàm Gauss (`Gaussian proximity magnification`):** Tính khoảng cách ngang `d` từ con trỏ tới tâm từng biểu tượng để nội suy hệ số phóng đại theo đường cong hình chuông:
    $$\text{scale}(d) = 1 + A \cdot \exp\!\left(-\frac{d^2}{2\sigma^2}\right)$$
    (điển hình $A \approx 0.48$, $\sigma \approx 68\text{px}$), giúp biểu tượng dưới trỏ chuột lớn nhất và các biểu tượng lân cận nâng lên mượt mà như macOS Dock.
  - **Nhãn nổi Liquid Glass (`Floating tooltip pill`):** Viên thuốc kính mờ nhỏ hiện phía trên biểu tượng đang trỏ với độ trễ cực ngắn và dịch chuyển mượt.
  - **Nhịp nảy khởi chạy (`Launch hop`):** Khi nhấn chọn, biểu tượng bật nảy theo trục dọc trước khi mở cửa sổ tương ứng.
- **Quy tắc Monochrome & Ứng dụng trong `WEB`:**
  - Thành phần nhãn nổi kính mờ (`.trigger-tooltip` hiển thị nhãn `Cài đặt` cạnh `#settings-trigger` với `340ms var(--ux-spring)` khi hover/focus và tự ẩn khi `aria-expanded="true"`) đã được ứng dụng ngay trên `.top-bar`.
  - Toàn bộ cơ chế hàm Gauss + launch hop của `#208` sẵn sàng làm thanh công cụ nổi ở cạnh dưới `#app-canvas` khi dự án tích hợp nhiều không gian con (*Không gian chính · Ghi chú · Nhạc nền · Cài đặt*), đồng bộ nét vẽ SVG `1.75px` cùng `.gear-icon`.

---

### 4.6. `#289` — Live Display Settings Panel (`Navigation`)

- **Giải phẫu kỹ thuật gốc:**
  - **Popover bung theo tâm nút kích hoạt (`Trigger-anchored transform-origin spring popover`):** Xác định vị trí nút bấm (ví dụ góc trên bên trái `transform-origin: top left`) để tấm bảng cài đặt nở trực tiếp từ nút công cụ thay vì xuất hiện rời rạc.
  - **Điều khiển hiển thị trực tiếp (`Live typography / contrast switches`):** Cho phép đổi cỡ chữ, kiểu chữ (Rounded / Sans / Mono), độ tương phản viền và chế độ Sáng/Tối với phản hồi cập nhật trực tiếp lên trang theo thời gian thực (không cần tải lại hay bấm Lưu).
- **Đối chiếu & Ứng dụng trong `WEB`:**
  - Mở ra hướng tiến hóa tự nhiên cho `#settings-modal`:
    1. Bổ sung thêm các dòng `.setting-row` bên dưới dòng **Giao diện** hiện tại (ví dụ: *Cỡ chữ*, *Độ tương phản kính*, *Chuyển động*).
    2. Tùy chọn chế độ hiển thị: giữ hộp thoại căn giữa màn hình trên di động, hoặc neo popover bung từ `#settings-trigger` (`transform-origin: 22px 22px`) trên màn hình rộng kiểu Control Center của macOS.

---

### 4.7. `#447` — Day–Night Dark Mode Toggle (`Toggles & Pickers`)

- **Giải phẫu kỹ thuật gốc:**
  - **Viên nang lõm sâu (`Recessed capsule`):** Rãnh công tắc có `box-shadow: inset` tạo độ sâu cơ khí rõ rệt giữ con trượt bên trong.
  - **Vòng hào quang đồng tâm (`Concentric translucent halo rings`):** 2–3 lớp vòng tròn bán trong suốt bao quanh con trượt, dịch chuyển đồng tâm tạo vùng khuếch tán ánh sáng dịu.
  - **Biến hình Mặt trời 3D sang Mặt trăng hố thiên thạch (`3D spherical Sun-to-Moon roll`):** Khối cầu có đổ bóng khối 3D lăn ngang dọc rãnh; khi chuyển sang chế độ Tối, lớp mặt nạ bề mặt (craters) hiện dần trên thân Mặt trăng, các lớp mây SVG chìm xuống cạnh dưới (`translateY`) trong khi các ngôi sao SVG lấp lánh rơi nhẹ từ phía trên xuống.
- **Quy tắc Chuyển thể Monochrome & Triển khai trong `WEB`:**
  - **Quan trọng:** Trong bản gốc thông thường, công tắc ngày–đêm hay dùng màu xanh da trời / vàng nắng. Khi đưa vào dự án `WEB`, **bắt buộc chuyển sang bảng màu Monochrome Sang trọng (Silver Pearl ↔ Smoked Obsidian)** — và đã được hiện thực hóa trực tiếp trên `#theme-toggle.daynight-switch` (`role="switch"`, `88×40px`, khoảng lùi đồng tâm `3px`, hành trình lăn `48px`):
    - **Chế độ Sáng (Alabaster Sky):** Rãnh công tắc xám ngọc trai lõm nhẹ, khối cầu `.daynight-orb` trắng ngọc trai với 2 vòng hào quang đồng tâm (`.halo-1`, `.halo-2`) và cụm mây `.daynight-clouds` phân lớp bên phải.
    - **Chế độ Tối (Obsidian Night):** Rãnh công tắc đen sâu (`inset` tối), khối cầu lăn ngang sang phải kèm hiệu ứng giãn lỏng `440ms` (`composite: 'add'`), lộ 3 hố thiên thạch `.moon-crater` (`crater-1..3`), mây chìm xuống dưới trong khi các ngôi sao 4 cánh `.daynight-stars` (`star-1..3`) rơi nhẹ vào khung bên trái.

---

### 4.8. `#460` — Gooey Menu (`Buttons`)

- **Giải phẫu kỹ thuật gốc:**
  - **Bộ lọc SVG Metaball (`SVG gooey filter`):** Kết hợp `<feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />` với `<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="goo" />` rồi ghép lại `feComposite` để các nút tròn khi tách khỏi nút gốc có màng chất lỏng nối liền và đứt rời tự nhiên như thủy ngân.
  - **Bung lệch pha & Hút đóng (`Staggered bouncy expansion & suction close`):** Các nút con phóng ra theo góc quạt (radial) hoặc trục thẳng với `transition-delay` lệch nhau `25ms–40ms` theo `--ux-spring`, và thu hút ngược về tâm đồng loạt khi đóng.
- **Quy tắc Monochrome & Ứng dụng:**
  - Lưu ý kỹ thuật: Bộ lọc SVG `feColorMatrix` hoạt động tốt nhất trên lớp nền đặc đồng nhất (ví dụ cụm nút đặc màu `#111113` trên nền Sáng hoặc `#F5F5F7` trên nền Tối) tách riêng khỏi lớp `backdrop-filter` để tránh xung đột render GPU giữa SVG filter và backdrop blur.
  - Phù hợp cho nút công cụ nhanh (Quick Action Button) ở góc dưới màn hình khi cần gom 3–4 thao tác phụ vào một chấm duy nhất.

---

### 4.9. `#474` — Glass Music Player (`Cards & Content`)

- **Giải phẫu kỹ thuật gốc:**
  - **Thẻ kính mờ đơn sắc (`Frosted monochrome card`):** Cấu trúc thẻ phân lớp kính mờ với viền phản xạ `1px`, thanh tiến trình mảnh và bố cục thông tin bài nhạc tinh gọn.
  - **Ánh sáng nền nhịp thở (`Breathing ambient backlight`):** Một quầng sáng mềm phía sau thẻ (`z-index: -1`, `filter: blur(32px)`) co giãn chu kỳ chậm (`4s–6s ease-in-out infinite`) khi đang phát nhạc và dịu xuống khi tạm dừng.
  - **Biến hình đa giác Play / Pause (`Polygon-morphing icon`):** Chuyển đổi liền mạch giữa tam giác Play và hai thanh dọc Pause thông qua nội suy tọa độ SVG `d` / `polygon` hoặc hai nửa hình học ghép khít.
- **Quy tắc Monochrome & Ứng dụng:**
  - Quầng thở phía sau dùng sắc trắng ngọc trai (`light`) hoặc xám bạc dịu (`rgba(245, 245, 247, 0.09)` ở `dark`), tạo chiều sâu không gian thư giãn nếu dự án tích hợp trình phát âm thanh nền (ambient soundscape / focus audio) vào `#app-canvas` hoặc bên trong cửa sổ tiện ích.

---

### 4.10. `#475` — Morphing Popover (`Menus & Tabs`)

- **Giải phẫu kỹ thuật gốc:**
  - **Biến hình liên tục trên một bề mặt duy nhất (`Single-surface continuous width/height/radius morph`):** Không ẩn nút đi để hiện một menu khác; chính phần tử vỏ chứa chuyển tiếp mượt mà từ kích thước viên thuốc (`width: 112px; height: 40px; border-radius: 999px`) sang khung menu đầy đủ (`width: 260px; height: 220px; border-radius: 24px`).
  - **Phối hợp nhịp nội dung (Content cross-fade choreography):** Nhãn nút mờ đi nhanh trong `90ms` đầu khi vỏ bắt đầu giãn nở; danh sách mục menu hiện dần lên với độ dịch chuyển nhỏ (`translateY(4px -> 0)`) ở nửa sau chu kỳ mở; chiều đóng diễn ra ngược lại gọn gàng.
- **Đối chiếu & Ứng dụng trong `WEB`:**
  - Cực kỳ ăn khớp với thẩm mỹ **Dynamic Island / iOS Liquid Glass**.
  - Có thể áp dụng trực tiếp cho chính nút `#settings-trigger` (`44×44px`, `border-radius: 14px`) biến hình liên tục thành bảng cài đặt nhanh (`320px`, `border-radius: 28px`) ở góc trên bên trái khi thiết kế phiên bản desktop gọn nhẹ không cần lớp phủ toàn màn hình.

```css
/* Blueprint nguyên lý Single-Surface Morphing (#475) */
.morph-surface {
  position: fixed;
  top: 20px;
  left: 20px;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  overflow: hidden;
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  box-shadow: var(--btn-shadow);
  backdrop-filter: blur(26px) saturate(180%);
  transition:
    width 380ms var(--ux-spring),
    height 380ms var(--ux-spring),
    border-radius 340ms var(--ux-ease),
    box-shadow 340ms var(--ux-ease);
}

.morph-surface[data-expanded="true"] {
  width: min(340px, calc(100vw - 40px));
  height: 212px;
  border-radius: 28px;
  box-shadow: var(--panel-shadow);
}
```

---

## 5. Bản đồ Ứng dụng Thực tế cho Dự án `WEB`

Để giữ vững tinh thần tối giản, sạch sẽ của dự án hiện tại và mở rộng có trật tự trong tương lai, dưới đây là ma trận đối chiếu giữa kiến trúc hiện có và lộ trình áp dụng các mẫu Lucian Labs:

### 5.1. Đối chiếu Cụm Giao diện Cài đặt Hiện tại (`Settings UI`)

| Thành phần trong `WEB` | Triển khai thực tế (`index.html` / `styles.css` / `app.js`) | Mẫu Lucian Labs đã áp dụng & Hướng mở rộng tiếp theo |
| :--- | :--- | :--- |
| **Nút bánh răng `#settings-trigger` & Nhãn nổi `.trigger-tooltip`** | Squircle `44×44px` (`radius: 14px`), `[data-liquid]` + vòm sáng `::before` + vệt quét chéo `.liquid-sheen`, lực hút `[data-magnetic]` (`--mag-x/--mag-y`), `[data-pudding]` nảy đàn hồi, xoay `45deg` khi mở, kèm `.trigger-tooltip` (`Cài đặt`) bung bằng `--ux-spring`. | Đã tích hợp **`#001` Liquid glass button** + tooltip pill từ **`#208` App dock**. Hướng mở rộng: **`#475` Morphing popover** (biến hình liên tục nút thành bảng cài đặt nhanh trên desktop). |
| **Cửa sổ `#settings-modal` & Nút đóng `#settings-close`** | Căn giữa màn hình, `width: 360px`, `radius: 28px`, mở `scale(0.88 -> 1)` + `blur(6px -> 0)`, đóng hút gọn `220ms`; `#settings-close` có `[data-liquid]`, `.liquid-sheen`, `[data-magnetic]`, `[data-pudding]`. | Hướng mở rộng: **`#289` Live display settings panel** (thêm dòng `.setting-row` chỉnh cỡ chữ, độ tương phản kính, giảm chuyển động trực tiếp) & **`#039` Sliding pill tabs** (chia tab danh mục cài đặt). |
| **Công tắc `#theme-toggle.daynight-switch`** | Viên nang lõm `88×40px` (`role="switch"`, lùi đồng tâm `3px`, hành trình `48px`), `.daynight-orb` lăn ngang kèm giãn lỏng `440ms` (`composite: 'add'`), vòng hào quang `.halo-1..2`, mây `.daynight-clouds` chìm xuống và sao `.daynight-stars` + hố `.moon-crater` hiện lên. | Đã tích hợp trọn vẹn **`#447` Day–night dark mode toggle** phiên bản Monochrome. Hướng mở rộng: kết hợp **`#039` Sliding pill tabs** nếu cần thêm chế độ *Theo hệ thống (Auto)*. |

### 5.2. Lộ trình Mở rộng cho Các Phân khu Tương lai trên `#app-canvas`

| Nhu cầu tính năng tương lai | Mẫu khuyên dùng | Lý do lựa chọn theo chuẩn Monochrome Liquid Glass |
| :--- | :--- | :--- |
| **Truy cập lệnh nhanh không làm bẩn khung trống** | **`#046` Command palette (`⌘K`)** | Giữ `#app-canvas` hoàn toàn tinh khiết nhưng cung cấp trung tâm điều khiển mạnh mẽ mở gập bằng `clip-path round 28px`. |
| **Thanh chuyển đổi không gian / ứng dụng con** | **`#208` Cursor-magnified app dock** | Mang trải nghiệm macOS Dock chân thực với hàm phóng đại Gauss và nhãn nổi kính mờ. |
| **Nút hành động chính (Primary CTA)** | **`#001` Liquid glass** hoặc **`#002` Magnetic arrow** | Tạo điểm nhấn xúc giác cao cấp hoàn toàn bằng ánh sáng, chiều sâu từ tính và tương phản đen–trắng mà không cần màu sặc sỡ. |
| **Cụm công cụ nổi thu gọn** | **`#460` Gooey menu** hoặc **`#475` Morphing popover** | Thu gọn nhiều nút chức năng vào một điểm chạm tối giản duy nhất khi không sử dụng. |
| **Widget âm thanh nền / trạng thái tập trung** | **`#474` Glass music player** | Thẻ kính mờ có quầng sáng nhịp thở và nút Play/Pause biến hình đa giác tinh tế. |

---

## 6. Quy chuẩn Kỹ thuật & Checklist Kiểm định (QA Guardrails)

Mọi thành phần mới lấy cảm hứng hoặc chuyển thể từ kho 480 mẫu Lucian Labs vào `c:\My Files\WEB` **bắt buộc** vượt qua 7 tiêu chí kiểm định sau trước khi nghiệm thu:

1. **Kỷ luật Đơn sắc Tuyệt đối (Strict Monochrome Discipline):**
   - Không sử dụng màu nhấn ngoại lai (xanh lam, tím, vàng cam, đỏ rực...). Mọi phân cấp thị giác chỉ được tạo bởi sắc độ xám–trắng–đen, độ mờ alpha (`rgba`), độ nhòe kính (`backdrop-filter`) và đường viền phản quang (`inset 0 1px`).
2. **Hình học Đồng tâm (Concentric Geometry):**
   - Mọi phần tử lồng nhau phải tuân thủ công thức bán kính đồng tâm:
     $$R_{\text{ngoài}} \approx R_{\text{trong}} + \text{padding}$$
     *(Ví dụ chuẩn trong `styles.css`: `#settings-modal` bo góc `28px` = `.setting-row` bo góc `18px` + khoảng đệm `10px–18px`; viên thuốc dùng `999px`).*
3. **Không Thư viện Ngoài & Tương thích Kép (`HTTP` + `file://`):**
   - Chỉ viết HTML ngữ nghĩa, CSS biến chuẩn và Vanilla JS (IIFE hoặc script `defer`). Không dùng gói npm runtime, không gọi CDN thư viện ngoài, bọc `localStorage` trong `try/catch` để an toàn trên `file://`.
4. **Hiệu năng Kết xuất 60/120fps:**
   - Chỉ diễn hoạt các thuộc tính thân thiện với trình tổng hợp GPU (`transform`, `opacity`, `clip-path`).
   - Không chồng quá 2–3 lớp `backdrop-filter: blur()` đè trực tiếp lên nhau cùng lúc trên diện tích lớn; tách riêng bộ lọc SVG Gooey (`#460`) khỏi phần tử đang bật `backdrop-filter`.
5. **Vật lý Chuyển động Bất đối xứng & Không giật cục:**
   - Mở có độ nảy tinh tế (`--ux-spring` / `--ease-spring`), đóng nhanh dứt khoát (`--ease-exit`).
   - Nếu dùng Web Animations API (`element.animate`), luôn đọc `computedStyle.transform` đang bay dở (in-flight) trước khi hủy/khởi tạo pha mới giống cơ chế `readInFlightTransform` trong `app.js` để không bao giờ bị nhảy khung hình khi nhấp liên tục.
6. **Trợ năng Bàn phím & Trình đọc Màn hình (Full A11y & Vietnamese Labels):**
   - Đầy đủ nhãn tiếng Việt tự nhiên (`aria-label`, `aria-labelledby`, `aria-expanded`, `aria-pressed`, `role="dialog"`, `aria-modal="true"`).
   - Bẫy tiêu điểm (`Tab` / `Shift+Tab`), đóng bằng `Escape`, điều hướng phím mũi tên (`ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown`) cho tab/menu, và trả tiêu điểm về nút kích hoạt sau khi đóng.
7. **Tương thích Đa phương thức Nhập liệu & `prefers-reduced-motion`:**
   - Bọc toàn bộ hiệu ứng `:hover` và quét sáng `.sheen` trong `@media (hover: hover)` để không bị dính trạng thái sáng trên màn hình cảm ứng.
   - Đảm bảo `@media (prefers-reduced-motion: reduce)` tắt hoàn toàn biến dạng hình học, lực kéo từ tính và hiệu ứng chớp/quét, rút gọn chuyển tiếp về `120ms–140ms`.
