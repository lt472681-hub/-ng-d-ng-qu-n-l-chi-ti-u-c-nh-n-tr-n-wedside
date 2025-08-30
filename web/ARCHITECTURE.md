# Kiến trúc tổng quan - WebChiTieu

Dưới đây là sơ đồ kiến trúc tổng quan của project, trình bày các thành phần chính, luồng dữ liệu và nơi lưu trữ. File dùng biểu đồ Mermaid để dễ xem trong VS Code hoặc xuất SVG/PNG bằng các công cụ hỗ trợ Mermaid.

```mermaid
flowchart TD
  subgraph Client[Browser / React App]
    A[User] -->|navigate/click| Router[React Router]
    Router --> Pages[Pages]
    Pages -->|uses| Header[Header (
      AuthContext)]
    Pages --> Sidebar
    Pages --> ExpenseManager
    Pages --> TransactionsPage[Transactions]
    Pages --> CategoriesPage[Categories]
    Pages --> WalletsPage[Wallets]
    ExpenseManager --> ExpenseForm
    ExpenseManager --> ExpenseList
    ExpenseManager --> ExpenseChart
    ExpenseManager --> AIHelper
    AIHelper -->|POST| AI_ENDPOINT[REACT_APP_AI_URL]
  end

  subgraph Storage[Client Storage]
    LS[localStorage]
    SS[sessionStorage]
  end

  subgraph Server[Optional Backend / Proxy]
    Proxy[/Express proxy /api/ai/]
    ExternalAI[Google Gemini or other AI]
  end

  %% data flows
  ExpenseManager -->|persist expenses| LS
  CategoriesPage -->|persist categories| LS
  TransactionsPage -->|persist transactions| LS
  Register -->|store users list (email only)| LS
  Header -->|current session| SS
  Login -->|create session| SS
  AuthContext -->|reads/writes session| SS

  AI_ENDPOINT -->|forwards request| Proxy
  Proxy -->|calls with server key| ExternalAI

  style Client fill:#f7fafc,stroke:#e2e8f0
  style Storage fill:#fff7ed,stroke:#f59e0b
  style Server fill:#eef2ff,stroke:#60a5fa

  classDef small font-size:12px;
  class Header,Sidebar,ExpenseManager,TransactionsPage,CategoriesPage,WalletsPage small;

  %% Legend
  subgraph Legend[ ]
    direction LR
    L1[localStorage: users, expenses, categories, transactions]
    L2[sessionStorage: auth_user (current session)]
    L3[Proxy: hides provider key, handles CORS]
  end
```

## Giải thích ngắn

- Client: Ứng dụng React (Create React App) gồm các Pages và các component (Header, Sidebar, ExpenseManager, AIHelper...).
- Lưu trữ:
  - localStorage: danh sách `users`, `expenses`, `categories`, `transactions` (dữ liệu lâu dài client-side)
  - sessionStorage: `auth_user` (phiên đăng nhập hiện tại) — sẽ bị xóa khi đóng tab
- AI integration: client gọi `REACT_APP_AI_URL`; khuyến nghị chạy một proxy server (ví dụ `server/index.js`) để tránh lộ API key và xử lý CORS. Proxy gọi nhà cung cấp (ví dụ Google Gemini) với key server-side.
- Bảo mật: hiện tại project sử dụng client-only auth (demo). Với mục đích production, cần backend (hash mật khẩu, token JWT, refresh token, HTTPS).

## Gợi ý / next steps

- Muốn tôi xuất sơ đồ ra SVG/PNG và đặt vào `web/docs/architecture.svg` không? (Trả lời: "Xuất SVG")
- Muốn tôi thêm sơ đồ vào `README.md` phía đầu dự án không? (Trả lời: "Chèn README")
- Muốn mình mở rộng sơ đồ thành sequence diagram (ví dụ: flow đăng nhập, flow gọi AI) không? (Trả lời: "Sequence")
