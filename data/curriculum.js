export const CATEGORIES = [
  { id: "python", label: "🐍 1. Python (Từ số 0 → Backend)", order: 1 },
  { id: "iot", label: "📡 2. IoT (Từ định nghĩa → Thực tế)", order: 2 },
  { id: "agent", label: "🤖 3. AI Agent (Từ LLM → MCP)", order: 3 },
  { id: "devops", label: "⚙️ 4. DevOps (Từ khái niệm → Vận hành)", order: 4 },
];

export const DEFAULT_NOTES = [
  // ==================== 1. PYTHON ====================
  {
    id: "py-00-syntax-basics",
    category: "python",
    title: "1.0 Python là gì? Cú pháp cơ bản từ con số 0",
    content: `# 1.0 Python là gì? Cú pháp cơ bản từ con số 0

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Python là gì?** Ngôn ngữ lập trình bậc cao, thông dịch (interpreter chạy từng dòng), kiểu động (dynamic typing), dùng **thụt lề (4 dấu cách)** để phân chia khối lệnh thay vì dấu ngoặc nhọn \`{}\`.
- **Ý nghĩa:** Viết ngắn hơn Java/TypeScript 2–3 lần, là ngôn ngữ mặc định cho AI Agent, tự động hóa DevOps và xử lý dữ liệu IoT.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI** (TypeScript) bạn khai báo \`const temp: number = 30;\` và dùng \`{}\`. Trong **PMH** (Java) bạn viết \`int temp = 30;\` và kết thúc bằng \`;\`.
- Ở **Python**, bạn chỉ cần viết \`temp = 30\` (không cần \`const/let/int\`, không cần \`;\`, không cần \`{}\` mà dùng thụt lề + dấu \`:\`).

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Biến & Kiểu dữ liệu cơ bản:** \`int\` (số nguyên), \`float\` (số thực), \`str\` (chuỗi), \`bool\` (\`True\`/\`False\` viết hoa chữ đầu), \`None\` (tương đương \`null\`/\`undefined\`).
- **Nhập / Xuất & Chuỗi:** \`print()\`, \`input()\`, \`f-string\` (\`f"Giá trị: {x}"\` — giống template literal \`\${x}\` trong JS/TS).
- **Toán tử:** Chia thường \`/\` (ra float), chia lấy nguyên \`//\`, chia lấy dư \`%\`, lũy thừa \`**\`; logic dùng chữ \`and\`, \`or\`, \`not\` (thay cho \`&&\`, \`||\`, \`!\`).
- **Rẽ nhánh & Vòng lặp:** \`if / elif / else\`; \`for i in range(5):\`, \`for item in items:\`; \`while\`, \`break\`, \`continue\`.
- **Hàm (Function):** \`def ten_ham(a, b=10):\`, từ khóa \`return\`, phân biệt biến cục bộ (local) và toàn cục (global).

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Cài Python, kiểm tra \`python --version\`, chạy file \`bai1.py\` bằng terminal.
- [ ] Tự viết không nhìn tài liệu: hàm \`kiem_tra_nhiet_do(t)\` trả về \`"Lạnh"\` / \`"Bình thường"\` / \`"Nóng"\` và vòng lặp \`for\` lọc các số chia hết cho 3 từ 1→50.
- [ ] **Checkpoint chắc kiến thức:** Giải thích được khác nhau giữa \`/\` và \`//\`, giữa \`==\` và \`is None\`, và tại sao sai thụt lề gây \`IndentationError\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-01-data-structures-algo",
    category: "python",
    title: "1.1 Cấu trúc dữ liệu & Thuật toán cơ bản",
    content: `# 1.1 Cấu trúc dữ liệu & Thuật toán cơ bản

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Cấu trúc dữ liệu là gì?** Cách tổ chức dữ liệu trong bộ nhớ (danh sách, từ điển, tập hợp) để tìm kiếm, thêm, sửa, xóa tối ưu nhất.
- **Thuật toán là gì?** Quy trình từng bước rõ ràng để xử lý dữ liệu (tìm kiếm, sắp xếp, đếm, lọc).

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- \`list\` của Python ↔ \`Array\` trong TypeScript (FOOD AI) / \`ArrayList\` trong Java (PMH).
- \`dict\` của Python ↔ \`Object / Map\` trong TypeScript / \`HashMap\` trong Java (PMH).
- \`set\` của Python ↔ \`Set\` trong TS / \`HashSet\` trong Java.
- \`json.loads()\` / \`json.dumps()\` ↔ \`JSON.parse()\` / \`JSON.stringify()\` trong FOOD AI.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **4 cấu trúc cốt lõi:**
  - \`list\`: \`[10, 20, 30]\` — có thứ tự, cho phép trùng, sửa được (\`.append()\`, \`.pop()\`, slicing \`a[1:3]\`).
  - \`tuple\`: \`(10, 20)\` — bất biến (immutable), dùng cho dữ liệu cố định hoặc trả về nhiều giá trị từ hàm.
  - \`dict\`: \`{"id": "esp32", "temp": 29.5}\` — tra cứu theo Key với tốc độ $O(1)$ (\`.get(key, default)\`, \`.items()\`).
  - \`set\`: \`{"a", "b"}\` — loại bỏ phần tử trùng lặp, kiểm tra \`x in my_set\` tốc độ $O(1)$.
- **Cú pháp Pythonic:** List Comprehension (\`[x * 2 for x in nums if x > 0]\`), \`enumerate()\`, \`zip()\`.
- **Thuật toán & Độ phức tạp (Big-O):**
  - Hiểu $O(1)$, $O(\\log n)$, $O(n)$, $O(n^2)$: vì sao tìm trong \`dict\`/$O(1)$ nhanh hơn duyệt \`list\`/$O(n)$.
  - Thuật toán nền tảng: Tìm Min/Max, Đếm tần suất (Frequency Counter bằng \`dict\`), Two Pointers cơ bản, Binary Search (Tìm kiếm nhị phân trên mảng đã sắp xếp), Sắp xếp với \`sorted(items, key=lambda x: x["temp"])\`.
- **Làm việc với File & JSON:** \`with open("data.json", "r", encoding="utf-8") as f:\`.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Cho list 10 bản ghi cảm biến (\`dict\`): viết hàm lọc bản ghi \`> 30°C\`, tính nhiệt độ trung bình, và sắp xếp giảm dần theo \`temp\`.
- [ ] Viết thuật toán đếm số lần xuất hiện từng thiết bị trong log bằng \`dict\` (độ phức tạp $O(n)$).
- [ ] Đọc dữ liệu từ file \`.json\`, xử lý xong ghi ra file mới.
- [ ] **Checkpoint chắc kiến thức:** Tự phân tích được Big-O của đoạn code mình viết; phân biệt được khi nào nên dùng \`set\`/\`dict\` thay cho \`list\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-02-oop-modules-uv",
    category: "python",
    title: "1.2 OOP, Xử lý lỗi, Module & Môi trường (uv)",
    content: `# 1.2 OOP, Xử lý lỗi, Module & Môi trường (uv)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **OOP (Lập trình hướng đối tượng) là gì?** Đóng gói dữ liệu + hành vi vào \`class\` để mô hình hóa thực thể (cảm biến, thiết bị, agent) gọn gàng, tái sử dụng được.
- **\`uv\` & \`pyproject.toml\` là gì?** Trình quản lý package & môi trường ảo (\`.venv\`) giúp mỗi dự án có bộ thư viện riêng, không xung đột phiên bản.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- \`pyproject.toml\` + \`uv.lock\` ↔ \`package.json\` + \`package-lock.json\` (FOOD AI) / \`pom.xml\` (PMH).
- \`class\` + \`__init__\` + \`self\` ↔ \`class\` + \`constructor\` + \`this\` (TypeScript ở FOOD AI / Java ở PMH).
- **Pydantic \`BaseModel\`** ↔ \`class-validator\` DTO trong NestJS (FOOD AI) / \`@Valid\` + Bean Validation trong Spring Boot (PMH).
- \`try / except\` ↔ \`try / catch\` trong TS và Java.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **OOP Python:** \`class\`, hàm khởi tạo \`__init__(self, ...)\`, thuộc tính (attributes), phương thức (methods), Kế thừa (\`class Fan(Device):\`), \`super().__init__()\`, Dunder methods (\`__str__\`, \`__repr__\`).
- **Xử lý ngoại lệ:** \`try / except ValueError as e / else / finally\`, \`raise\` ném lỗi chủ động.
- **Module & Package:** Tách file \`.py\`, \`__init__.py\`, \`import\`, \`if __name__ == "__main__":\`.
- **Môi trường & Validation:** \`uv init\`, \`uv add\`, \`uv run\`; Type Hints (\`str\`, \`int | None\`) & **Pydantic v2** (\`BaseModel\`, \`Field\`, \`ValidationError\`).

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Tạo project mới bằng \`uv init\`, cài \`pydantic\` và \`ruff\`.
- [ ] Xây dựng \`class BaseDevice\` và \`class FanDevice(BaseDevice)\` có phương thức bật/tắt và xử lý lỗi khi truyền trạng thái sai.
- [ ] Viết \`TelemetrySchema(BaseModel)\` bằng Pydantic kiểm tra \`temperature\` phải nằm trong \`[-40, 125]\`.
- [ ] **Checkpoint chắc kiến thức:** Giải thích được \`self\` là gì, tại sao cần \`.venv\`, và Pydantic khác gì \`dict\` thường.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-03-asyncio",
    category: "python",
    title: "1.3 Lập trình bất đồng bộ (Asyncio) là gì?",
    content: `# 1.3 Lập trình bất đồng bộ (Asyncio) là gì?

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Đồng bộ (Sync) vs Bất đồng bộ (Async):** Sync chạy tuần tự (chờ API xong mới làm việc khác); Async cho phép Event Loop chuyển sang xử lý việc khác trong lúc chờ mạng/DB/cảm biến.
- **Ý nghĩa:** Bắt buộc phải nắm để 1 tiến trình Python vừa lắng nghe MQTT liên tục, vừa gọi API LLM mà không bị đứng hình.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- \`async def\` / \`await\` + \`asyncio.gather()\` ↔ y hệt \`async / await\` + \`Promise.all()\` trong **FOOD AI (NestJS/TypeScript)**!
- \`httpx.AsyncClient\` ↔ \`axios\` / \`fetch\` bất đồng bộ trong Node.js.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Khái niệm cốt lõi:** CPU-bound vs I/O-bound; Process vs Thread vs Coroutine; Event Loop hoạt động ra sao?
- **Cú pháp:** \`async def\`, \`await\`, \`asyncio.run()\`, \`asyncio.create_task()\`, \`asyncio.gather()\`, \`asyncio.wait_for(..., timeout=...)\`.
- **Producer–Consumer với \`asyncio.Queue\`:** Tách luồng nhận tin nhanh và luồng xử lý chậm.
- **Graceful Shutdown:** Bắt tín hiệu tắt để dọn dẹp kết nối trước khi thoát.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Viết script chạy 3 coroutine ngủ 2 giây bằng \`asyncio.gather()\` → chứng minh tổng thời gian ~2 giây.
- [ ] Viết mô hình \`asyncio.Queue\`: 1 producer đẩy 5 sự kiện, 1 consumer lấy ra xử lý lần lượt.
- [ ] **Checkpoint chắc kiến thức:** Giải thích được tại sao dùng \`time.sleep()\` bên trong \`async def\` sẽ làm đơ cả Event Loop (phải dùng \`await asyncio.sleep()\`).

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-04-fastapi-testing",
    category: "python",
    title: "1.4 Web API (FastAPI) & Kiểm thử (pytest)",
    content: `# 1.4 Web API (FastAPI) & Kiểm thử (pytest)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Web API là gì?** Giao diện qua HTTP cho phép các hệ thống khác nhau (Web, Mobile, IoT, AI Agent) trao đổi dữ liệu JSON.
- **FastAPI là gì?** Framework Python viết API hiệu năng cao, dùng Type Hints + Pydantic để tự kiểm tra dữ liệu và tự tạo trang tài liệu \`/docs\`.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- **FastAPI Router + Service + Pydantic** ↔ **NestJS Controller + Service + DTO** (FOOD AI) / **Spring Boot \`@RestController\` + \`@Service\` + JPA** (PMH).
- \`Depends()\` của FastAPI ↔ Dependency Injection (DI) trong Constructor của NestJS và Spring Boot.
- \`pytest\` ↔ **Jest** (bạn đã viết \`app.controller.spec.ts\`, \`ai.e2e-spec.ts\` ở FOOD AI) / **JUnit** (PMH).

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **HTTP căn bản:** Request/Response, Methods (\`GET/POST/PUT/DELETE\`), Headers, Body, Status Codes (\`200, 201, 400, 422, 500\`).
- **FastAPI:** \`@app.get\`, \`@app.post\`, Path/Query/Body params, \`Depends()\`, \`lifespan\`, \`pydantic-settings\` đọc \`.env\`, Structured \`logging\`.
- **Testing:** \`pytest\`, \`@pytest.fixture\`, \`TestClient\`, Mock bằng \`unittest.mock\`.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Dựng FastAPI app tách 3 lớp (\`routers\`, \`schemas\`, \`services\`), có \`GET /health\` và \`POST /telemetry\`.
- [ ] Test trực tiếp trên \`/docs\` (Swagger UI).
- [ ] Viết 4 test case bằng \`pytest\` (2 case hợp lệ, 2 case lỗi 422) và chạy pass 100%.
- [ ] **Checkpoint chắc kiến thức:** Hiểu rõ vòng đời 1 HTTP Request đi từ Router → Schema Validate → Service → Response.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 2. IOT ====================
  {
    id: "iot-00-intro",
    category: "iot",
    title: "2.0 IoT là gì? Ý nghĩa & Kiến trúc tổng thể",
    content: `# 2.0 IoT là gì? Ý nghĩa & Kiến trúc tổng thể

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **IoT (Internet of Things) là gì?** Mạng lưới các thiết bị vật lý gắn cảm biến và vi điều khiển, kết nối Internet để **đo đạc thế giới thật** và **nhận lệnh điều khiển từ xa**.
- **Ý nghĩa:** Là "giác quan" và "tay chân" của hệ thống thông minh — cung cấp dữ liệu thật cho Backend và thực thi quyết định của AI Agent.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI**, dữ liệu đầu vào đến từ người dùng gõ web/upload ảnh. Trong **IoT**, dữ liệu đầu vào đến tự động 24/7 từ **cảm biến** (nhiệt độ, độ ẩm, chuyển động).
- Mô hình đẩy dữ liệu liên tục này gần giống **WebSocket (Socket.IO)** ở FOOD AI hoặc **Kafka Event Stream** ở PMH!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **4 tầng kiến trúc IoT chuẩn:**
  1. **Perception / Device (Thiết bị):** Cảm biến (Sensors) & Cơ cấu chấp hành (Actuators).
  2. **Network / Transport (Truyền tải):** Wi-Fi, BLE, Zigbee, LoRa; giao thức MQTT / HTTP / CoAP.
  3. **Edge / Middleware (Biên & Trung gian):** Edge Gateway lọc dữ liệu, Message Broker.
  4. **Application / Cloud (Ứng dụng):** Lưu DB chuỗi thời gian, Dashboard, AI Agent phân tích & ra lệnh ngược lại.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Dùng nút **✏️ Vẽ sơ đồ** trên trang này vẽ lại sơ đồ 4 tầng IoT cho bài toán *Phòng thông minh*.
- [ ] **Checkpoint chắc kiến thức:** Phân biệt được Sensor (đọc vào) vs Actuator (xuất ra); phân biệt Edge Processing vs Cloud Processing.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-01-hardware-basics",
    category: "iot",
    title: "2.1 Điện tử cơ bản, Vi điều khiển (ESP32) & Giao tiếp",
    content: `# 2.1 Điện tử cơ bản, Vi điều khiển (ESP32) & Giao tiếp

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Vi điều khiển (MCU) là gì?** Chip máy tính thu nhỏ (CPU + RAM + Flash + chân I/O) chuyên chạy 1 nhiệm vụ lặp đi lặp lại liên tục (VD: **ESP32** có sẵn Wi-Fi/Bluetooth).
- **Digital vs Analog:** Digital chỉ có 2 mức \`0 / 1\` (Tắt/Bật); Analog là giá trị liên tục (VD: 0V → 3.3V).

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Nếu Backend ở FOOD AI/PMH chạy trên OS (Windows/Linux) với nhiều GB RAM, thì **ESP32** chỉ có vài trăm KB RAM, chạy vòng lặp \`loop()\` trực tiếp trên phần cứng (hoặc MicroPython).

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Điện cơ bản:** Điện áp (V), Dòng điện (A), Điện trở (Ω), Định luật Ohm ($U = I \\times R$), cực dương (VCC 3.3V/5V) và cực âm (GND).
- **Chân & Tín hiệu MCU:** **GPIO** (xuất/nhập số), **ADC** (đọc tín hiệu tương tự thành số), **PWM** (điều chỉnh độ sáng/tốc độ).
- **Giao tiếp phần cứng:** **UART** (TX/RX in log & nối module), **I2C** (2 dây SDA/SCL nối nhiều cảm biến), **SPI** (tốc độ cao).

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Mở **Wokwi.com** (giả lập ESP32 miễn phí), tạo mạch: **ESP32 + 1 LED + 1 cảm biến DHT22**.
- [ ] Viết code đọc nhiệt độ/độ ẩm và bật LED nếu \`temp > 30°C\`, in ra Serial Monitor.
- [ ] **Checkpoint chắc kiến thức:** Giải thích được tại sao cần điện trở cho LED, khác nhau giữa chân Digital và ADC.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-02-mqtt",
    category: "iot",
    title: "2.2 Giao thức MQTT là gì? (Pub/Sub & Mosquitto)",
    content: `# 2.2 Giao thức MQTT là gì? (Pub/Sub & Mosquitto)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **MQTT là gì?** Giao thức truyền tin siêu nhẹ theo mô hình **Publish / Subscribe** qua một máy chủ trung gian (**Broker**), thiết kế riêng cho thiết bị mạng yếu, pin ít.
- **Ý nghĩa:** Thiết bị không cần biết IP của Backend hay AI Agent; tất cả chỉ cần nói chuyện qua **Topic** trên Broker.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- MQTT Broker (**Mosquitto**) hoạt động **cực kỳ giống Apache Kafka** bạn đã dùng trong **PMH** (\`spring-kafka\`) và **Redis Pub/Sub** trong **FOOD AI** (\`@socket.io/redis-adapter\`)!
  - Kafka *Topic / Producer / Consumer* ↔ MQTT *Topic / Publisher / Subscriber*.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Topic & Wildcard:** Đường dẫn phân cấp \`home/room1/temp\`; \`+\` (thay 1 cấp), \`#\` (thay nhiều cấp).
- **QoS (Quality of Service):** \`0\` (gửi quên), \`1\` (ít nhất 1 lần - chuẩn dùng chính), \`2\` (đúng 1 lần).
- **Trạng thái kết nối:** **Retained Message** (lưu tin cuối trên Broker), **Last Will (LWT)** (tự phát tin báo chết khi mất điện/mạng), Username/Password & TLS.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Chạy Mosquitto Broker bằng Docker (\`eclipse-mosquitto:2\`).
- [ ] Dùng **MQTTX** kết nối vào \`localhost:1883\`, Subscribe \`home/#\` và thử Publish gói tin với QoS 1 + Retained.
- [ ] **Checkpoint chắc kiến thức:** Phân biệt được Topic \`home/+/temp\` và \`home/#\`; hiểu khi nào cần QoS 1 và Retained.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-03-simulator-gateway",
    category: "iot",
    title: "2.3 Edge Gateway & Giả lập thiết bị bằng Python",
    content: `# 2.3 Edge Gateway & Giả lập thiết bị bằng Python

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Edge Gateway là gì?** Lớp trung gian nằm tại chỗ (Raspberry Pi / máy tính nội bộ) gom dữ liệu từ nhiều cảm biến, lọc nhiễu rồi mới đẩy lên hệ thống trung tâm.
- **Simulator (Giả lập) là gì?** Code Python đóng giả cảm biến thật để test toàn bộ Backend & AI Agent trước khi có mạch phần cứng.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Giống như bạn viết script \`scripts/seed_forum_simulation.js\` trong **FOOD AI** để giả lập dữ liệu người dùng test hệ thống!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Schema chuẩn cho IoT:** Tách topic Telemetry (\`devices/{id}/telemetry\`) và Command (\`devices/{id}/cmd\`).
- **Python MQTT Client:** \`aiomqtt\` (dùng \`async/await\` đã học ở Bài 1.3) và xử lý reconnect tự động.
- **Lọc dữ liệu ở Edge:** Bỏ giá trị lỗi (VD: cảm biến đọc nhầm \`-999°C\`), tính trung bình trượt.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Viết \`sensor_sim.py\` giả lập 2 cảm biến gửi JSON lên Mosquitto mỗi 3s.
- [ ] Viết \`fan_sim.py\` nhận lệnh \`ON/OFF\` từ topic \`cmd\` và in trạng thái mới.
- [ ] **Checkpoint chắc kiến thức:** Tự tắt rồi bật lại Mosquitto xem script Python có tự kết nối lại được không.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-04-timeseries-db",
    category: "iot",
    title: "2.4 Time-Series Database & Lưu trữ dữ liệu IoT",
    content: `# 2.4 Time-Series Database & Lưu trữ dữ liệu IoT

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Time-Series Data là gì?** Chuỗi dữ liệu gắn liền với dấu thời gian (timestamp), chủ yếu chỉ **thêm mới (append)** chứ ít khi sửa.
- **Time-Series DB (TSDB) là gì?** Database tối ưu để lưu hàng triệu điểm đo theo thời gian và truy vấn nhanh theo khoảng thời gian (VD: **TimescaleDB** chạy ngay trên PostgreSQL).

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI**, bạn đã dùng **PostgreSQL** (+ Prisma + \`pgvector\`). **TimescaleDB** chính là một extension cài thêm vào **PostgreSQL** (giống hệt cách bạn cài \`pgvector\` vậy!).

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Khái niệm TSDB:** Hypertable (tự chia nhỏ bảng theo ngày/tuần), Retention Policy (tự dọn dữ liệu cũ), Continuous Aggregates (tính sẵn trung bình theo giờ).
- **Pipeline Ingestion:** MQTT Broker → FastAPI Async Worker → Validate (Pydantic) → Lưu DB → Rule cảnh báo.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Lưu dữ liệu từ \`sensor_sim.py\` vào bảng \`telemetry(time, device_id, temp, humidity)\` trong PostgreSQL/SQLite.
- [ ] Viết API \`GET /devices/{id}/stats\` tính nhiệt độ trung bình, min, max trong 1 giờ qua.
- [ ] **Checkpoint chắc kiến thức:** Giải thích được tại sao dữ liệu IoT không nên lưu chung kiểu cập nhật đè (UPDATE) mà phải lưu dạng chuỗi thời gian (INSERT).

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 3. AI AGENT ====================
  {
    id: "agent-00-llm-intro",
    category: "agent",
    title: "3.0 LLM & AI Agent là gì? Khác gì Chatbot thường?",
    content: `# 3.0 LLM & AI Agent là gì? Khác gì Chatbot thường?

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **LLM (Large Language Model) là gì?** Mô hình AI sinh văn bản bằng cách dự đoán token tiếp theo dựa trên ngữ cảnh (Prompt).
- **AI Agent là gì?** Hệ thống dùng LLM làm bộ não điều khiển: **biết lập kế hoạch, gọi công cụ (Tools), đọc kết quả và tự điều chỉnh** qua nhiều bước cho đến khi đạt mục tiêu.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI** (\`ai.service.ts\`), bạn đã làm **Chatbot RAG**: người dùng hỏi món ăn → tìm trong \`pgvector\` → LLM trả lời. Chatbot đó chỉ *đọc và trả lời* (1 lượt).
- **AI Agent** tiến thêm 1 bước: nó tự quyết định gọi API/DB/MQTT để **thực hiện hành động** (VD: kiểm tra nhiệt độ phòng → thấy nóng → tự gửi lệnh bật quạt).

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Khái niệm nền tảng:** Token, Context Window, Temperature, System Prompt vs User Prompt.
- **Structured Output:** Ép LLM trả về JSON đúng Pydantic Schema thay vì văn bản tự do.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Gọi Gemini API từ Python bằng \`httpx\`, truyền \`system_instruction\` và \`user\` prompt.
- [ ] Ép LLM bóc tách câu *"Bật quạt phòng ngủ giúp tôi"* thành JSON \`{"action": "ON", "device": "fan", "room": "bedroom"}\`.
- [ ] **Checkpoint chắc kiến thức:** Phân biệt rõ **LLM thuần**, **Chatbot RAG** (FOOD AI), và **AI Agent**.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-01-workflows-vs-agents",
    category: "agent",
    title: "3.1 Workflows vs Agents & 5 Mẫu thiết kế (Anthropic)",
    content: `# 3.1 Workflows vs Agents & 5 Mẫu thiết kế (Anthropic)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Workflow là gì?** Chuỗi bước gọi LLM theo **luồng code cố định** (deterministic) do lập trình viên định sẵn.
- **Agent là gì?** LLM **tự điều khiển luồng chạy** và tự chọn công cụ (dynamic).
- **Ý nghĩa:** Theo hướng dẫn chuẩn *Building Effective Agents* của Anthropic, luôn ưu tiên **Workflow đơn giản** trước, chỉ dùng Agent tự chủ khi bài toán không thể đoán trước số bước.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI**, quy trình *Nhận câu hỏi → Tạo Embedding → Hybrid Search \`pgvector\` → Reranking → Trả lời* chính là một **Prompt Chaining Workflow** cố định!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **5 mẫu Workflow chuẩn của Anthropic:**
  1. **Prompt Chaining:** Bước sau dùng output bước trước (+ cổng kiểm tra ở giữa).
  2. **Routing:** Phân loại yêu cầu để đưa vào đúng nhánh chuyên môn.
  3. **Parallelization:** Chia nhỏ việc chạy song song nhiều LLM cùng lúc.
  4. **Orchestrator–Workers:** LLM tổng quản tự chia việc cho các LLM con.
  5. **Evaluator–Optimizer:** 1 LLM viết, 1 LLM chấm & góp ý sửa lại.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Tự viết **Routing Workflow** bằng Python: phân loại input thành \`query_sensor\` | \`control_device\` | \`general_chat\`.
- [ ] **Checkpoint chắc kiến thức:** Nêu được ví dụ thực tế khi nào nên dùng *Workflow* và khi nào bắt buộc phải dùng *Agent*.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-02-tool-calling",
    category: "agent",
    title: "3.2 Tool Calling (Function Calling) & Guardrails",
    content: `# 3.2 Tool Calling (Function Calling) & Guardrails

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Tool Calling là gì?** Cơ chế để LLM yêu cầu chương trình Python chạy một hàm cụ thể với tham số JSON, nhận lại kết quả rồi mới trả lời tiếp.
- **Guardrails là gì?** Hàng rào bảo vệ giúp Agent không lặp vô tận và không tự ý thực hiện hành động nguy hiểm.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI**, bạn dùng \`@langchain/core\`. Ở bài này bạn sẽ hiểu **bản chất bên dưới** (không cần framework): nó chỉ là một vòng \`while\` gửi danh sách hàm JSON Schema lên LLM và thực thi hàm Python khi LLM trả về \`functionCall\`.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Vòng lặp ReAct:** Thought (Suy nghĩ) → Action (Chọn Tool) → Observation (Kết quả Tool / Thông báo lỗi) → Lặp lại.
- **Thiết kế Tool tốt:** Tên rõ ràng, mô tả chi tiết tham số (Agent-Computer Interface), trả lỗi có ý nghĩa để LLM tự sửa.
- **An toàn:** \`max_iterations\`, phân quyền Read-only vs Destructive, **Human-in-the-loop** (hỏi xác nhận trước khi chạy).

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Viết Agent vòng \`while\` thuần Python với 2 tool: \`read_sensor(device_id)\` và \`set_fan(state)\`.
- [ ] Thêm cơ chế hỏi xác nhận \`[Y/N]\` khi gọi \`set_fan\` và giới hạn tối đa 5 vòng lặp.
- [ ] **Checkpoint chắc kiến thức:** Hiểu rõ tại sao *LLM không trực tiếp chạy code* mà chỉ trả về JSON yêu cầu code của bạn chạy giùm.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-03-state-memory",
    category: "agent",
    title: "3.3 Stateful Agent (LangGraph) & Memory (RAG)",
    content: `# 3.3 Stateful Agent (LangGraph) & Memory (RAG)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **State (Trạng thái) là gì?** Dữ liệu dùng chung xuyên suốt vòng đời một phiên làm việc của Agent (lịch sử tin nhắn, thiết bị đang chọn, trạng thái chờ duyệt).
- **LangGraph là gì?** Thư viện tổ chức Agent thành **Đồ thị trạng thái (StateGraph)** để kiểm soát rẽ nhánh, vòng lặp và tạm dừng/chạy tiếp (pause/resume) rõ ràng.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- **Checkpointer / Short-term Memory** ↔ Lưu lịch sử chat vào DB/Redis theo \`conversationId\` trong **FOOD AI**.
- **Long-term Memory (Vector DB)** ↔ Bảng \`pgvector\` + \`vector.repository.ts\` bạn đã tự xây trong **FOOD AI**!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **StateGraph:** \`State\` (TypedDict/Pydantic), \`Node\` (hàm xử lý), \`Edge\`, \`Conditional Edge\`.
- **Persistence (Checkpointer):** Lưu snapshot từng bước theo \`thread_id\` để khôi phục sau khi hỏi ý kiến con người.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Dựng đồ thị LangGraph 3 node (\`agent\`, \`tools\`, \`human_check\`) cho trợ lý IoT.
- [ ] Test hỏi 2 câu nối tiếp nhau trên cùng \`thread_id\` để kiểm chứng Agent nhớ ngữ cảnh.
- [ ] **Checkpoint chắc kiến thức:** Vẽ lại được sơ đồ StateGraph của mình bằng nút **✏️ Vẽ sơ đồ**.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-04-mcp-evals",
    category: "agent",
    title: "3.4 Giao thức MCP & Đánh giá Agent (Evals)",
    content: `# 3.4 Giao thức MCP & Đánh giá Agent (Evals)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **MCP (Model Context Protocol) là gì?** Chuẩn giao tiếp mở giúp bạn viết 1 **Server** cung cấp Tools/Data một lần và cắm vào bất kỳ AI Client nào (IDE, Chatbot, LangGraph).
- **Evals (Evaluation) là gì?** Hệ thống đo lường tự động xem Agent chọn đúng tool và trả lời đúng sự thật bao nhiêu %.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **DATN / FOOD AI**, bạn đã làm file \`GROUND_TRUTH_50_SAMPLES_EVALUATION.xlsx\` và \`BANG_CHUNG_MINH_THUAT_TOAN_RERANKING_MRR.xlsx\` để đánh giá độ chính xác RAG! **Agent Evals** cũng chính là tư duy đó, nhưng đo *Tool Selection Accuracy* và *Task Success*.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Kiến trúc MCP:** Host ↔ Client ↔ Server (JSON-RPC 2.0 qua \`stdio\` hoặc HTTP/SSE).
- **3 Primitives:** **Tools** (Model-controlled), **Resources** (Application-controlled), **Prompts** (User-controlled).
- **Evals:** Golden Dataset, Code-based grader vs LLM-as-a-judge, theo dõi Token & Latency.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Viết \`iot_mcp_server.py\` bằng \`FastMCP\` có tool đọc nhiệt độ và điều khiển quạt qua MQTT.
- [ ] Tạo bộ 10 câu test mẫu và viết script tự động chấm tỷ lệ Agent chọn đúng tool.
- [ ] **Checkpoint chắc kiến thức:** Phân biệt được 3 thành phần Tools / Resources / Prompts trong MCP.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 4. DEVOPS ====================
  {
    id: "devops-00-intro",
    category: "devops",
    title: "4.0 DevOps là gì? Mạng & Server cơ bản",
    content: `# 4.0 DevOps là gì? Mạng & Server cơ bản

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **DevOps là gì?** Kết hợp *Development* (lập trình) + *Operations* (vận hành) để tự động hóa việc kiểm thử, đóng gói, triển khai và theo dõi phần mềm chạy ổn định 24/7.
- **Ý nghĩa:** Giúp dự án không chỉ chạy trên \`localhost\` mà chạy mượt trên Server/Cloud/Edge, tự cập nhật khi push code và tự báo lỗi khi gặp sự cố.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Ở **FOOD AI** và **PMH**, bạn đã quen chạy \`npm run start:dev\`, chạy PostgreSQL, **Redis**, **MinIO**, **Kafka** trên máy Windows. DevOps sẽ dạy bạn cách đóng gói tất cả đống đó để bấm 1 lệnh là chạy ổn định trên bất kỳ máy chủ Linux nào!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Vòng đời SDLC:** Plan → Code → Build → Test → Release → Deploy → Operate → Monitor.
- **Mạng căn bản cho DevOps:** IP (\`127.0.0.1\` localhost vs \`0.0.0.0\` all interfaces vs Public IP), **Port**, **DNS**, **HTTP vs HTTPS**, **Firewall**.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Kiểm tra các port đang chạy trên máy bằng terminal (\`netstat\` / \`ss\`).
- [ ] **Checkpoint chắc kiến thức:** Giải thích được vì sao trong Docker/Server phải bind \`0.0.0.0:8000\` thay vì \`127.0.0.1:8000\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-01-linux",
    category: "devops",
    title: "4.1 Hệ điều hành Linux, Terminal & SSH",
    content: `# 4.1 Hệ điều hành Linux, Terminal & SSH

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Linux là gì?** Hệ điều hành mã nguồn mở nhẹ, ổn định, bảo mật cao — nền tảng của hầu hết Server Cloud, Docker Container và Raspberry Pi.
- **SSH là gì?** Giao thức kết nối và điều khiển máy chủ Linux từ xa qua dòng lệnh được mã hóa.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Thay vì bấm chuột mở thư mục hoặc chạy PowerShell trên Windows, trên server thật bạn sẽ gõ lệnh Linux để xem log NestJS/Spring Boot/FastAPI và quản lý dịch vụ nền.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Cây thư mục & File:** \`/\`, \`/home\`, \`/etc\`, \`/var/log\`; lệnh \`ls -la\`, \`cd\`, \`grep\`, \`tail -f\`, \`cat\`.
- **Phân quyền:** Read (4) / Write (2) / Execute (1) với \`chmod\`, đổi chủ \`chown\`.
- **Tiến trình & Dịch vụ:** \`ps aux\`, \`htop\`, \`kill\`, \`systemctl status/restart\`, \`journalctl\`, \`ufw\`.
- **Bash Script:** Viết file \`.sh\` tự động hóa kiểm tra hệ thống.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Mở **WSL2 Ubuntu** trên Windows, thực hành tạo thư mục, phân quyền \`chmod 755\`, lọc log bằng \`grep\`.
- [ ] Viết \`health_check.sh\` kiểm tra port 1883 và 8000, in ra \`OK\` hoặc \`DOWN\`.
- [ ] **Checkpoint chắc kiến thức:** Đọc hiểu được ý nghĩa quyền \`rwxr-xr-x\` (755) và \`rw-------\` (600) của SSH key.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-02-docker",
    category: "devops",
    title: "4.2 Container & Docker là gì?",
    content: `# 4.2 Container & Docker là gì?

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Container là gì?** Môi trường đóng gói cô lập chứa sẵn code + runtime + thư viện, chạy nhất quán trên mọi máy.
- **Docker Compose là gì?** Công cụ định nghĩa và khởi chạy nhiều Container liên kết với nhau (Backend + DB + Broker) bằng 1 file YAML.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **VIDEO AI** bạn đã có \`Dockerfile\` và \`docker-compose.yml\` cơ bản. Ở đây bạn học sâu bản chất **Layer Cache, Multi-stage Build, Bridge Network, Healthcheck** để áp dụng cho cả hệ thống phức tạp như **FOOD AI** (NestJS + Postgres + Redis) hoặc **IoT + Agent**!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **VM vs Container:** Namespaces (cô lập) & cgroups (giới hạn tài nguyên).
- **Image vs Container:** Bản thiết kế (chỉ đọc) vs Thực thể đang chạy.
- **Dockerfile tối ưu:** Tận dụng cache (\`COPY pyproject.toml\` trước \`COPY .\`), Multi-stage build, non-root user, \`.dockerignore\`.
- **Docker Compose:** \`volumes\`, \`networks\`, \`depends_on: condition: service_healthy\`.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Viết Multi-stage \`Dockerfile\` cho Python FastAPI + IoT Worker.
- [ ] Viết \`docker-compose.yml\` chạy chung **Mosquitto + PostgreSQL + FastAPI + AI Agent** với \`healthcheck\`.
- [ ] **Checkpoint chắc kiến thức:** Thử \`docker compose down\` rồi \`up -d\` và chứng minh dữ liệu trong DB không bị mất.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-03-cicd",
    category: "devops",
    title: "4.3 CI/CD là gì? (GitHub Actions)",
    content: `# 4.3 CI/CD là gì? (GitHub Actions)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **CI (Continuous Integration) là gì?** Tự động chạy Linter + Unit Test mỗi khi push code lên Git để chặn lỗi ngay từ sớm.
- **CD (Continuous Deployment) là gì?** Tự động build Docker Image mới và triển khai lên server chạy mà không cần thao tác tay.

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Ngay trong trang web **Study Notes** này, bạn đã có file \`.github/workflows/deploy-pages.yml\` và cơ chế tự deploy của **Vercel** mỗi khi \`git push\` — đó chính là CD!

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Cấu trúc Workflow YAML:** \`on: push/pull_request\`, \`jobs\`, \`runs-on\`, \`steps\`, \`uses\`, \`secrets\`.
- **Container Registry:** Lưu Image tại **GHCR** (\`ghcr.io\`) hoặc Docker Hub.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Tạo \`.github/workflows/ci.yml\` cho repo Python IoT-Agent: tự chạy \`ruff check\` + \`pytest\`.
- [ ] Thêm bước build & push Docker Image lên \`ghcr.io\` khi push vào \`main\`.
- [ ] **Checkpoint chắc kiến thức:** Cố tình viết 1 lỗi cú pháp hoặc làm fail 1 test, push lên nhánh phụ để thấy CI tự động báo đỏ và chặn lại.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-04-proxy-monitoring",
    category: "devops",
    title: "4.4 Reverse Proxy, HTTPS & Monitoring (Observability)",
    content: `# 4.4 Reverse Proxy, HTTPS & Monitoring (Observability)

## 💡 ĐỊNH NGHĨA & Ý NGHĨA
- **Reverse Proxy là gì?** Máy chủ trung gian (Nginx / Caddy) đứng trước ứng dụng để nhận request từ Internet, gắn chứng chỉ **HTTPS (SSL)** và chuyển tiếp vào đúng port nội bộ.
- **Observability là gì?** Khả năng quan sát toàn bộ sức khỏe hệ thống thông qua **Metrics** (biểu đồ), **Logs** (nhật ký) và **Traces** (luồng chạy).

## 🔄 LIÊN HỆ VỚI FOOD AI & PMH
- Trong **FOOD AI** bạn có nhiều module (API, WebSocket, AI RAG). Khi chạy thật trên VPS, Reverse Proxy giúp gộp tất cả dưới 1 tên miền HTTPS duy nhất, còn Prometheus + Grafana giúp bạn biết lúc nào AI trả lời chậm hoặc Redis/Postgres bị quá tải.

## 📖 PHẦN 1: LÝ THUYẾT CHI TIẾT
- **Reverse Proxy & HTTPS:** Caddy (tự cấp SSL Let's Encrypt) vs Nginx; bảo vệ port nội bộ.
- **Prometheus & Grafana:** Prometheus scrape \`/metrics\` định kỳ → Grafana vẽ Dashboard & bắn Alert về Telegram khi CPU cao hoặc service sập.

## 🛠️ PHẦN 2: THỰC HÀNH & ✅ CHECKPOINT QUA BÀI
- [ ] Gắn \`prometheus-fastapi-instrumentator\` vào FastAPI mở \`/metrics\`.
- [ ] Chạy \`prometheus\` + \`grafana\` trong \`docker-compose.yml\` và tạo Dashboard theo dõi số request API + nhiệt độ IoT.
- [ ] **Checkpoint chắc kiến thức:** Hiểu rõ luồng dữ liệu từ \`FastAPI /metrics → Prometheus → Grafana\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
];
