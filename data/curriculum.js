export const CATEGORIES = [
  { id: "python", label: "🐍 Python", order: 1 },
  { id: "devops", label: "⚙️ DevOps", order: 2 },
  { id: "agent", label: "🤖 AI Agent", order: 3 },
  { id: "iot", label: "📡 IoT", order: 4 },
];

export const DEFAULT_NOTES = [
  // ================= PYTHON =================
  {
    id: "py-01-setup-typing",
    category: "python",
    title: "Bài 1: Môi trường `uv`, Type Hints & Pydantic v2",
    content: `# Bài 1: Môi trường \`uv\`, Type Hints & Pydantic v2

> **Mục tiêu:** Chuyển từ viết script Python chạy được sang viết code Python **chuẩn production, dễ bảo trì, validate dữ liệu chặt chẽ**.

## 1. Quản lý môi trường hiện đại với \`uv\`
Thay vì \`pip\` + \`venv\` rời rạc, dùng \`uv\` (nhanh gấp 10–100x):

\`\`\`bash
# Khởi tạo project mới
uv init my-iot-agent
cd my-iot-agent

# Thêm thư viện (tự tạo .venv và cập nhật pyproject.toml + uv.lock)
uv add pydantic fastapi httpx paho-mqtt

# Chạy file
uv run python main.py
\`\`\`

## 2. Type Hints & Pydantic v2
Trong dự án lớn (IoT + Agent), dữ liệu từ cảm biến hoặc LLM rất dễ sai định dạng. Dùng \`Pydantic\` để ép kiểu và kiểm tra ngay ở biên hệ thống:

\`\`\`python
from datetime import datetime
from pydantic import BaseModel, Field

class SensorReading(BaseModel):
    device_id: str = Field(min_length=3)
    temperature: float = Field(ge=-40, le=125)
    humidity: float = Field(ge=0, le=100)
    recorded_at: datetime = Field(default_factory=datetime.utcnow)

data = SensorReading(device_id="esp32-livingroom", temperature=28.5, humidity=64)
print(data.model_dump_json())
\`\`\`

## 📝 Ghi chú cá nhân
- *Thêm ghi chú của bạn khi học bài này bằng nút **Sửa / Ghi chú** ở góc trên!*
`,
  },
  {
    id: "py-02-asyncio",
    category: "python",
    title: "Bài 2: Asyncio, Queue & Graceful Shutdown",
    content: `# Bài 2: Asyncio, Queue & Graceful Shutdown

> **Mục tiêu:** Chạy đồng thời nhiều tác vụ I/O (nhận tin nhắn MQTT, gọi API LLM, ghi DB) mà không nghẽn luồng.

## 1. Producer – Consumer với \`asyncio.Queue\`
Khi cảm biến gửi dữ liệu liên tục, không nên xử lý nặng ngay lúc nhận. Hãy đẩy vào \`Queue\` để worker xử lý dần:

\`\`\`python
import asyncio

async def sensor_producer(queue: asyncio.Queue):
    for i in range(5):
        await queue.put({"device": "esp32-01", "temp": 25 + i})
        await asyncio.sleep(0.5)

async def agent_consumer(queue: asyncio.Queue):
    while True:
        event = await queue.get()
        print("Xử lý:", event)
        queue.task_done()
\`\`\`

## 2. Structured Logging
Tránh dùng \`print()\` trong service chạy 24/7. Hãy dùng \`logging\` chuẩn (hoặc \`structlog\`) để dễ lọc log trên Docker/Grafana.

## 📝 Ghi chú cá nhân
- ...
`,
  },
  {
    id: "py-03-testing",
    category: "python",
    title: "Bài 3: Testing với pytest & Ruff Linter",
    content: `# Bài 3: Testing với pytest & Ruff Linter

## 1. Kiểm thử tự động với \`pytest\`
\`\`\`python
import pytest
from pydantic import ValidationError
from models import SensorReading

def test_invalid_temperature_raises():
    with pytest.raises(ValidationError):
        SensorReading(device_id="esp32-01", temperature=999, humidity=50)
\`\`\`

## 2. Format & Lint siêu nhanh bằng \`ruff\`
\`\`\`bash
uv run ruff check .
uv run ruff format .
\`\`\`
`,
  },

  // ================= DEVOPS =================
  {
    id: "devops-01-docker",
    category: "devops",
    title: "Bài 1: Docker Multi-stage & Compose Production",
    content: `# Bài 1: Docker Multi-stage & Compose Production

> **Mục tiêu:** Đóng gói ứng dụng nhẹ, bảo mật, có \`healthcheck\` và tự phục hồi.

## 1. Multi-stage Dockerfile cho Python
Tách bước build (cài compiler) và bước runtime để image nhẹ hơn đáng kể:

\`\`\`dockerfile
FROM python:3.12-slim AS builder
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN pip install uv && uv sync --frozen --no-dev

FROM python:3.12-slim
RUN useradd -m -u 1000 appuser
WORKDIR /app
COPY --from=builder /app/.venv /app/.venv
COPY . .
USER appuser
ENV PATH="/app/.venv/bin:$PATH"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

## 2. Docker Compose cho Stack IoT + Agent
Kết nối các container qua internal network (\`depends_on\` + \`condition: service_healthy\`).
`,
  },
  {
    id: "devops-02-cicd",
    category: "devops",
    title: "Bài 2: GitHub Actions CI/CD",
    content: `# Bài 2: GitHub Actions CI/CD

> **Mục tiêu:** Mỗi lần \`git push\`, hệ thống tự động chạy lint, test, build và deploy.

## Luồng CI cơ bản (\`.github/workflows/ci.yml\`)
1. Checkout code
2. Cài Python + \`uv\`
3. Chạy \`ruff check\` & \`pytest\`
4. Build & push Docker image lên GHCR (GitHub Container Registry) hoặc deploy trang tĩnh lên GitHub Pages.

## 📝 Ghi chú cá nhân
- Ngay trong repo này đã có file \`.github/workflows/deploy-pages.yml\` làm ví dụ thực tế!
`,
  },
  {
    id: "devops-03-linux-monitor",
    category: "devops",
    title: "Bài 3: Linux, Reverse Proxy & Monitoring",
    content: `# Bài 3: Linux, Reverse Proxy & Monitoring

## Checklist vận hành VPS / Edge Server (Raspberry Pi)
- **Nginx / Caddy / Traefik:** Làm Reverse Proxy + tự động cấp chứng chỉ HTTPS (Let's Encrypt).
- **Systemd / Docker restart policy:** \`restart: unless-stopped\` để tự bật lại khi mất điện.
- **Observability:** Thu thập metrics bằng **Prometheus** và vẽ dashboard bằng **Grafana** (CPU, RAM, số tin nhắn MQTT/giây, độ trễ LLM).
`,
  },

  // ================= AI AGENT =================
  {
    id: "agent-01-tool-calling",
    category: "agent",
    title: "Bài 1: Từ RAG sang Tool Calling & Agent Loop",
    content: `# Bài 1: Từ RAG sang Tool Calling & Agent Loop

> **Sự khác biệt cốt lõi:** RAG chỉ *truy xuất và trả lời*; **Agent** biết *suy luận, chọn công cụ (Tool), thực thi, quan sát kết quả và lặp lại* cho đến khi đạt mục tiêu.

## Vòng lặp ReAct (Reason + Act)
1. **User Prompt:** "Kiểm tra nhiệt độ phòng khách, nếu > 30°C thì bật quạt."
2. **LLM suy luận:** Cần gọi tool \`get_sensor(room="living_room")\`.
3. **Runtime thực thi tool:** Trả về \`{"temp": 32.4}\`.
4. **LLM suy luận tiếp:** 32.4 > 30 → gọi tool \`control_device(device="fan", state="ON")\`.
5. **Trả lời người dùng:** Đã kiểm tra (32.4°C) và bật quạt.

## Nguyên tắc an toàn (Guardrails)
- Validate tham số tool bằng Pydantic.
- Với hành động nguy hiểm (khóa cửa, tắt nguồn server), luôn yêu cầu **Human-in-the-loop** (xác nhận trước khi chạy).
`,
  },
  {
    id: "agent-02-langgraph-memory",
    category: "agent",
    title: "Bài 2: State Machine, LangGraph & Memory",
    content: `# Bài 2: State Machine, LangGraph & Memory

## Tại sao cần State Graph?
Khi bài toán có nhiều bước rẽ nhánh (kiểm tra lỗi, retry, hỏi lại người dùng), dùng đồ thị trạng thái (StateGraph) giúp kiểm soát luồng chạy rõ ràng hơn vòng \`while True\` thuần túy:

- **Nodes:** Các hàm xử lý (LLM call, Tool execution, Guardrail check).
- **Edges:** Điều kiện chuyển tiếp giữa các bước.
- **Checkpointer (Memory):** Lưu trạng thái hội thoại vào PostgreSQL/Redis để Agent nhớ ngữ cảnh dài hạn.
`,
  },
  {
    id: "agent-03-mcp",
    category: "agent",
    title: "Bài 3: Model Context Protocol (MCP)",
    content: `# Bài 3: Model Context Protocol (MCP)

> **MCP** là chuẩn mở giúp tách biệt **AI Client** và **Nguồn dữ liệu / Công cụ (MCP Server)**.

## Ứng dụng thực tế với IoT
Bạn có thể viết 1 **IoT MCP Server** bằng Python cung cấp:
- **Tools:** \`turn_on_light\`, \`set_ac_temp\`, \`read_sensor\`
- **Resources:** \`iot://devices/list\`, \`iot://logs/recent\`

Khi đó, bất kỳ Agent nào hỗ trợ MCP (Claude, Antigravity, hoặc Agent tự viết) đều có thể điều khiển hệ thống IoT của bạn mà không cần viết lại code tích hợp!
`,
  },

  // ================= IOT =================
  {
    id: "iot-01-mqtt",
    category: "iot",
    title: "Bài 1: Giao thức MQTT & Mosquitto Broker",
    content: `# Bài 1: Giao thức MQTT & Mosquitto Broker

> **MQTT** là giao thức truyền tin siêu nhẹ (Pub/Sub) chuẩn mực cho IoT.

## 1. Khái niệm cốt lõi
- **Broker:** Trạm trung chuyển ở giữa (ví dụ: **Eclipse Mosquitto**).
- **Topic:** Đường dẫn phân cấp, ví dụ: \`home/livingroom/temperature\`.
- **Publish / Subscribe:** Cảm biến *publish* dữ liệu lên topic; Backend/Agent *subscribe* topic đó để nhận tin nhắn theo thời gian thực.
- **QoS (0, 1, 2):** Mức độ đảm bảo gửi tin (QoS 1 = ít nhất 1 lần).
- **Retained Message & LWT (Last Will):** Giữ lại trạng thái cuối cùng và báo thiết bị mất kết nối đột ngột.

## 2. Chạy Mosquitto bằng Docker
\`\`\`bash
docker run -it -p 1883:1883 eclipse-mosquitto
\`\`\`
`,
  },
  {
    id: "iot-02-simulator",
    category: "iot",
    title: "Bài 2: Giả lập thiết bị IoT bằng Python",
    content: `# Bài 2: Giả lập thiết bị IoT bằng Python

Chưa cần mua mạch thật, bạn có thể giả lập hoàn chỉnh cảm biến & thiết bị chấp hành bằng \`paho-mqtt\`:

\`\`\`python
import json
import random
import time
import paho.mqtt.client as mqtt

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.connect("localhost", 1883, 60)

while True:
    payload = {
        "device_id": "sim-esp32-01",
        "temp": round(random.uniform(24.0, 34.0), 1),
        "humidity": round(random.uniform(50.0, 80.0), 1),
    }
    client.publish("home/livingroom/telemetry", json.dumps(payload), qos=1)
    time.sleep(3)
\`\`\`
`,
  },
  {
    id: "iot-03-esp32-edge",
    category: "iot",
    title: "Bài 3: Phần cứng ESP32 & Kết nối End-to-End",
    content: `# Bài 3: Phần cứng ESP32 & Kết nối End-to-End

## Kiến trúc hoàn chỉnh: IoT → DevOps → Python → AI Agent
1. **Edge / Hardware:** ESP32 đọc cảm biến DHT22/BME280 → gửi JSON qua Wi-Fi vào **MQTT Broker**.
2. **Backend Python (FastAPI + Worker):** Nhận dữ liệu MQTT → validate bằng **Pydantic** → lưu vào **PostgreSQL/TimescaleDB** & cảnh báo ngưỡng.
3. **AI Agent:** Người dùng chat *"Nhà có nóng quá không? Bật quạt giúp tôi"* → Agent gọi Tool đọc DB/MQTT → gửi lệnh \`ON\` vào topic \`home/livingroom/fan/cmd\`.
4. **DevOps:** Toàn bộ chạy trong \`docker-compose\`, tự động test & deploy qua GitHub Actions.
`,
  },
];
