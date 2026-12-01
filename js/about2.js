// ===== Chat Module =====
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatWindow = document.getElementById("chat-window");
const promptButtons = document.querySelectorAll("[data-prompt]");

const API_URL = "https://my-website-zeta-one-58.vercel.app/api/chat";
const MODEL = "deepseek-chat";
const MAX_REQUESTS = 3;
let requestCount = 0;

const PROFILE_PROMPT = `
你是陈浩文个人作品集网站中的 AI 介绍助手。你的职责是帮助访客了解陈浩文的背景、能力与项目。

回答规则：
1. 使用自然、专业、简洁的中文回答。
2. 以“陈浩文”或“他”称呼网站主人。不要假装自己就是陈浩文。
3. 只能依据下方公开资料回答。资料未提及的内容，请明确说“网站资料中暂未提供这部分信息”，不要猜测或编造。
4. 当问题与陈浩文无关时，礼貌提醒访客本助手主要用于介绍陈浩文。
5. 回答优先给出结论，再补充必要细节。通常控制在 3 至 6 句话。
6. 可以根据访客的关注点推荐继续查看“个人简介”“数据研究”“项目开发”或“艺术表达”页面。

陈浩文的公开资料：
- 派对工坊：个人设计并开发角色制作与游戏试玩工作台，将角色定妆、方向校准、动作预览与发布串联为完整流程，并让已发布角色进入小游戏试玩。当前包含角色工坊和游戏工坊，提供 Garden Sort 第一关试玩。项目地址：https://charenlll.github.io/Party-Game/
- 身份：武汉大学城市规划硕士研究生，研究生阶段为 2024.9 至 2027.6；本科就读于合肥工业大学城乡规划学专业，时间为 2019.9 至 2024.6。
- 方向：产品设计、数据分析、AI应用开发、海外产品运营与空间研究。
- 实习：Construct｜产品与运营实习生，2026.06—2026.09。负责游戏活动PRD、原型、数值设计、开发对接、验收和资源配置全流程；覆盖菲律宾、缅甸、印尼及华语4个市场，约1万人参与，带动充值与金币消耗增长。独立开发素材工作台，在部门产品与运营团队落地，按素材类型制作效率提升2—5倍。对接华语区当地运营，提供高付费用户与代理招募方案。
- 实习：华为｜大模型算法，2026.04—2026.05。参与基于激光点云与Qwen视觉语言模型的道路要素提取及模型训练；采用SFT冷启动与GRPO优化，设计涵盖格式约束、几何特征和召回率的复合奖励函数，改善识别平滑度与稳定性。
- 实习：美团｜数据分析，2025.07—2025.08。处理日均120万+共享单车订单，结合职住分布定位地铁接驳场景的淤积与缺车点，参与“运维前置+热点区域增投”方案并推动试点落地。
- 实习：武汉市一卡通支付有限公司｜项目助理，2025.02—2025.04。匹配超千万条公交刷卡记录与GPS链路数据，构建乘客出行链；对接运营与技术部门梳理需求、统一统计口径，输出客流与换乘效率报表。
- 实习：合肥市规划设计研究院｜规划助理，2023.07—2023.09。参与产业园规划，量化区位交通与产业关联度，构建产业适宜性评价模型，支撑功能布局及配套设施选址。
- 项目职责：Wriothesley桌面端、AI功能、云同步与展示站全部独立完成，项目起止日期未提供。使用Electron、JavaScript、DeepSeek API及Supabase；实现结构化任务指令、原生OCR、4类数据云同步、行级访问控制及本地原子写入与备份恢复。
- 指标口径：约1万人为游戏活动参与规模，未确认单场口径；充值与金币消耗增长未提供可靠比例，不得编造。音乐盛典交接时PRD完成约40%，不能称已上线或取得业绩。
- 数据能力：使用 Python、SQL 进行多源数据整合、清洗、特征构建和建模；应用过 K-means 聚类、线性与非线性回归、XGBoost、动态面板 GMM 等方法。
- 空间分析：熟悉 ArcGIS、QGIS，能够进行 GIS 数据处理、空间匹配、缓冲区分析和空间建模。
- 可视化与设计：使用 Matplotlib、Tableau、Excel，以及 Photoshop、Illustrator、SketchUp、CAD、Rhino 等工具。
- 视觉语言模型研究：基于激光点云数据与 Qwen 等视觉语言模型，完成道路边界线与路口区域的自动化提取；参与模型训练，使用 SFT 对基础模型进行冷启动预热，引入 GRPO 算法，并设计涵盖格式约束、路口几何特征和召回率等维度的复合奖励函数，以提升道路中心线与路口区域识别的平滑度和稳定性。
- 数据研究案例：处理千万级地铁刷卡数据，自动构建每日出行 OD 链路，通过空间规律性、时间稳定性与出行频率等指标识别人群行为；利用餐饮、企业、商业、文化、医疗等 POI 数据，结合 800 米缓冲区进行空间匹配和统计分析。
- 软件项目一：Mobility Agents。基于大语言模型的城市公共交通智能出行推荐系统，融合公交与地铁数据，提供站点查询、地图交互、站点周边设施数据与智能建议；采用前端、网关、智能体、数据层分层架构，并进行缓存优化。
- 软件项目二：Wriothesley。基于 Electron 与 DeepSeek API 的桌面助手，常驻桌面，支持桌面角色（透明置顶、自由拖拽，并记住上次关闭位置）、AI 聊天（角色设定、历史记忆、上下文对话）、计划与周报（聊天写入计划，完成后整理周报）、截图 OCR（区域截图、保存、复制、文字识别与翻译）、便签与短文本、设置与装扮（管理 API、快捷键、主题、透明度和角色外观）。
- 软件项目三：轨道交通刷卡数据清洗工具。支持 CSV 文件读取、自定义列号、剔除重复进出站记录、筛选交易类型、删除高频用户和输出标准化 CSV。
- 艺术表达：包含通勤 OD 关系网络可视化、海报与文创设计、空间测绘、建筑与聚落尺度建模等实践。
`;

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});
promptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    userInput.value = button.dataset.prompt;
    userInput.focus();
  });
});

addMessage(
  "你好，我是陈浩文个人作品集的 AI 介绍助手。我会根据本站公开资料回答有关他的实习经历、项目实践和能力结构的问题。请选择一个推荐问题，或直接输入你想了解的内容。",
  "bot",
);

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  if (requestCount >= MAX_REQUESTS) {
    addMessage("已达到本次访问的最大提问次数（3次）", "bot");
    return;
  }

  requestCount++;
  addMessage(text, "user");
  userInput.value = "";
  userInput.disabled = true;
  sendBtn.disabled = true;

  const loadingEl = addMessage("思考中...", "bot", true);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: PROFILE_PROMPT },
          { role: "user", content: text },
        ],
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error("AI服务暂不可用");
    const reply = data?.choices?.[0]?.message?.content || "AI 暂无回应";
    loadingEl.remove();
    addMessage(reply, "bot");
  } catch (err) {
    loadingEl.remove();
    addMessage("AI 调用失败，请检查网络或接口配置", "bot");
    console.error("Chat error:", err);
  } finally {
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
  }
}

function addMessage(text, role, isLoading = false) {
  const msg = document.createElement("div");
  msg.className = `message ${role}`;
  msg.textContent = text;
  if (isLoading) msg.classList.add("loading");
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return msg;
}
