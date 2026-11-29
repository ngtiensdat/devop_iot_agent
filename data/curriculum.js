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
- **Python là gì?** Ngôn ngữ lập trình bậc cao, thông dịch (interpreted), cú pháp gần với tiếng Anh, dùng thụt lề (indentation) thay cho dấu \`{}\`.
- **Ý nghĩa:** Là ngôn ngữ số 1 cho AI/Agent, tự động hóa, xử lý dữ liệu IoT và viết script DevOps vì viết nhanh, dễ đọc và hệ sinh thái thư viện khổng lồ.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Biến & Kiểu dữ liệu nguyên thủy:** \`int\` (số nguyên), \`float\` (số thực), \`str\` (chuỗi), \`bool\` (\`True\`/\`False\`), \`None\`.
- **Nhập / Xuất & Ép kiểu:** \`print()\`, \`input()\`, \`f-string\` (\`f"Nhiệt độ: {temp}°C"\`), \`int()\`, \`str()\`.
- **Toán tử:** Số học (\`+\`, \`-\`, \`*\`, \`/\`, \`//\`, \`%\`), So sánh (\`==\`, \`!=\`, \`>\`, \`<\`), Logic (\`and\`, \`or\`, \`not\`).
- **Cấu trúc điều khiển:** Rẽ nhánh \`if / elif / else\`; Vòng lặp \`for ... in range()\`, \`while\`, \`break\`, \`continue\`.
- **Hàm (Function):** \`def ten_ham(tham_so):\`, giá trị mặc định, \`return\`, phạm vi biến (local vs global).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Cài Python trên máy (hoặc dùng \`python --version\`), chạy file \`hello.py\` đầu tiên.
- [ ] Viết hàm \`phan_loai_nhiet_do(temp)\`: nhận vào số thực, trả về \`"Lạnh"\` (<20), \`"Mát"\` (20–30), \`"Nóng"\` (>30).
- [ ] Viết vòng lặp \`for\` in bảng cửu chương hoặc tính tổng các số chẵn từ 1 đến 100.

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
- **Cấu trúc dữ liệu (Data Structures) là gì?** Cách tổ chức và lưu trữ dữ liệu trong bộ nhớ để truy xuất và xử lý hiệu quả.
- **Thuật toán (Algorithm) là gì?** Tập hợp các bước hữu hạn, rõ ràng để giải quyết một bài toán (tìm kiếm, sắp xếp, lọc dữ liệu).
- **Ý nghĩa:** Giúp bạn xử lý danh sách dữ liệu cảm biến IoT, lịch sử chat AI hay log hệ thống nhanh và không tốn RAM.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **4 cấu trúc dữ liệu tích hợp của Python:**
  - \`list\` (\`[1, 2, 3]\`): Mảng động, có thứ tự, sửa được.
  - \`tuple\` (\`(1, 2)\`): Có thứ tự, **không sửa được** (immutable).
  - \`dict\` (\`{"temp": 28, "unit": "C"}\`): Cặp **Key–Value** (Hash Map), tra cứu siêu nhanh $O(1)$.
  - \`set\` (\`{1, 2, 3}\`): Tập hợp **không trùng lặp**, kiểm tra tồn tại nhanh.
- **Kỹ thuật viết code gọn kiểu Python (Pythonic):** List/Dict comprehension, slicing (\`arr[1:4]\`), \`enumerate()\`, \`zip()\`.
- **Thuật toán nhập môn & Độ phức tạp (Big-O):**
  - Hiểu khái niệm $O(1)$, $O(n)$, $O(n^2)$, $O(\\log n)$.
  - Thuật toán: Tìm Min/Max, Đếm tần suất (dùng \`dict\`), Tìm kiếm tuyến tính vs Nhị phân (Binary Search), Sắp xếp (\`sorted()\` với \`key=lambda\`).
- **Đọc/Ghi file & JSON:** \`with open(...) as f:\`, \`json.loads()\` / \`json.dumps()\`.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Cho 1 danh sách \`dict\` gồm 10 bản ghi nhiệt độ: viết hàm tìm nhiệt độ cao nhất, trung bình, và lọc ra các bản ghi \`> 30°C\`.
- [ ] Viết hàm đếm số lần xuất hiện của từng từ trong một đoạn văn bằng \`dict\`.
- [ ] Lưu kết quả ra file \`output.json\` và đọc lại từ file đó.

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
- **OOP (Lập trình hướng đối tượng) là gì?** Cách gom dữ liệu (thuộc tính) và hành vi (phương thức) vào một khuôn mẫu gọi là **Class** để tạo ra các **Object** thực tế (VD: \`class Sensor\`, \`class Device\`).
- **Xử lý ngoại lệ (\`try/except\`) là gì?** Cơ chế bắt lỗi để chương trình không bị sập đột ngột khi mất mạng hoặc sai dữ liệu.
- **\`uv\` & \`pyproject.toml\` là gì?** Công cụ quản lý phiên bản Python và thư viện bên ngoài độc lập cho từng dự án (tránh xung đột thư viện).

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **OOP cơ bản:** \`class\`, \`__init__\`, \`self\`, thuộc tính vs phương thức, Kế thừa (Inheritance).
- **Xử lý lỗi:** \`try / except / else / finally\`, \`raise\` tạo lỗi có chủ đích.
- **Module & Package:** \`import\`, \`from ... import ...\`, \`if __name__ == "__main__":\`.
- **Type Hints & Pydantic là gì?** Chú thích kiểu dữ liệu (\`age: int\`) và dùng **Pydantic** để tự động kiểm tra dữ liệu đầu vào có đúng định dạng không.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo project mới bằng \`uv init\`, thêm \`pydantic\` và \`ruff\`.
- [ ] Viết \`class SmartDevice\` có thuộc tính \`name, status\` và phương thức \`turn_on()\`, \`turn_off()\`.
- [ ] Viết \`SensorData(BaseModel)\` bằng Pydantic để bắt lỗi khi nhiệt độ nhập vào là chữ hoặc vượt ngưỡng.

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
- **Đồng bộ (Sync) vs Bất đồng bộ (Async) là gì?**
  - *Sync:* Làm từng việc một, việc trước chưa xong thì việc sau phải đứng chờ (VD: chờ API trả lời).
  - *Async:* Trong lúc chờ mạng/API/cảm biến phản hồi, CPU chuyển sang xử lý việc khác ngay → tăng hiệu năng gấp nhiều lần cho tác vụ I/O.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Khái niệm nền tảng:** Thread vs Process vs Coroutine; Event Loop là gì?
- **Cú pháp Python Async:** \`async def\`, \`await\`, \`asyncio.run()\`, \`asyncio.gather()\` (chạy nhiều việc cùng lúc).
- **Hàng đợi (\`asyncio.Queue\`):** Đệm dữ liệu khi nhận nhanh hơn xử lý.
- **Gọi API bất đồng bộ:** \`httpx.AsyncClient\` (so sánh với \`requests\` đồng bộ).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết 2 hàm \`async\`: hàm A ngủ 2s, hàm B ngủ 2s. Chạy bằng \`asyncio.gather()\` và kiểm tra tổng thời gian chỉ mất ~2s (thay vì 4s).
- [ ] Dùng \`httpx.AsyncClient\` gọi thử 1 API công khai và in kết quả JSON.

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
- **API (Application Programming Interface) là gì?** "Cổng giao tiếp" cho phép phần mềm này (App điện thoại, AI Agent, thiết bị IoT) gửi yêu cầu và nhận dữ liệu từ phần mềm khác qua HTTP.
- **FastAPI là gì?** Framework Python hiện đại giúp tạo Web API cực nhanh, tự động sinh tài liệu Swagger UI (\`/docs\`).
- **Unit Test (\`pytest\`) là gì?** Viết code để tự động kiểm tra xem các hàm của mình có chạy đúng như mong đợi không.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **HTTP cơ bản:** Request, Response, Methods (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`), Status Codes (\`200\`, \`201\`, \`400\`, \`404\`, \`500\`).
- **FastAPI cơ bản:** Route (\`@app.get\`, \`@app.post\`), Path/Query parameters, Request Body (Pydantic), đọc biến môi trường (\`.env\`).
- **Testing cơ bản:** \`pytest\`, \`assert\`, \`TestClient\` của FastAPI.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo FastAPI app có \`GET /health\` và \`POST /telemetry\` nhận JSON nhiệt độ.
- [ ] Mở \`http://localhost:8000/docs\` để test trực tiếp trên giao diện Swagger.
- [ ] Viết 3 test case bằng \`pytest\` kiểm tra API trả về đúng \`200\` và \`422\` khi sai dữ liệu.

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
- **IoT (Internet of Things - Internet Vạn Vật) là gì?** Hệ thống gồm các thiết bị vật lý (cảm biến, công tắc, máy móc) được gắn chip và kết nối Internet để **tự động thu thập dữ liệu** từ thế giới thật và **nhận lệnh điều khiển từ xa**.
- **Ý nghĩa:** Kết nối thế giới vật lý với phần mềm — giúp bạn đo nhiệt độ phòng, phát hiện cháy, hay để AI Agent tự động bật/tắt thiết bị.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **4 thành phần cốt lõi của 1 hệ thống IoT:**
  1. **Things (Thiết bị):** Cảm biến (Sensors - đọc vào) & Cơ cấu chấp hành (Actuators - tác động ra).
  2. **Connectivity (Kết nối):** Wi-Fi, Bluetooth/BLE, Zigbee, LoRa, 4G/5G.
  3. **Data Processing (Xử lý):** Edge Gateway / Backend Server / Time-Series Database.
  4. **User Interface / AI:** Web/App hiển thị biểu đồ, cảnh báo hoặc AI Agent ra quyết định.
- **Edge vs Cloud:** Phân biệt xử lý tại chỗ (Edge - nhanh, không cần mạng) và xử lý trên đám mây (Cloud - lưu trữ lớn, phân tích sâu).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Dùng tính năng **✏️ Vẽ sơ đồ** trên trang này phác thảo sơ đồ 4 tầng cho bài toán *Phòng thông minh* (Cảm biến → Wi-Fi → Server → Điện thoại/AI).
- [ ] Liệt kê 3 loại cảm biến (đầu vào) và 3 cơ cấu chấp hành (đầu ra) phổ biến trong nhà thông minh.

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
- **Vi điều khiển (Microcontroller - MCU) là gì?** Một "máy tính siêu nhỏ" trên 1 con chip (CPU + RAM + Flash + chân cắm vào/ra), chuyên dùng để đọc cảm biến và điều khiển phần cứng (VD: **ESP32**, Arduino).
- **Digital vs Analog là gì?** *Digital* chỉ có 2 trạng thái (0V = OFF / 3.3V = ON); *Analog* là tín hiệu biến thiên liên tục (VD: độ sáng, độ ẩm đất).

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Khái niệm điện cơ bản:** Điện áp (V), Dòng điện (A), Điện trở (Ω), định luật Ohm ($U = I \\times R$), GND (Mass).
- **Các loại chân & Tín hiệu trên ESP32:**
  - **GPIO:** Chân vào/ra số (bật/tắt đèn, đọc nút bấm).
  - **ADC (Analog-to-Digital):** Đọc tín hiệu tương tự chuyển thành số.
  - **PWM (Pulse Width Modulation):** Băm xung để điều chỉnh độ sáng LED hoặc tốc độ quạt.
- **Chuẩn giao tiếp phần cứng (Buses):** **UART** (giao tiếp nối tiếp TX/RX), **I2C** (2 dây SDA/SCL nối nhiều cảm biến), **SPI** (tốc độ cao cho màn hình/thẻ SD).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo tài khoản miễn phí trên **Wokwi.com** (trình giả lập mạch ESP32 trên trình duyệt, chưa cần mua mạch thật).
- [ ] Kéo 1 mạch **ESP32 + Đèn LED + Cảm biến DHT22**, viết code làm đèn nhấp nháy (Blink) và in nhiệt độ ra màn hình Serial.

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
- **MQTT (Message Queuing Telemetry Transport) là gì?** Giao thức nhắn tin siêu nhẹ dành riêng cho IoT, hoạt động theo mô hình **Publish / Subscribe** qua một trạm trung gian (**Broker**).
- **Tại sao không dùng HTTP thông thường?** HTTP nặng (header lớn) và thiết bị phải tự hỏi server liên tục; MQTT nhẹ hơn nhiều, giữ kết nối liên tục và đẩy tin theo thời gian thực ngay cả khi mạng yếu.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Các khái niệm cốt lõi:**
  - **Broker:** Máy chủ trung gian nhận và chuyển tiếp tin nhắn (VD: **Eclipse Mosquitto**).
  - **Publisher / Subscriber:** Người gửi tin và người đăng ký nhận tin (không cần biết IP của nhau).
  - **Topic:** Địa chỉ phân cấp dạng \`nha/phong_khach/nhiet_do\`; ký tự đại diện \`+\` và \`#\`.
- **QoS (Quality of Service):** Mức 0 (nhanh nhất, có thể mất), Mức 1 (đảm bảo tới ít nhất 1 lần), Mức 2 (đảm bảo tới đúng 1 lần).
- **Retained Message & LWT:** Giữ tin nhắn cuối cùng cho người mới vào và tự báo khi thiết bị rớt mạng đột ngột.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Chạy Mosquitto Broker bằng Docker (\`eclipse-mosquitto\`).
- [ ] Cài công cụ **MQTTX** trên máy tính, kết nối vào Broker, thử Subscribe topic \`home/#\` và Publish thử một chuỗi JSON.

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
- **Edge Gateway là gì?** Thiết bị/phần mềm nằm ở biên mạng (gần cảm biến) làm nhiệm vụ gom dữ liệu, lọc nhiễu và dịch giao thức trước khi gửi lên Cloud.
- **Thiết bị giả lập (Simulator) là gì?** Chương trình Python đóng vai trò như cảm biến thật để bạn lập trình và test hệ thống mọi lúc mà không phụ thuộc phần cứng.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Chuẩn hóa Payload:** Thiết kế cấu trúc JSON thống nhất cho Telemetry (dữ liệu đo) và Command (lệnh điều khiển).
- **Thư viện Python MQTT:** \`paho-mqtt\` / \`aiomqtt\`.
- **Kỹ thuật ở Edge:** Lọc giá trị lỗi (outlier), gộp dữ liệu (downsampling), tự kết nối lại khi rớt mạng.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết \`sensor_sim.py\`: cứ 3 giây gửi JSON \`{"device": "esp32-1", "temp": ...}\` lên Mosquitto.
- [ ] Viết \`fan_sim.py\`: lắng nghe topic lệnh \`home/fan/cmd\` và in ra trạng thái quạt khi nhận \`ON\`/\`OFF\`.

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
- **Time-Series Data (Dữ liệu chuỗi thời gian) là gì?** Dữ liệu được ghi lại liên tục theo mốc thời gian (VD: nhiệt độ lúc 10:00:01, 10:00:04, 10:00:07...).
- **Time-Series Database (TSDB) là gì?** Cơ sở dữ liệu tối ưu riêng cho việc **ghi rất nhiều** theo thời gian và **truy vấn theo khoảng thời gian** (VD: **TimescaleDB**, **InfluxDB**).

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Khác biệt với SQL thường:** Khái niệm Hypertable, Retention Policy (tự xóa dữ liệu quá cũ), Downsampling (gom trung bình theo giờ/ngày).
- **Luồng Ingestion:** MQTT Broker → Python Worker → Validate (Pydantic) → Ghi vào DB.
- **Rule Engine:** Quy tắc tự động phát hiện bất thường (vượt ngưỡng, mất tín hiệu).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Kết nối Worker Python nhận dữ liệu từ \`sensor_sim.py\` và lưu vào SQLite hoặc PostgreSQL/TimescaleDB.
- [ ] Viết API \`GET /devices/{id}/history\` trả về lịch sử 20 lần đo gần nhất.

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
- **LLM (Large Language Model) là gì?** Mô hình ngôn ngữ lớn (như Gemini, GPT, Claude) được huấn luyện để hiểu và sinh ngôn ngữ tự nhiên dựa trên xác suất của các từ (**Tokens**).
- **AI Agent là gì?** Hệ thống sử dụng LLM làm "bộ não" để **tự suy luận, sử dụng công cụ bên ngoài (Tools), quan sát kết quả và lặp lại nhiều bước** cho đến khi hoàn thành mục tiêu.
- **Khác biệt cốt lõi:** Chatbot thường chỉ *trả lời văn bản*; **AI Agent** có thể *tự tra Database, gọi API, đọc cảm biến IoT và bấm nút bật quạt*.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Các khái niệm nhập môn:** Token, Context Window (giới hạn trí nhớ tạm), Temperature (độ sáng tạo vs chính xác).
- **Prompt Engineering cơ bản:** System Prompt (định vai trò & luật), User Prompt (yêu cầu), Few-shot (đưa ví dụ mẫu).
- **Structured Output:** Ép LLM trả về đúng định dạng JSON thay vì văn bản tự do để code Python đọc được.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Gọi Gemini API bằng Python (\`httpx\` hoặc SDK \`google-genai\`) gửi 1 System Prompt đóng vai kỹ sư IoT.
- [ ] Yêu cầu LLM trả về JSON đúng cấu trúc \`{"intent": "turn_on | query", "device": "..."}\` từ câu nói tự nhiên của người dùng.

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
- **Workflow là gì?** Hệ thống gọi LLM theo **đường đi lập trình sẵn** (bước 1 → bước 2 → bước 3), ổn định và dễ kiểm soát.
- **Autonomous Agent là gì?** Hệ thống để LLM **tự quyết định** bước tiếp theo là gì, nên gọi tool nào và khi nào dừng.
- **Ý nghĩa:** Theo tài liệu chuẩn của Anthropic, không phải lúc nào cũng cần Agent phức tạp — nắm 5 mẫu Workflow giúp giải quyết 80% bài toán với chi phí thấp và độ ổn định cao.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **5 mẫu Workflow chuẩn của Anthropic:**
  1. **Prompt Chaining:** Chia việc lớn thành chuỗi bước nhỏ nối tiếp nhau.
  2. **Routing:** Phân loại câu hỏi rồi đẩy sang luồng xử lý chuyên biệt.
  3. **Parallelization:** Chạy nhiều lệnh LLM song song rồi gộp kết quả.
  4. **Orchestrator–Workers:** 1 LLM quản lý chia việc động cho các LLM thợ.
  5. **Evaluator–Optimizer:** 1 LLM làm, 1 LLM chấm điểm & bắt sửa lại.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết **Routing Workflow** bằng Python: nhận câu hỏi người dùng, phân loại vào 1 trong 3 nhánh (\`đọc cảm biến\`, \`điều khiển thiết bị\`, \`hỏi kiến thức\`).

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
- **Tool Calling là gì?** Cơ chế cho phép LLM xuất ra yêu cầu *"Hãy chạy giúp tôi hàm X với tham số Y"*, sau đó code Python của bạn thực thi hàm đó và trả kết quả lại cho LLM.
- **Guardrails (Rào chắn an toàn) là gì?** Các quy tắc kiểm soát để AI không gọi nhầm lệnh nguy hiểm (VD: tự ý tắt điện toàn nhà khi chưa hỏi).

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Vòng lặp ReAct (Reason + Act):** Suy nghĩ → Gọi Tool → Nhận kết quả (Observation) → Suy nghĩ tiếp.
- **Thiết kế Tool chuẩn:** Tên hàm rõ ràng, mô tả (docstring) dễ hiểu cho LLM, validate tham số bằng Pydantic, trả lỗi rõ ràng để LLM tự sửa.
- **Human-in-the-loop:** Dừng lại hỏi người dùng xác nhận \`[Y/N]\` trước các hành động thay đổi trạng thái thật.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết Agent thuần Python có 2 tool: \`get_temp(room)\` và \`control_fan(state)\`.
- [ ] Cài đặt \`max_iterations = 5\` và yêu cầu người dùng bấm \`Y\` xác nhận trước khi gửi lệnh MQTT bật/tắt quạt.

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
- **State (Trạng thái) là gì?** Toàn bộ dữ liệu hiện tại của cuộc hội thoại/tác vụ (danh sách tin nhắn, biến tạm, kết quả tool) truyền qua lại giữa các bước.
- **Memory & RAG là gì?** Giúp Agent nhớ được cuộc trò chuyện trước (Short-term) và tra cứu tài liệu/thói quen cá nhân từ Vector Database (Long-term).

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **LangGraph:** Khái niệm **Node** (bước xử lý), **Edge** (đường nối), **Conditional Edge** (rẽ nhánh), **Checkpointer** (lưu trạng thái để pause/resume).
- **RAG (Retrieval-Augmented Generation):** Biến văn bản thành Vector (Embeddings) → lưu vào Vector DB (\`pgvector\`) → tìm đoạn liên quan nhất nhét vào Prompt.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Dùng **LangGraph** dựng sơ đồ 3 node (\`agent\`, \`tools\`, \`human_approval\`) cho trợ lý IoT.
- [ ] Lưu trạng thái theo \`thread_id\` để hỏi tiếp câu 2 mà Agent vẫn nhớ ngữ cảnh câu 1.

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
- **MCP (Model Context Protocol) là gì?** Chuẩn kết nối mở (ví như "cổng USB-C cho AI") giúp bất kỳ AI nào cũng cắm vào đọc dữ liệu và điều khiển hệ thống của bạn mà không cần viết lại code tích hợp.
- **Agent Evals là gì?** Phương pháp chấm điểm tự động xem Agent có chọn đúng tool và trả lời trung thực không.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Kiến trúc MCP:** **Host** (App/IDE) ↔ **Client** ↔ **Server** (nơi cung cấp năng lực) qua JSON-RPC 2.0 (\`stdio\` hoặc HTTP/SSE).
- **3 thành phần của MCP Server:** **Tools** (hành động AI tự gọi), **Resources** (dữ liệu đọc), **Prompts** (mẫu lệnh cho người dùng).
- **Evals:** Bộ dữ liệu chuẩn (Golden Dataset), đo tỷ lệ gọi đúng tool, kiểm soát token & độ trễ.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết \`iot_mcp_server.py\` bằng \`FastMCP\` cung cấp tool đọc nhiệt độ và bật/tắt quạt qua MQTT.
- [ ] Viết 10 câu test mẫu kiểm tra tỷ lệ Agent chọn đúng tool.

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
- **DevOps (Development + Operations) là gì?** Tập hợp văn hóa, quy trình và công cụ giúp **rút ngắn thời gian từ lúc viết code xong đến khi chạy ổn định trên máy chủ thật** một cách tự động và an toàn.
- **Ý nghĩa:** Không có DevOps, code của bạn chỉ chạy được trên máy cá nhân ("works on my machine"). DevOps giúp hệ thống IoT + Agent chạy 24/7, tự test, tự deploy và tự cảnh báo khi lỗi.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Vòng đời DevOps (SDLC):** Plan → Code → Build → Test → Release → Deploy → Operate → Monitor.
- **Kiến thức Mạng nhập môn (bắt buộc):**
  - **IP (Public vs Private / Localhost \`127.0.0.1\`)** là gì?
  - **Port (Cổng)** là gì? (VD: 80/443 cho Web, 1883 cho MQTT, 5432 cho Postgres).
  - **DNS & Domain** hoạt động thế nào? **Client–Server** và **HTTP/HTTPS** là gì?

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Kiểm tra IP máy, dùng lệnh \`ping\`, \`curl\`, và xem các port đang mở trên máy của bạn.
- [ ] Vẽ sơ đồ minh họa một request từ điện thoại đi qua DNS → IP → Port để tới được FastAPI server.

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
- **Linux là gì?** Hệ điều hành mã nguồn mở chạy trên hơn 90% máy chủ Cloud, Docker Container và thiết bị Edge (như Raspberry Pi).
- **SSH (Secure Shell) là gì?** Giao thức điều khiển máy chủ Linux từ xa qua dòng lệnh một cách mã hóa an toàn.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Cấu trúc thư mục Linux:** \`/\`, \`/home\`, \`/etc\` (cấu hình), \`/var/log\` (log hệ thống).
- **Lệnh cơ bản:** \`ls\`, \`cd\`, \`pwd\`, \`mkdir\`, \`cp\`, \`mv\`, \`rm\`, \`cat\`, \`grep\`, \`tail -f\`.
- **Phân quyền & Tiến trình:** \`chmod\`, \`chown\`, \`sudo\`; \`ps\`, \`htop\`, \`systemctl\` (quản lý dịch vụ nền), \`ufw\` (tường lửa).
- **Bash Script:** Tự động hóa các lệnh lặp đi lặp lại trong file \`.sh\`.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Cài đặt hoặc mở **WSL2 Ubuntu** trên Windows.
- [ ] Thực hành tạo thư mục, cấp quyền thực thi \`chmod +x\`, và viết file \`check.sh\` kiểm tra trạng thái các port.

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
- **Container là gì?** Một "chiếc hộp" đóng gói sẵn **code của bạn + Python + thư viện + cấu hình hệ thống** để chạy giống hệt nhau trên mọi máy tính hay server.
- **Khác gì Máy ảo (VM)?** VM giả lập cả một hệ điều hành nặng hàng GB; Container dùng chung nhân Linux với máy chủ nên nhẹ chỉ vài chục MB và khởi động trong 1 giây.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Image vs Container:** *Image* là bản thiết kế (khuôn đúc); *Container* là thực thể đang chạy từ Image đó.
- **Dockerfile:** File hướng dẫn từng bước đóng gói Image (\`FROM\`, \`WORKDIR\`, \`COPY\`, \`RUN\`, \`CMD\`, Multi-stage build).
- **Volume & Network:** Lưu dữ liệu bền vững (không mất khi tắt container) và cho các container nói chuyện với nhau.
- **Docker Compose:** File \`docker-compose.yml\` để bật tắt nhiều container cùng lúc chỉ bằng 1 lệnh.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết \`Dockerfile\` đóng gói FastAPI app ở Phần 1.
- [ ] Viết \`docker-compose.yml\` chạy chung **Mosquitto (MQTT) + FastAPI + Database** và test giao tiếp giữa chúng.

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
- **CI (Continuous Integration - Tích hợp liên tục) là gì?** Tự động kiểm tra cú pháp (lint) và chạy test mỗi khi bạn đẩy code lên Git để phát hiện lỗi ngay lập tức.
- **CD (Continuous Delivery/Deployment) là gì?** Tự động đóng gói Docker Image và đẩy lên server chạy phiên bản mới mà không cần làm thủ công.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **Giải phẫu 1 Pipeline (YAML):** Trigger (\`on: push\`), Runner (máy ảo chạy tạm), Jobs, Steps, Secrets (lưu mật khẩu/API key an toàn).
- **Container Registry (GHCR / Docker Hub):** Kho lưu trữ các Docker Image đã build xong.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo file \`.github/workflows/ci.yml\` cho repo Python của bạn: tự động chạy \`ruff check\` và \`pytest\` mỗi lần \`git push\`.
- [ ] Mở tab **Actions** trên GitHub để xem pipeline chạy xanh (Pass).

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
- **Reverse Proxy là gì?** "Người gác cổng" (như Nginx, Caddy) đứng trước các service của bạn để điều hướng tên miền, chống quá tải và gắn chứng chỉ bảo mật **HTTPS (SSL)**.
- **Monitoring / Observability là gì?** Hệ thống theo dõi sức khỏe server và ứng dụng theo thời gian thực để biết ngay khi có sự cố.

## 📖 PHẦN 1: LÝ THUYẾT CƠ BẢN (THEORY)
- **SSL/TLS & HTTPS:** Tại sao cần mã hóa đường truyền (đặc biệt khi gửi API Key hoặc lệnh IoT).
- **3 trụ cột Observability:** **Metrics** (biểu đồ CPU, RAM, Request/s), **Logs** (nhật ký lỗi), **Traces** (theo dõi đường đi 1 yêu cầu).
- **Prometheus & Grafana:** Prometheus đi thu thập số liệu (\`/metrics\`), Grafana vẽ biểu đồ và bắn cảnh báo về Telegram khi server lỗi.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Thêm \`prometheus\` + \`grafana\` vào \`docker-compose.yml\` để xem biểu đồ CPU/RAM và số request của FastAPI.
- [ ] Cấu hình thêm 1 Reverse Proxy (\`caddy\` hoặc \`nginx\`) đứng trước API.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
];
