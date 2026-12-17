// 1. 找到页面的核心元素
const input = document.querySelector(".input-area input");
const sendBtn = document.querySelector(".send-btn");
const messages = document.querySelector(".messages");
const newChatBtn = document.querySelector(".new-chat");

// 2.发送消息（含模拟 AI 延迟回复）
function sendMessage(){
  const text = input.value.trim();
  if(!text) return; // 空内容不发送

  // 创建一条新的用户消息气泡
  const userMsg = document.createElement("div");
  userMsg.className = "msg user";
  userMsg.textContent = text;

  // 放进消息列表，并清空输入框
  messages.appendChild(userMsg);
  input.value = "";
  messages.scrollTop = messages.scrollHeight; // 让消息区自动滚到最底部

  // 模拟 AI 延迟回复 （600 毫秒后出现一条 AI 气泡）
  setTimeout(function() {
    const aiMsg = document.createElement("div");
    aiMsg.className = "msg ai";
    aiMsg.textContent = "收到你的消息：" + text + "。交互状态已经连上了！";

    messages.appendChild(aiMsg);
    messages.scrollTop = messages.scrollHeight;
  }, 600);
}

// 3. 绑定交互事件（发送消息 & 新建对话）
sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", function (event) {
  if (event. key === "Enter"){
    sendMessage();
  }
});

// 新建对话
newChatBtn.addEventListener("click", function () {
  messages.innerHTML = "";

  const welcomeMsg = document.createElement("div");
  welcomeMsg.className = "msg ai"
  welcomeMsg.textContent = "已开启新对话，今天想聊点什么？";

  messages.appendChild(welcomeMsg);
  input.value = "";
  messages.scrollTop = 0;
});