export const CATEGORIES = [
  { id: "python", label: "🐍 1. Python (Nền tảng & Backend)", order: 1 },
  { id: "iot", label: "📡 2. IoT (Edge → MQTT → Cloud)", order: 2 },
  { id: "agent", label: "🤖 3. AI Agent (Workflows → MCP)", order: 3 },
  { id: "devops", label: "⚙️ 4. DevOps (Linux → CI/CD → Monitor)", order: 4 },
];

export const DEFAULT_NOTES = [
  // ==================== 1. PYTHON ====================
  {
    id: "py-01-packaging-typing",
    category: "python",
    title: "1.1 Kiến trúc Project, Môi trường (uv) & Type System",
    content: `# 1.1 Kiến trúc Project, Môi trường (uv) & Type System

> **🔗 Liên kết hệ thống:** Mọi service trong lộ trình (IoT Worker, MCP Server, AI Agent API) đều viết bằng Python chuẩn \`pyproject.toml\` để dễ test và đóng gói Docker ở Phần 4.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Quản lý môi trường & Packaging (PEP 517/621):** Vai trò của \`pyproject.toml\`, lockfile (\`uv.lock\`), virtual environment (\`.venv\`), tại sao \`uv\` thay thế \`pip + venv\`.
- **Static Typing trong Python:** Type hints cơ bản (\`list[str]\`, \`dict[str, Any]\`, \`T | None\`), \`TypedDict\`, \`Protocol\` (structural subtyping).
- **Data Modeling & Validation:** So sánh \`@dataclass\` (nhẹ, nội bộ) vs \`Pydantic BaseModel\` (validate dữ liệu đầu vào từ cảm biến IoT & JSON từ LLM).
- **Code Quality:** Quy chuẩn PEP 8, vai trò của Linter & Formatter (\`ruff\`).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Cài đặt \`uv\`, khởi tạo project \`iot-agent-core\` bằng \`uv init\`, thêm \`pydantic\` và \`ruff\`.
- [ ] Viết schema \`TelemetryPayload\` và \`DeviceCommand\` bằng Pydantic v2 (có ràng buộc \`Field(ge=..., le=...)\` và \`Literal["ON", "OFF"]\`).
- [ ] Chạy \`uv run ruff check .\` và \`uv run ruff format .\` đảm bảo 0 lỗi.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-02-asyncio",
    category: "python",
    title: "1.2 Concurrency: Asyncio Event Loop & Queue",
    content: `# 1.2 Concurrency: Asyncio Event Loop & Queue

> **🔗 Liên kết hệ thống:** Hệ thống phải vừa lắng nghe MQTT từ cảm biến (Phần 2), vừa gọi API LLM (Phần 3) cùng lúc mà không bị treo.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Concurrency vs Parallelism:** Phân biệt CPU-bound vs I/O-bound, GIL (Global Interpreter Lock), khi nào dùng \`threading\`, \`multiprocessing\`, và \`asyncio\`.
- **Cơ chế Event Loop:** Coroutine (\`async def\`), \`await\`, Task (\`asyncio.create_task\`), \`asyncio.gather\`, \`TaskGroup\` (Python 3.11+).
- **Giao tiếp bất đồng bộ:** \`asyncio.Queue\` (mô hình Producer–Consumer chống nghẽn cổ chai), \`httpx.AsyncClient\` (connection pooling, timeout, retry).
- **Graceful Shutdown:** Bắt tín hiệu \`SIGINT\` / \`SIGTERM\` để đóng kết nối DB/MQTT sạch sẽ trước khi container tắt.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết chương trình Producer–Consumer bằng \`asyncio.Queue\`: 2 producer giả lập đọc cảm biến mỗi 1s, 1 consumer xử lý và in log.
- [ ] Dùng \`httpx.AsyncClient\` + \`asyncio.gather\` gọi song song 3 API công khai, đo tổng thời gian chạy so với gọi tuần tự.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-03-fastapi",
    category: "python",
    title: "1.3 Web Service: FastAPI, Config & Structured Logging",
    content: `# 1.3 Web Service: FastAPI, Config & Structured Logging

> **🔗 Liên kết hệ thống:** Tạo lớp API trung tâm nhận lệnh từ người dùng/UI, giao tiếp với Database và điều phối AI Agent.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **ASGI vs WSGI:** Tại sao FastAPI (ASGI/Starlette) phù hợp cho WebSocket, Streaming LLM (SSE) và tác vụ bất đồng bộ.
- **Kiến trúc phân tầng:** Tách \`routers/\` (HTTP), \`schemas/\` (Pydantic), \`services/\` (Business Logic), \`core/config.py\` (\`pydantic-settings\` đọc \`.env\`).
- **Dependency Injection & Lifespan:** Cơ chế \`Depends()\` và \`@asynccontextmanager lifespan\` để khởi tạo/đóng DB & MQTT Client.
- **Observability cơ bản:** Tại sao không dùng \`print()\` trong production; chuẩn hóa \`logging\` (level, format, correlation ID).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Dựng FastAPI app theo cấu trúc phân tầng, có \`GET /health\` và \`POST /api/v1/commands\`.
- [ ] Cấu hình \`pydantic-settings\` đọc \`MQTT_HOST\`, \`LLM_API_KEY\` từ file \`.env\`.
- [ ] Cấu hình \`logging\` ghi log có timestamp và level cho toàn bộ request.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "py-04-testing",
    category: "python",
    title: "1.4 Kiểm thử tự động (pytest) & Mocking",
    content: `# 1.4 Kiểm thử tự động (pytest) & Mocking

> **🔗 Liên kết hệ thống:** Toàn bộ test viết ở đây sẽ chạy tự động trong GitHub Actions CI/CD (Phần 4) mỗi khi push code.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Test Pyramid:** Unit Test (nhanh, cô lập) vs Integration Test vs End-to-End Test.
- **Hệ sinh thái \`pytest\`:** Test discovery (\`test_*.py\`), Assertions, \`pytest.raises\`, Fixtures (\`scope="function" | "module"\`), Parametrize.
- **Test Code Bất đồng bộ:** \`pytest-asyncio\` và \`httpx.AsyncClient\` (hoặc \`TestClient\`) để test FastAPI.
- **Test Doubles (Mocking):** \`unittest.mock.AsyncMock\`, \`monkeypatch\` để giả lập LLM API hoặc MQTT Broker khi chạy test offline.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết unit test cho \`TelemetryPayload\` (cả dữ liệu hợp lệ và vượt ngưỡng gây \`ValidationError\`).
- [ ] Viết integration test cho endpoint \`GET /health\` và \`POST /api/v1/commands\` (mock hàm gửi MQTT).
- [ ] Chạy \`uv run pytest -v\` pass 100%.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 2. IOT ====================
  {
    id: "iot-01-edge-hardware",
    category: "iot",
    title: "2.1 Nền tảng Edge: Cảm biến, Vi điều khiển & Buses",
    content: `# 2.1 Nền tảng Edge: Cảm biến, Vi điều khiển & Buses

> **🔗 Liên kết hệ thống:** Hiểu tầng vật lý (Edge) nơi dữ liệu thực tế được sinh ra trước khi đi vào mạng và lên AI Agent.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Cảm biến & Cơ cấu chấp hành (Transducers & Actuators):** Cảm biến Analog vs Digital (DHT22, BME280, PIR, MQ-2); Relay, Servo, PWM điều khiển tốc độ/độ sáng.
- **Chuyển đổi tín hiệu:** Khái niệm ADC (Analog-to-Digital Conversion), điện trở kéo lên/kéo xuống (Pull-up/Pull-down), lọc nhiễu cơ bản.
- **Hệ sinh thái Vi điều khiển:** So sánh Arduino (8-bit) vs **ESP32** (32-bit, Wi-Fi/BLE) vs Raspberry Pi (SBC chạy Linux).
- **Giao tiếp phần cứng (Buses):** Nguyên lý **GPIO**, **PWM**, **UART** (Serial), **I2C** (SDA/SCL), **SPI** (MOSI/MISO/SCLK/CS).
- **Quản lý năng lượng:** Light Sleep / Deep Sleep cho thiết bị dùng pin.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Vẽ sơ đồ đấu nối (hoặc mô phỏng trên **Wokwi.com** — trình giả lập ESP32 miễn phí trên web) gồm: ESP32 + cảm biến DHT22 + 1 LED/Relay.
- [ ] Viết chương trình đọc nhiệt độ/độ ẩm (MicroPython hoặc C++/Arduino) và in ra Serial Monitor mỗi 2 giây.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-02-mqtt",
    category: "iot",
    title: "2.2 Giao thức MQTT & Mosquitto Broker",
    content: `# 2.2 Giao thức MQTT & Mosquitto Broker

> **🔗 Liên kết hệ thống:** MQTT là "xương sống" kết nối thiết bị IoT với Backend Python (Phần 1) và AI Agent (Phần 3).

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Kiến trúc Publish / Subscribe:** Tách rời Producer (cảm biến) và Consumer (backend/dashboard) thông qua **Broker**; so sánh MQTT vs HTTP REST.
- **Cấu trúc Topic:** Phân cấp bằng \`/\` (VD: \`home/livingroom/sensor/temp\`), ký tự đại diện \`+\` (1 cấp) và \`#\` (nhiều cấp).
- **Quality of Service (QoS):**
  - \`QoS 0\`: At most once (gửi và quên).
  - \`QoS 1\`: At least once (có xác nhận PUBACK — chuẩn dùng phổ biến).
  - \`QoS 2\`: Exactly once (bắt tay 4 bước).
- **Cơ chế tin cậy & Trạng thái:** Clean Session, **Retained Message** (giữ giá trị cuối), **Last Will and Testament (LWT)** (báo thiết bị rớt mạng đột ngột).
- **Bảo mật Broker:** Xác thực Username/Password, phân quyền ACL theo Topic, mã hóa TLS (port 8883).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Chạy **Eclipse Mosquitto** bằng Docker (\`eclipse-mosquitto:2\`), cấu hình file \`mosquitto.conf\` bật port 1883.
- [ ] Dùng **MQTTX** (hoặc \`mosquitto_sub\` / \`mosquitto_pub\`) test wildcard \`home/#\`, test Retained Message và test LWT khi ngắt kết nối đột ngột.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-03-edge-gateway",
    category: "iot",
    title: "2.3 Edge Gateway & Giả lập hệ thống bằng Python",
    content: `# 2.3 Edge Gateway & Giả lập hệ thống bằng Python

> **🔗 Liên kết hệ thống:** Dùng kiến thức Python Async (Phần 1) để viết thiết bị giả lập và Edge Gateway chạy mượt mà trên máy trước khi nối phần cứng thật.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Vai trò của Edge Gateway:** Thu thập dữ liệu cục bộ, lọc nhiễu/downsampling, đệm dữ liệu (local buffering) khi mất Internet, chuyển đổi giao thức (Modbus/Serial → MQTT).
- **Thiết kế Payload chuẩn:** JSON vs Binary (CBOR/Protobuf), quy ước schema chung cho Telemetry (\`device_id, ts, metrics\`) và Command (\`cmd_id, action, params\`).
- **Tích hợp Python + MQTT:** Thư viện \`aiomqtt\` (async) và \`paho-mqtt\`, cơ chế tự kết nối lại (exponential backoff reconnect).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết \`sim_devices.py\` bằng Python (\`aiomqtt\`): giả lập 2 cảm biến nhiệt độ gửi JSON mỗi 3s và 1 thiết bị Quạt nhận lệnh \`ON/OFF\`.
- [ ] Viết \`edge_gateway.py\`: nhận dữ liệu, lọc bỏ giá trị nhiễu (VD: \`temp < -20\` hoặc \`> 80\`), tính trung bình trượt và đẩy tiếp lên topic \`gateway/clean/telemetry\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "iot-04-cloud-timeseries",
    category: "iot",
    title: "2.4 Cloud Ingestion, Time-Series DB & Cảnh báo",
    content: `# 2.4 Cloud Ingestion, Time-Series DB & Cảnh báo

> **🔗 Liên kết hệ thống:** Đưa dữ liệu IoT vào cơ sở dữ liệu chuyên dụng để vừa vẽ biểu đồ Grafana (Phần 4), vừa làm dữ liệu lịch sử cho AI Agent (Phần 3).

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Time-Series Database (TSDB):** Tại sao dữ liệu cảm biến liên tục cần **TimescaleDB** (trên PostgreSQL) hoặc **InfluxDB** thay vì bảng SQL thông thường (Hypertable, Compression, Retention Policy).
- **Pipeline Ingestion:** Broker MQTT → Consumer Worker → Validate (Pydantic) → Batch Insert vào DB.
- **Rule Engine & Alerting:** Phát hiện vượt ngưỡng theo cửa sổ thời gian (tránh báo giả), cơ chế Cooldown / Deduplication.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Dựng PostgreSQL/TimescaleDB bằng Docker, tạo bảng \`telemetry\` lưu \`time, device_id, metric, value\`.
- [ ] Kết nối FastAPI Worker subscribe topic sạch từ Bài 2.3 và ghi vào DB.
- [ ] Viết rule: nếu \`temp > 33°C\` trong 3 lần liên tiếp thì ghi log cảnh báo và tạo API \`GET /devices/{id}/history\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 3. AI AGENT ====================
  {
    id: "agent-01-workflows-vs-agents",
    category: "agent",
    title: "3.1 Kiến trúc cốt lõi: Workflows vs Agents (Anthropic)",
    content: `# 3.1 Kiến trúc cốt lõi: Workflows vs Agents (Anthropic)

> **🔗 Liên kết hệ thống:** Trước khi viết Agent điều khiển IoT, cần hiểu ranh giới giữa *Workflow cố định* và *Agent tự chủ* theo chuẩn bài giảng **Building Effective Agents** của Anthropic.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Phân biệt 2 trường phái:**
  - **Workflows:** LLM và công cụ được điều phối theo **luồng code định sẵn** (deterministic) → ưu tiên độ tin cậy, dễ dự đoán.
  - **Agents:** LLM **tự quyết định** quy trình và công cụ cần gọi dựa trên phản hồi từ môi trường (dynamic).
- **Nguyên tắc vàng:** Luôn bắt đầu từ giải pháp đơn giản nhất (Prompt → Workflow), chỉ dùng Agent tự chủ khi bài toán thực sự cần sự linh hoạt mở.
- **5 mẫu Workflow chuẩn (Composable Patterns):**
  1. *Prompt Chaining* (chuỗi tuần tự + gate kiểm tra)
  2. *Routing* (phân loại input → nhánh chuyên biệt)
  3. *Parallelization* (sectioning / voting song song)
  4. *Orchestrator–Workers* (chia việc động & tổng hợp)
  5. *Evaluator–Optimizer* (vòng lặp tự phê bình & sửa)

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết ví dụ **Routing Workflow** bằng Python: phân loại câu hỏi người dùng thành 3 nhánh: \`tra_cuu_cam_bien\`, \`dieu_khien_thiet_bi\`, hoặc \`hoi_dap_chung\`.
- [ ] Viết ví dụ **Prompt Chaining** có 1 cổng kiểm tra (gate) bằng Pydantic trước khi sang bước tiếp theo.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-02-tools-loop",
    category: "agent",
    title: "3.2 Tool Design, Agent Loop & Guardrails",
    content: `# 3.2 Tool Design, Agent Loop & Guardrails

> **🔗 Liên kết hệ thống:** Biến các hàm Python đọc DB (Bài 2.4) và gửi lệnh MQTT (Bài 2.3) thành **Tools** để AI Agent sử dụng an toàn.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Tool Design như thiết kế UI cho LLM (Agent-Computer Interface):** Đặt tên rõ nghĩa, docstring chi tiết, type & enum tường minh (Pydantic/JSON Schema), tránh tạo quá nhiều tool chồng chéo.
- **Vòng lặp Agent (ReAct Loop):** Thought → Tool Call → Thực thi hàm → Trả Observation (kể cả thông báo lỗi để LLM tự sửa tham số) → Lặp lại cho tới khi xong hoặc chạm \`max_iterations\`.
- **An toàn & Guardrails:** Phân quyền Tool (*Read-only* vs *Mutating/Destructive*), cơ chế **Human-in-the-loop** (bắt buộc xác nhận trước khi tắt nguồn/mở khóa).

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết vòng lặp Agent thuần Python (không dùng framework) với 2 tool: \`get_latest_telemetry(device_id)\` và \`set_device_state(device_id, state)\`.
- [ ] Cài đặt \`max_iterations = 5\` và bước xác nhận \`[y/N]\` khi Agent gọi \`set_device_state\`.
- [ ] Test trường hợp nhập sai \`device_id\` để kiểm tra Agent tự đọc lỗi và hỏi lại/sửa tham số.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-03-langgraph-memory",
    category: "agent",
    title: "3.3 Stateful Agent (LangGraph) & Memory",
    content: `# 3.3 Stateful Agent (LangGraph) & Memory

> **🔗 Liên kết hệ thống:** Đưa Agent từ script chạy 1 lần thành dịch vụ có trạng thái, nhớ ngữ cảnh hội thoại và thói quen người dùng.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Đồ thị trạng thái (StateGraph):** \`State\` (TypedDict/Pydantic), \`Nodes\`, \`Edges\`, \`Conditional Edges\` (rẽ nhánh dựa trên trạng thái).
- **Short-term Memory (Session):** Cơ chế **Checkpointer** lưu trạng thái từng bước theo \`thread_id\` (PostgreSQL/Redis/SQLite) giúp tạm dừng (interrupt cho Human-in-the-loop) và chạy tiếp (resume).
- **Long-term Memory:** Lưu tri thức/sở thích dài hạn (VD: *"Phòng ngủ thích 26°C"*) bằng Vector DB (\`pgvector\`) hoặc Key-Value Store.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Chuyển Agent ở Bài 3.2 sang **LangGraph** với ít nhất 3 node: \`agent_node\`, \`tool_node\`, \`approval_node\`.
- [ ] Tích hợp Checkpointer theo \`thread_id\` để Agent nhớ được thiết bị bạn vừa nhắc ở câu trước.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-04-mcp",
    category: "agent",
    title: "3.4 Model Context Protocol (MCP)",
    content: `# 3.4 Model Context Protocol (MCP)

> **🔗 Liên kết hệ thống:** Chuẩn hóa toàn bộ hệ thống IoT thành một **MCP Server** độc lập để mọi AI Client (IDE, Chatbot, LangGraph Agent) đều kết nối được ngay.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Kiến trúc Client–Server (JSON-RPC 2.0):** Phân biệt **Host** (ứng dụng AI), **Client** (kết nối 1:1), và **Server** (cung cấp năng lực).
- **Transport Layer:** \`stdio\` (chạy tiến trình cục bộ) vs \`Streamable HTTP / SSE\` (chạy qua mạng/Docker).
- **3 Primitives cốt lõi của MCP:**
  1. **Tools** (*Model-controlled*): Hành động thực thi (\`tools/call\`) — VD: bật/tắt quạt.
  2. **Resources** (*Application-controlled*): Dữ liệu chỉ đọc theo URI (\`resources/read\`) — VD: \`iot://devices/list\`.
  3. **Prompts** (*User-controlled*): Mẫu quy trình (\`prompts/get\`) — VD: kiểm tra sức khỏe hệ thống IoT.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Dùng Python MCP SDK (\`FastMCP\`) viết \`iot_mcp_server.py\` expose đủ cả 3 thành phần: 2 Tools, 1 Resource (\`iot://devices\`), 1 Prompt.
- [ ] Test server bằng **MCP Inspector** (hoặc kết nối từ Agent/IDE) để gọi thử tool đọc cảm biến và điều khiển quạt.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "agent-05-evals",
    category: "agent",
    title: "3.5 Đánh giá Agent (Evals), Tracing & Chi phí",
    content: `# 3.5 Đánh giá Agent (Evals), Tracing & Chi phí

> **🔗 Liên kết hệ thống:** Đảm bảo Agent không bịa thông số cảm biến và không gọi nhầm lệnh trước khi đưa vào vận hành 24/7.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Tại sao Unit Test truyền thống chưa đủ:** Đường đi của Agent là phi tuyến tính (non-deterministic).
- **Tracing & Observability:** Ghi lại toàn bộ trace: Prompt → Token usage → Tool calls → Latency → Final answer.
- **Xây dựng bộ Evals:** Golden Dataset (input + tool kỳ vọng + điều kiện đạt), Code-based graders (check đúng tên tool/JSON) vs LLM-as-a-Judge.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo bộ 10 kịch bản test (\`eval_dataset.json\`) gồm cả câu hỏi bình thường, câu ra lệnh điều khiển, và câu gài bẫy (thiết bị không tồn tại).
- [ ] Viết script chạy eval đo **Tool Selection Accuracy (%)**, tổng token và thời gian trung bình mỗi lượt.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },

  // ==================== 4. DEVOPS ====================
  {
    id: "devops-01-linux",
    category: "devops",
    title: "4.1 Hệ điều hành Linux, Shell & Networking",
    content: `# 4.1 Hệ điều hành Linux, Shell & Networking

> **🔗 Liên kết hệ thống:** Làm chủ môi trường máy chủ (VPS / Raspberry Pi Edge) nơi toàn bộ container IoT và Agent sẽ chạy.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Linux Filesystem & Quyền:** Cấu trúc \`/etc\`, \`/var\`, \`/home\`, phân quyền \`chmod\`, \`chown\`, \`sudo\`.
- **Quản lý tiến trình & Log:** \`ps\`, \`top/htop\`, \`kill\`, \`systemctl\` (systemd services), \`journalctl\`, lọc log bằng \`grep\`, \`awk\`, \`tail -f\`.
- **Networking cơ bản:** IP, Port, DNS, kiểm tra kết nối (\`ss -tulnp\`, \`curl\`, \`ping\`), SSH Key authentication, Firewall (\`ufw\`).
- **Bash Scripting:** Biến, vòng lặp, điều kiện, exit code (\`$?\`), \`cron\` lập lịch.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Trên Ubuntu (WSL2 hoặc VM/VPS): tạo user không phải root, cấu hình đăng nhập SSH bằng Key.
- [ ] Viết 1 bash script \`check_services.sh\` kiểm tra port 1883 (MQTT) và 8000 (FastAPI) có đang mở không và ghi log ra file.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-02-docker",
    category: "devops",
    title: "4.2 Containers: Docker & Docker Compose",
    content: `# 4.2 Containers: Docker & Docker Compose

> **🔗 Liên kết hệ thống:** Đóng gói toàn bộ kiến trúc 3 phần trước (Mosquitto + TimescaleDB + Python IoT Worker + AI Agent/MCP) thành 1 hệ thống thống nhất.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Kiến trúc Container:** So sánh VM vs Container (Linux Namespaces, cgroups, UnionFS).
- **Dockerfile tối ưu:** Layer caching, **Multi-stage build**, chọn base image gọn (\`python:3.12-slim\`), \`.dockerignore\`, chạy bằng non-root user.
- **Lưu trữ & Mạng:** **Volumes** vs **Bind Mounts** (giữ dữ liệu DB/Mosquitto khi xóa container), Bridge Network (container gọi nhau bằng service name).
- **Docker Compose:** Orchestrate nhiều service, \`healthcheck\`, \`depends_on: condition: service_healthy\`, \`restart: unless-stopped\`.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Viết Multi-stage \`Dockerfile\` cho Python FastAPI + AI Agent (có \`HEALTHCHECK\`, non-root user).
- [ ] Viết \`docker-compose.yml\` chạy trọn bộ 4 service: \`mosquitto\`, \`timescaledb\`, \`iot-backend\`, \`ai-agent\`.
- [ ] Kiểm tra các container giao tiếp nội bộ qua tên service và dữ liệu không mất khi \`docker compose down && up -d\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-03-cicd",
    category: "devops",
    title: "4.3 CI/CD Pipeline với GitHub Actions",
    content: `# 4.3 CI/CD Pipeline với GitHub Actions

> **🔗 Liên kết hệ thống:** Tự động hóa quy trình kiểm tra chất lượng code (Phần 1) và đóng gói Docker Image (Bài 4.2) mỗi khi đẩy code lên Git.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Khái niệm CI vs CD:** Continuous Integration (merge code thường xuyên + auto test) vs Continuous Delivery/Deployment (tự động build & phát hành).
- **Cấu trúc GitHub Actions:** Events (\`push\`, \`pull_request\`), Runners, Jobs, Steps, Marketplace Actions, Cache dependencies, GitHub Secrets.
- **Container Registry:** Lưu và đánh tag Docker Image (semver / git SHA) trên **GHCR** (\`ghcr.io\`) hoặc Docker Hub.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Tạo \`.github/workflows/ci-cd.yml\`:
  - Job 1 (**CI**): Cài \`uv\`, chạy \`ruff check\` và \`pytest\`.
  - Job 2 (**Build & Push**): Chỉ chạy khi Job 1 pass và push vào \`main\` → build Docker Image và đẩy lên \`ghcr.io\`.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-04-deploy-proxy",
    category: "devops",
    title: "4.4 Deploy Server, Reverse Proxy & Bảo mật HTTPS",
    content: `# 4.4 Deploy Server, Reverse Proxy & Bảo mật HTTPS

> **🔗 Liên kết hệ thống:** Đưa hệ thống IoT + Agent ra môi trường thực tế an toàn, truy cập được từ điện thoại qua HTTPS.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **Reverse Proxy:** Vai trò của **Nginx** / **Caddy** / **Traefik** (định tuyến theo domain/path, nén gzip, rate limit, SSL termination).
- **HTTPS & TLS:** Chứng chỉ Let's Encrypt (tự động gia hạn), bảo mật giao tiếp MQTT qua TLS (MQTTS).
- **Quản lý Secrets:** Không commit \`.env\` lên Git, tách cấu hình dev/prod.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Thêm service \`caddy\` (hoặc \`nginx\`) vào \`docker-compose.yml\` làm Reverse Proxy đứng trước FastAPI và MCP Server.
- [ ] Đóng toàn bộ port nội bộ (DB 5432), chỉ mở port HTTP/HTTPS (80/443) và MQTT/MQTTS cần thiết.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
  {
    id: "devops-05-monitoring",
    category: "devops",
    title: "4.5 Monitoring, Logging & Alerting (Observability)",
    content: `# 4.5 Monitoring, Logging & Alerting (Observability)

> **🔗 Liên kết hệ thống:** Quan sát sức khỏe toàn bộ hệ thống Capstone: từ CPU server, số tin nhắn IoT mỗi giây đến độ trễ của AI Agent.

## 📖 PHẦN 1: LÝ THUYẾT (THEORY)
- **3 trụ cột của Observability:** **Metrics** (số liệu theo thời gian), **Logs** (sự kiện chi tiết), **Traces** (luồng đi qua nhiều service).
- **Kiến trúc Prometheus + Grafana:** Cơ chế *Pull/Scrape* \`/metrics\` của Prometheus, PromQL cơ bản, vẽ Dashboard trên Grafana.
- **Quản lý Log tập trung:** Thu thập log Docker bằng **Loki + Promtail** (hoặc Dozzle cho hệ thống nhỏ).
- **Alerting:** Thiết lập rule cảnh báo (Service down, CPU > 85%, thiết bị IoT offline > 5 phút) gửi về Telegram/Slack.

## 🛠️ PHẦN 2: THỰC HÀNH (PRACTICE LAB)
- [ ] Gắn \`prometheus-fastapi-instrumentator\` vào FastAPI để mở endpoint \`/metrics\`.
- [ ] Thêm \`prometheus\` và \`grafana\` vào \`docker-compose.yml\`.
- [ ] Tạo 1 Dashboard trên Grafana hiển thị: CPU/RAM server, Request/s của API, và biểu đồ nhiệt độ IoT từ TimescaleDB.

## 📝 GHI CHÚ CỦA TÔI
- 
`,
  },
];
