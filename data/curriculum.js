export const CATEGORIES = [
  { id: "python", label: "🐍 Python (Nền tảng)", order: 1 },
  { id: "iot", label: "📡 IoT (Từ giả lập → thật)", order: 2 },
  { id: "agent", label: "🤖 AI Agent (Tự chủ)", order: 3 },
  { id: "devops", label: "⚙️ DevOps (Vận hành)", order: 4 },
];

export const DEFAULT_NOTES = [
  // ================= PYTHON =================
  {
    id: "py-01-setup-typing",
    category: "python",
    title: "1.1 Môi trường uv, Cấu trúc Project & Pydantic v2",
    content: `# 1.1 Môi trường uv, Cấu trúc Project & Pydantic v2

> **🎯 Mục tiêu:** Làm chủ cách khởi tạo project Python chuẩn hiện đại, quản lý dependency sạch sẽ và validate dữ liệu chặt chẽ.

## 📌 Các mục cần học & tự ghi chú
- **Quản lý môi trường với \`uv\`:** \`uv init\`, \`uv add\`, \`uv run\`, \`pyproject.toml\`, \`uv.lock\`
- **Lint & Format:** Cấu hình và chạy \`ruff check\` / \`ruff format\`
- **Type Hints cơ bản:** \`list[str]\`, \`dict[str, Any]\`, \`Optional\`, \`Union\` (\`|\`)
- **Mô hình dữ liệu:** Phân biệt \`dataclass\` và \`Pydantic BaseModel\` (Field, validator, \`model_dump_json\`)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Khởi tạo 1 project Python mới bằng \`uv\`
- [ ] Viết model \`SensorReading\` (device_id, temperature, humidity, timestamp) bằng Pydantic v2 có kiểm tra ngưỡng hợp lệ

## 📝 Ghi chú bài học của tôi
- *(Gõ nội dung bạn tự học và dán ảnh minh họa vào đây...)*
`,
  },
  {
    id: "py-02-asyncio",
    category: "python",
    title: "1.2 Asyncio, Queue & Xử lý bất đồng bộ",
    content: `# 1.2 Asyncio, Queue & Xử lý bất đồng bộ

> **🎯 Mục tiêu:** Hiểu và viết được chương trình chạy đồng thời nhiều tác vụ I/O (nhận dữ liệu cảm biến, gọi API LLM, ghi DB).

## 📌 Các mục cần học & tự ghi chú
- **Cơ chế Event Loop:** \`async def\`, \`await\`, coroutine vs task
- **Chạy song song:** \`asyncio.create_task\`, \`asyncio.gather\`, xử lý \`TimeoutError\`
- **Mô hình Producer – Consumer:** \`asyncio.Queue\` để tách luồng nhận tin và luồng xử lý
- **HTTP Client bất đồng bộ:** Dùng \`httpx.AsyncClient\` (retry, timeout)
- **Graceful Shutdown:** Bắt tín hiệu dừng (\`SIGINT\`/\`SIGTERM\`) để đóng kết nối an toàn

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết script tạo 3 tác vụ giả lập gửi dữ liệu vào \`asyncio.Queue\` và 1 worker đọc ra xử lý
- [ ] Dùng \`httpx.AsyncClient\` gọi song song 3 API công khai bằng \`asyncio.gather\`

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "py-03-fastapi",
    category: "python",
    title: "1.3 FastAPI, Config & Structured Logging",
    content: `# 1.3 FastAPI, Config & Structured Logging

> **🎯 Mục tiêu:** Xây dựng Backend Service Python chuẩn chỉnh để làm cầu nối giữa IoT và AI Agent.

## 📌 Các mục cần học & tự ghi chú
- **Cấu trúc thư mục FastAPI:** Tách \`routers/\`, \`schemas/\`, \`services/\`, \`core/config.py\`
- **Quản lý cấu hình:** Dùng \`pydantic-settings\` đọc biến môi trường từ \`.env\`
- **Lifecycle:** \`lifespan\` (khởi tạo/đóng kết nối DB, MQTT khi server bật/tắt)
- **Background & Realtime:** \`BackgroundTasks\`, \`WebSocket\` hoặc \`SSE\`
- **Logging:** Cấu hình \`logging\` chuẩn (level INFO/WARNING/ERROR, format JSON hoặc timestamp rõ ràng)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Tạo FastAPI service có endpoint \`GET /health\` và \`POST /telemetry\` (validate bằng Pydantic)
- [ ] Thay toàn bộ \`print()\` bằng \`logger.info()\` / \`logger.error()\`

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "py-04-testing",
    category: "python",
    title: "1.4 Testing với pytest & Mock",
    content: `# 1.4 Testing với pytest & Mock

> **🎯 Mục tiêu:** Đảm bảo code chạy đúng trước khi đẩy lên GitHub Actions (CI/CD).

## 📌 Các mục cần học & tự ghi chú
- **Cơ bản về \`pytest\`:** Quy tắc đặt tên file \`test_*.py\`, \`assert\`, \`pytest.raises\`
- **Fixtures:** Dùng \`@pytest.fixture\` tái sử dụng dữ liệu test / TestClient
- **Test Async:** Cấu hình và dùng \`pytest-asyncio\`
- **Mocking:** Dùng \`unittest.mock\` / \`monkeypatch\` giả lập API LLM hoặc MQTT Broker khi test

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết ít nhất 5 unit test cho các Pydantic model và FastAPI endpoint ở bài trước
- [ ] Chạy \`uv run pytest\` và \`uv run ruff check .\` đạt 0 lỗi

## 📝 Ghi chú bài học của tôi
- 
`,
  },

  // ================= IOT =================
  {
    id: "iot-01-architecture",
    category: "iot",
    title: "2.1 Kiến trúc IoT & Giao thức truyền tin",
    content: `# 2.1 Kiến trúc IoT & Giao thức truyền tin

> **🎯 Mục tiêu:** Nắm bức tranh toàn cảnh cách một thiết bị vật lý nói chuyện với server và AI.

## 📌 Các mục cần học & tự ghi chú
- **4 tầng kiến trúc IoT:** Thiết bị/Cảm biến (Edge) → Gateway/Network → Broker/Backend → Ứng dụng/AI
- **So sánh giao thức:** HTTP REST vs WebSocket vs **MQTT** vs CoAP (tại sao IoT ưu tiên MQTT?)
- **Định dạng dữ liệu:** JSON vs Binary (tối ưu băng thông & pin)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Vẽ sơ đồ luồng dữ liệu cho bài toán *Phòng thông minh* (Cảm biến nhiệt độ + Quạt/Đèn)
- [ ] Thiết kế quy ước đặt tên MQTT Topic (ví dụ: \`home/{room}/{device}/telemetry\` và \`.../cmd\`)

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "iot-02-mqtt-broker",
    category: "iot",
    title: "2.2 MQTT & Mosquitto Broker",
    content: `# 2.2 MQTT & Mosquitto Broker

> **🎯 Mục tiêu:** Cài đặt và làm chủ giao thức cốt lõi của IoT bằng Mosquitto Broker.

## 📌 Các mục cần học & tự ghi chú
- **Mô hình Pub/Sub:** Publisher, Subscriber, Broker
- **Topic & Wildcards:** Phân cấp bằng \`/\`, ký tự đại diện \`+\` (1 cấp) và \`#\` (nhiều cấp)
- **Độ tin cậy (QoS):** QoS 0 (tối đa 1 lần), QoS 1 (ít nhất 1 lần), QoS 2 (chính xác 1 lần)
- **Tính năng nâng cao:** Retained Message, Last Will and Testament (LWT - báo mất kết nối)
- **Bảo mật cơ bản:** Cấu hình username/password trên \`mosquitto.conf\`

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Chạy Mosquitto Broker bằng Docker (\`eclipse-mosquitto\`)
- [ ] Dùng MQTTX (hoặc \`mosquitto_pub\` / \`mosquitto_sub\`) thử gửi và nhận tin nhắn với QoS 1 và Retained flag

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "iot-03-python-simulator",
    category: "iot",
    title: "2.3 Giả lập thiết bị IoT bằng Python",
    content: `# 2.3 Giả lập thiết bị IoT bằng Python

> **🎯 Mục tiêu:** Chưa cần mua mạch thật vẫn lập trình và test được toàn bộ luồng IoT end-to-end.

## 📌 Các mục cần học & tự ghi chú
- **Thư viện MQTT cho Python:** \`paho-mqtt\` (sync) và \`aiomqtt\` (async)
- **Viết Sensor Node:** Đọc/sinh dữ liệu giả lập, đóng gói JSON, publish định kỳ
- **Viết Actuator Node:** Subscribe topic lệnh (\`cmd\`), parse JSON và đổi trạng thái thiết bị (ON/OFF)
- **Xử lý sự cố:** Auto-reconnect khi rớt mạng, heartbeat (báo thiết bị còn sống)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết \`sensor_sim.py\` gửi nhiệt độ/độ ẩm mỗi 3 giây lên Mosquitto
- [ ] Viết \`fan_sim.py\` lắng nghe lệnh \`{"state": "ON"}\` / \`{"state": "OFF"}\` và in ra trạng thái quạt

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "iot-04-storage-alert",
    category: "iot",
    title: "2.4 Lưu trữ dữ liệu & Rule cảnh báo",
    content: `# 2.4 Lưu trữ dữ liệu & Rule cảnh báo

> **🎯 Mục tiêu:** Thu thập dữ liệu từ Broker về Backend để lưu lịch sử và xử lý ngưỡng tự động.

## 📌 Các mục cần học & tự ghi chú
- **Bridge MQTT → Backend:** Worker Python subscribe \`home/+/+/telemetry\`
- **Database cho IoT:** Lưu chuỗi thời gian với PostgreSQL / TimescaleDB (hoặc SQLite khi học)
- **Rule Engine cơ bản:** Phát hiện vượt ngưỡng (VD: \`temp > 35°C\` liên tục 3 lần), chống spam cảnh báo (cooldown)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết FastAPI + MQTT worker nhận dữ liệu từ \`sensor_sim.py\` và lưu vào DB
- [ ] Tạo API \`GET /devices/{id}/history\` trả về 20 bản ghi gần nhất

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "iot-05-hardware-esp32",
    category: "iot",
    title: "2.5 Phần cứng thực tế (ESP32 + Cảm biến)",
    content: `# 2.5 Phần cứng thực tế (ESP32 + Cảm biến)

> **🎯 Mục tiêu:** Thay thế script giả lập bằng mạch thật (ESP32) kết nối vào đúng hệ thống đã xây.

## 📌 Các mục cần học & tự ghi chú
- **Làm quen ESP32:** Sơ đồ chân GPIO, Digital In/Out, ADC, giao tiếp I2C
- **Môi trường lập trình:** PlatformIO (VS Code) hoặc MicroPython
- **Kết nối mạng:** Kết nối Wi-Fi, thư viện \`PubSubClient\` (C++) hoặc \`umqtt\` (MicroPython)
- **Đọc cảm biến & Điều khiển:** DHT22/BME280 (nhiệt ẩm), Relay (bật/tắt đèn/quạt)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Nạp code cho ESP32 kết nối Wi-Fi và gửi dữ liệu nhiệt độ thật lên Mosquitto Broker
- [ ] Gửi lệnh MQTT từ máy tính để bật/tắt LED hoặc Relay trên ESP32

## 📝 Ghi chú bài học của tôi
- 
`,
  },

  // ================= AI AGENT =================
  {
    id: "agent-01-tool-calling",
    category: "agent",
    title: "3.1 LLM API, Structured Output & Tool Calling",
    content: `# 3.1 LLM API, Structured Output & Tool Calling

> **🎯 Mục tiêu:** Hiểu cơ chế giúp LLM không chỉ trả lời văn bản mà biết **gọi hàm Python thật**.

## 📌 Các mục cần học & tự ghi chú
- **Cấu trúc hội thoại:** \`system\`, \`user\`, \`assistant\`, \`tool\` messages
- **Structured Output:** Ép LLM trả về đúng JSON Schema (Pydantic)
- **Tool / Function Calling:** Mô tả tên hàm, docstring, tham số JSON Schema cho LLM chọn
- **Vòng lặp thực thi cơ bản:** Nhận \`tool_calls\` → chạy hàm Python → gửi kết quả lại cho LLM

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết 1 Agent không dùng framework (chỉ dùng SDK OpenAI/Gemini) với 2 tool: \`get_current_time()\` và \`get_sensor_data(room)\`
- [ ] Test hỏi câu cần gọi cả 2 tool liên tiếp

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "agent-02-react-guardrails",
    category: "agent",
    title: "3.2 Kiến trúc ReAct, Planning & Guardrails",
    content: `# 3.2 Kiến trúc ReAct, Planning & Guardrails

> **🎯 Mục tiêu:** Kiểm soát Agent suy luận nhiều bước an toàn, không lặp vô hạn hoặc thao tác sai thiết bị.

## 📌 Các mục cần học & tự ghi chú
- **Mô hình ReAct:** Thought (Suy nghĩ) → Action (Gọi Tool) → Observation (Quan sát kết quả)
- **Giới hạn an toàn:** \`max_iterations\`, xử lý khi tool báo lỗi (trả thông báo lỗi để Agent tự sửa)
- **Guardrails & Human-in-the-loop:** Phân loại tool *chỉ đọc* vs *thay đổi trạng thái* (yêu cầu xác nhận trước khi bật/tắt thiết bị quan trọng)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Bổ sung cơ chế \`max_steps = 5\` và bước hỏi xác nhận người dùng khi Agent muốn gọi tool \`turn_off_main_power()\`

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "agent-03-langgraph-memory",
    category: "agent",
    title: "3.3 State Graph (LangGraph) & Memory",
    content: `# 3.3 State Graph (LangGraph) & Memory

> **🎯 Mục tiêu:** Tổ chức luồng Agent phức tạp bằng đồ thị trạng thái và lưu trí nhớ dài hạn.

## 📌 Các mục cần học & tự ghi chú
- **StateGraph:** Định nghĩa \`State\`, \`Nodes\`, \`Edges\` và \`Conditional Edges\`
- **Short-term Memory:** Checkpointer lưu trạng thái theo \`thread_id\` (PostgreSQL / Redis / SQLite)
- **Long-term Memory:** Lưu sở thích người dùng & kiến thức vào Vector DB (\`pgvector\`)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Dựng đồ thị LangGraph cho **IoT Assistant**: tự phân luồng giữa *Hỏi đáp thường* và *Kiểm tra + Điều khiển thiết bị*
- [ ] Thử ngắt giữa chừng và resume lại hội thoại bằng \`thread_id\`

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "agent-04-mcp",
    category: "agent",
    title: "3.4 Model Context Protocol (MCP)",
    content: `# 3.4 Model Context Protocol (MCP)

> **🎯 Mục tiêu:** Đóng gói các công cụ IoT/Hệ thống thành chuẩn **MCP Server** dùng chung cho mọi AI Client.

## 📌 Các mục cần học & tự ghi chú
- **Kiến trúc MCP:** Host, Client, Server; giao tiếp \`stdio\` vs \`Streamable HTTP / SSE\`
- **3 thành phần chính:** **Tools** (hành động), **Resources** (dữ liệu đọc), **Prompts** (mẫu gợi ý)
- **Xây dựng với Python:** Dùng thư viện \`mcp\` (\`FastMCP\`)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết \`iot_mcp_server.py\` cung cấp tool \`read_temperature\` và \`set_fan_state\` kết nối tới Mosquitto
- [ ] Kết nối MCP Server này vào 1 MCP Client (hoặc IDE/Agent của bạn) và ra lệnh điều khiển quạt bằng ngôn ngữ tự nhiên

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "agent-05-eval",
    category: "agent",
    title: "3.5 Đánh giá Agent (Evaluation) & Chi phí",
    content: `# 3.5 Đánh giá Agent (Evaluation) & Chi phí

> **🎯 Mục tiêu:** Đo lường độ chính xác của Agent trước khi đưa vào chạy thực tế.

## 📌 Các mục cần học & tự ghi chú
- **Theo dõi (Tracing):** Log toàn bộ bước gọi tool, thời gian phản hồi, số lượng token
- **Bộ test (Golden Dataset):** Tập các câu hỏi mẫu + tool kỳ vọng Agent phải gọi
- **Chỉ số đánh giá:** Tool Selection Accuracy, Task Completion Rate, chi phí/lượt

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Tạo file 10 câu lệnh mẫu (ví dụ: *"Phòng nóng quá"*, *"Tắt hết đèn"*) và viết script chấm điểm xem Agent gọi đúng tool bao nhiêu %

## 📝 Ghi chú bài học của tôi
- 
`,
  },

  // ================= DEVOPS =================
  {
    id: "devops-01-linux-network",
    category: "devops",
    title: "4.1 Linux cơ bản, SSH & Mạng",
    content: `# 4.1 Linux cơ bản, SSH & Mạng

> **🎯 Mục tiêu:** Tự tin thao tác trên server Ubuntu/Debian hoặc Raspberry Pi mà không phụ thuộc giao diện đồ họa.

## 📌 Các mục cần học & tự ghi chú
- **Thao tác hệ thống:** \`ls\`, \`cd\`, \`grep\`, \`find\`, \`tail -f\`, \`htop\`, \`df -h\`
- **Quyền & Tiến trình:** \`chmod\`, \`chown\`, \`systemctl status/restart\`, \`journalctl -u\`
- **Mạng & Bảo mật:** SSH Key, \`ss -tulnp\` (kiểm tra port), tường lửa \`ufw\`, DNS & Reverse Proxy

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Thực hành trên WSL2 Ubuntu (hoặc VPS): tạo user mới, cấu hình SSH key, kiểm tra các port đang mở bằng \`ss -tulnp\`

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "devops-02-docker-compose",
    category: "devops",
    title: "4.2 Docker nâng cao & Docker Compose",
    content: `# 4.2 Docker nâng cao & Docker Compose

> **🎯 Mục tiêu:** Đóng gói toàn bộ hệ thống Python + MQTT + DB + AI Agent chạy ổn định chỉ với 1 lệnh.

## 📌 Các mục cần học & tự ghi chú
- **Dockerfile chuẩn:** Multi-stage build, \`.dockerignore\`, chạy bằng non-root user, tối ưu cache layer
- **Docker Compose:** \`networks\`, \`volumes\`, \`env_file\`, \`healthcheck\`, \`depends_on: condition: service_healthy\`
- **Quản lý tài nguyên:** Giới hạn RAM/CPU cho container (\`deploy.resources.limits\`)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Viết \`docker-compose.yml\` khởi chạy cùng lúc 4 container: \`mosquitto\` + \`postgres\` + \`iot-backend\` + \`ai-agent\`
- [ ] Thử tắt bật lại bằng \`docker compose up -d --build\` và kiểm tra dữ liệu DB vẫn còn nguyên nhờ volume

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "devops-03-cicd",
    category: "devops",
    title: "4.3 CI/CD với GitHub Actions",
    content: `# 4.3 CI/CD với GitHub Actions

> **🎯 Mục tiêu:** Tự động kiểm tra code, chạy test và build Docker Image mỗi khi \`git push\`.

## 📌 Các mục cần học & tự ghi chú
- **Cấu trúc Workflow:** \`on: [push, pull_request]\`, \`jobs\`, \`runs-on\`, \`steps\`, \`uses\`
- **CI (Tích hợp liên tục):** Tự động chạy \`ruff check\` và \`pytest\`
- **CD (Triển khai liên tục):** Build Docker image, đẩy lên GHCR (\`ghcr.io\`), hoặc SSH vào server để \`docker compose pull && up -d\`
- **Bảo mật:** Quản lý API Key bằng GitHub Secrets (\`\${{ secrets.API_KEY }}\`)

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Tạo file \`.github/workflows/ci.yml\` cho repo Python IoT-Agent để tự chạy \`ruff\` + \`pytest\` khi push code
- [ ] Cấu hình job build và push Docker Image lên GitHub Container Registry (GHCR)

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "devops-04-deploy-https",
    category: "devops",
    title: "4.4 Deploy Production & Reverse Proxy (HTTPS)",
    content: `# 4.4 Deploy Production & Reverse Proxy (HTTPS)

> **🎯 Mục tiêu:** Đưa hệ thống lên môi trường thật (VPS / Edge Server) an toàn với tên miền và HTTPS.

## 📌 Các mục cần học & tự ghi chú
- **Reverse Proxy:** So sánh Nginx vs **Caddy** vs Traefik (Caddy tự cấp HTTPS Let's Encrypt rất gọn)
- **Bảo vệ dịch vụ:** Không mở port DB/MQTT thô ra ngoài nếu không cần thiết, bật TLS cho MQTT (MQTTS)
- **Vận hành liên tục:** \`restart: unless-stopped\`, backup dữ liệu định kỳ

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Thêm service \`caddy\` hoặc \`nginx\` vào \`docker-compose.yml\` để điều hướng traffic vào FastAPI / Web UI

## 📝 Ghi chú bài học của tôi
- 
`,
  },
  {
    id: "devops-05-monitoring",
    category: "devops",
    title: "4.5 Monitoring, Logging & Alerting",
    content: `# 4.5 Monitoring, Logging & Alerting

> **🎯 Mục tiêu:** Biết ngay khi nào server quá tải, Agent lỗi hoặc thiết bị IoT mất kết nối.

## 📌 Các mục cần học & tự ghi chú
- **Metrics:** **Prometheus** thu thập chỉ số từ FastAPI (\`prometheus-fastapi-instrumentator\`) & cAdvisor/Node Exporter
- **Dashboard:** Trực quan hóa bằng **Grafana** (CPU, RAM, độ trễ LLM, số tin MQTT/phút)
- **Logs & Alert:** Xem log tập trung (Loki / Dozzle) và gửi cảnh báo về Telegram Bot khi có sự cố

## 🛠️ Bài tập thực hành (Hands-on)
- [ ] Thêm \`prometheus\` + \`grafana\` vào \`docker-compose.yml\`
- [ ] Tạo 1 biểu đồ theo dõi số lượng request API và số tin nhắn MQTT nhận được

## 📝 Ghi chú bài học của tôi
- 
`,
  },
];
