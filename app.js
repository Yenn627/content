const form = document.querySelector("#identity-form");
const intentForm = document.querySelector("#intent-form");
const stepOne = document.querySelector("#step-1");
const stepTwo = document.querySelector("#step-2");
const locationSelect = document.querySelector("#user-location");
const occupationSelect = document.querySelector("#user-occupation");
const displayTier = document.querySelector("#display-tier");
const identitySummary = document.querySelector("#identity-summary");
const sameRoleLabel = document.querySelector("#same-role-label");
const recommendationTitle = document.querySelector("#recommendation-title");
const recommendationList = document.querySelector("#recommendation-list");
const restartButton = document.querySelector("#restart-btn");
const toast = document.querySelector("#toast");

const circleCommunityUrl = "https://www.superlinear.academy/";

const coordMap = {
  "国内": "中文区",
  "美国": "北美",
  "澳洲": "澳洲",
  "欧洲": "欧洲",
  "其它": "全球",
};

const boardNames = {
  knowledge: "Knowledge Bank",
  projects: "Share Your Projects",
  insights: "Share your Insights",
  posts: "公开分享",
  collaborate: "招聘与合作",
  events: "直播活动",
  hello: "新会员自我介绍",
};

const posts = {
  intro: {
    title: "欢迎来到Superlinear AI！这里是社群使用说明",
    url: "https://www.superlinear.academy/c/ai-resources/ai-builders",
    board: boardNames.knowledge,
    note: "公开知识库入口，适合先建立社区地图。",
  },
  skillFirst: {
    title: "用好AI的第二步：先写Skill再执行",
    url: "https://www.superlinear.academy/c/ai-resources/skill-first",
    board: boardNames.knowledge,
    note: "Knowledge Bank 高讨论内容，适合从方法论进入。",
  },
  stopChat: {
    title: "用好AI的第一步：停止使用聊天窗口",
    url: "https://www.superlinear.academy/c/ai-resources/stop-using-chatgpt",
    board: boardNames.knowledge,
    note: "适合 AI 小白快速理解从聊天到工作流的转变。",
  },
  aiProduct: {
    title: "AI产品的六个层次",
    url: "https://www.superlinear.academy/c/ai-resources/ai-product",
    board: boardNames.knowledge,
    note: "适合创业者、需求方判断 AI 产品机会。",
  },
  anxiety: {
    title: "AI焦虑的三种形态和解决方法",
    url: "https://www.superlinear.academy/c/ai-resources/anxiety",
    board: boardNames.knowledge,
    note: "适合还在摸索、需要建立节奏的人。",
  },
  aiMastery: {
    title: "AI User 与 AI Builder 的 5 个差距",
    url: "https://www.superlinear.academy/c/ai-resources/ai-mastery",
    board: boardNames.knowledge,
    note: "适合程序员和职场人理解能力升级路径。",
  },
  interview: {
    title: "别用昨天的方法准备今天的面试：AI 时代最好的简历，是做出来的",
    url: "https://www.superlinear.academy/c/posts/interview",
    board: boardNames.posts,
    note: "公开分享，高相关于求职、转行和作品集。",
  },
  metaLayoff: {
    title: "写在 Meta 裁员之后：大厂是如何亲手埋葬自己的创造力的",
    url: "https://www.superlinear.academy/c/posts/meta",
    board: boardNames.posts,
    note: "公开分享，高相关于职业转型和自雇选择。",
  },
  sierFde: {
    title: "SIer 和 FDE 的区别：一个是交付系统，一个是解决问题",
    url: "https://www.superlinear.academy/c/posts/sier-fde",
    board: boardNames.posts,
    note: "适合业务需求方理解新型交付角色。",
  },
  book: {
    title: "《真本事：从会工作到会赚钱》新书上市啦！",
    url: "https://www.superlinear.academy/c/posts/book",
    board: boardNames.posts,
    note: "公开分享，高赞高评论，适合职业与商业化主题。",
  },
  gmux: {
    title: "用AI做了个工具 gmux：按一个键，整套工作场景瞬间就位",
    url: "https://www.superlinear.academy/c/share-your-projects/ai-gmux",
    board: boardNames.projects,
    note: "Share Your Projects 近期高互动项目，适合看实战。",
  },
  tiktokMvp: {
    title: "我用 AI 做了一个 TikTok 视频拆解工具，一周上线MVP",
    url: "https://www.superlinear.academy/c/share-your-insights/ai-tiktok-mvp",
    board: boardNames.insights,
    note: "MVP 决策和踩坑复盘，适合创业与内容方向。",
  },
  vibeGrowth: {
    title: "从0开始vibe coding，产品上线一个月1500+用户",
    url: "https://www.superlinear.academy/c/share-your-insights/0-vibe-coding-1500-ed96cf",
    board: boardNames.insights,
    note: "高相关于增长、内容和产品冷启动。",
  },
  nichepop: {
    title: "我做了一个用 AI 找需求的工具——NichePop",
    url: "https://www.superlinear.academy/c/share-your-projects/app-16d17a",
    board: boardNames.projects,
    note: "高互动实战项目，围绕找需求和商业机会。",
  },
  realEstate: {
    title: "我做了一个房产分析工具：把美国任何地址丢进去，它告诉你买还是不买",
    url: "https://www.superlinear.academy/c/share-your-projects/10-zillow",
    board: boardNames.projects,
    note: "高互动项目，适合北美、投资和业务需求场景。",
  },
  voiceInput: {
    title: "当我想和 AI 用语音输入，但没有趁手的工具",
    url: "https://www.superlinear.academy/c/share-your-projects/ai-43f89b",
    board: boardNames.projects,
    note: "轻量工具实战，适合非技术和内容工作者看。",
  },
  fundedStartups: {
    title: "更新4: 一个找工作的杠杠：刚刚融完资的创业公司",
    url: "https://www.superlinear.academy/c/share-your-projects/4",
    board: boardNames.projects,
    note: "求职机会相关，高相关于转行与找机会。",
  },
  aiInfraJobs: {
    title: "🚀 AI Infra 内推岗位 - 47 个在招！就等你来！",
    url: "https://www.superlinear.academy/c/collaborate/ai-infra-47",
    board: boardNames.collaborate,
    note: "招聘与合作板块，直接对应机会探索。",
  },
  pokeeHiring: {
    title: "Pokee AI is Hiring",
    url: "https://www.superlinear.academy/c/collaborate/pokee-ai-is-hiring",
    board: boardNames.collaborate,
    note: "AI 公司招聘信息，适合技术和产品人才。",
  },
  cofounderCto: {
    title: "寻找 Co-founder / CTO：澳洲 AI + Payroll Compliance SaaS",
    url: "https://www.superlinear.academy/c/collaborate/co-founder-cto-ai-payroll-compliance-saas-0-1",
    board: boardNames.collaborate,
    note: "合作需求明确，适合创业者和业务需求方。",
  },
  b2bWorkflow: {
    title: "[项目合作] B2B 电商销售工作流搭建",
    url: "https://www.superlinear.academy/c/collaborate/b2b",
    board: boardNames.collaborate,
    note: "真实业务合作需求，适合想接触项目的人。",
  },
  metaGrowth: {
    title: "Meta Mafia X Superlinear｜AI产品增长专题",
    url: "https://www.superlinear.academy/c/events/meta-mafia",
    board: boardNames.events,
    note: "直播活动，适合创业、增长和产品方向。",
  },
  metamates: {
    title: "Metamates 520特辑｜AI 时代的裁员、自雇与身心恢复",
    url: "https://www.superlinear.academy/c/events/metamates-ai",
    board: boardNames.events,
    note: "直播活动，高相关于职业转换和身心恢复。",
  },
  gradLounge: {
    title: "从「象牙塔」到「真本事」，AI时代如何打造个人价值",
    url: "https://www.superlinear.academy/c/events/grad-louge",
    board: boardNames.events,
    note: "适合学生、转行者从学术到个人价值迁移。",
  },
  demoDay: {
    title: "Metamates Demo Day | 来自一群在Meta的未来创业者",
    url: "https://www.superlinear.academy/c/events/metamates-demo-day-meta",
    board: boardNames.events,
    note: "适合观察创业者和项目展示。",
  },
  helloTemplate: {
    title: "自我介绍，也可以是你的互联网名片",
    url: "https://www.superlinear.academy/c/say-hello/superlinear",
    board: boardNames.hello,
    note: "新会员自我介绍高赞帖，评论区适合找到同类人。",
  },
  helloProgrammer: {
    title: "大家好，我是一个程序员。",
    url: "https://www.superlinear.academy/c/say-hello/714d4e",
    board: boardNames.hello,
    note: "按身份细化到程序员成员介绍。",
  },
  helloFounder: {
    title: "大家好，我是一个中年创业者",
    url: "https://www.superlinear.academy/c/say-hello/cs-rultrix-founder-ceo",
    board: boardNames.hello,
    note: "按身份细化到创业者成员介绍。",
  },
  helloAiLead: {
    title: "张辉｜上市公司AI事业部负责人｜AI native个人/团队探索者",
    url: "https://www.superlinear.academy/c/say-hello/ai-ai-native",
    board: boardNames.hello,
    note: "适合业务需求方和组织内 AI 推进者。",
  },
  helloAppDev: {
    title: "深圳手机 app 独立开发者，希望把 AI 接入应用中",
    url: "https://www.superlinear.academy/c/say-hello/app",
    board: boardNames.hello,
    note: "适合产品、程序员和独立开发者对照。",
  },
};

const recommendationMap = {
  "程序员": {
    opportunity: [posts.aiInfraJobs, posts.pokeeHiring, posts.fundedStartups],
    "same-role": [posts.helloProgrammer, posts.gmux, posts.aiMastery],
    projects: [posts.gmux, posts.nichepop, posts.voiceInput],
    beginner: [posts.intro, posts.stopChat, posts.skillFirst],
  },
  "内容工作者": {
    opportunity: [posts.interview, posts.vibeGrowth, posts.metamates],
    "same-role": [posts.tiktokMvp, posts.vibeGrowth, posts.voiceInput],
    projects: [posts.tiktokMvp, posts.voiceInput, posts.nichepop],
    beginner: [posts.stopChat, posts.skillFirst, posts.helloTemplate],
  },
  "白领": {
    opportunity: [posts.interview, posts.metaLayoff, posts.fundedStartups],
    "same-role": [posts.book, posts.metamates, posts.aiMastery],
    projects: [posts.gmux, posts.b2bWorkflow, posts.voiceInput],
    beginner: [posts.intro, posts.anxiety, posts.stopChat],
  },
  "创业者": {
    opportunity: [posts.cofounderCto, posts.metaGrowth, posts.demoDay],
    "same-role": [posts.helloFounder, posts.tiktokMvp, posts.nichepop],
    projects: [posts.nichepop, posts.tiktokMvp, posts.realEstate],
    beginner: [posts.aiProduct, posts.skillFirst, posts.intro],
  },
  "学生": {
    opportunity: [posts.gradLounge, posts.interview, posts.fundedStartups],
    "same-role": [posts.helloTemplate, posts.gradLounge, posts.book],
    projects: [posts.nichepop, posts.gmux, posts.voiceInput],
    beginner: [posts.intro, posts.anxiety, posts.helloTemplate],
  },
  "业务需求老板": {
    opportunity: [posts.b2bWorkflow, posts.cofounderCto, posts.metaGrowth],
    "same-role": [posts.helloAiLead, posts.sierFde, posts.aiProduct],
    projects: [posts.realEstate, posts.nichepop, posts.gmux],
    beginner: [posts.aiProduct, posts.skillFirst, posts.stopChat],
  },
  "Gap期摸索中": {
    opportunity: [posts.metamates, posts.interview, posts.fundedStartups],
    "same-role": [posts.anxiety, posts.helloTemplate, posts.gradLounge],
    projects: [posts.nichepop, posts.voiceInput, posts.gmux],
    beginner: [posts.intro, posts.anxiety, posts.stopChat],
  },
};

let currentProfile = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function switchStep(nextStep) {
  stepOne.classList.toggle("active", nextStep === 1);
  stepTwo.classList.toggle("active", nextStep === 2);
}

function setIntentLabels(profile) {
  sameRoleLabel.textContent = `看看 ${profile.occupation} 都在做什么`;
  identitySummary.textContent = `${coordMap[profile.location] || "全球"} · ${profile.occupation}。下一步会按相关度、公开板块热度和深度互动线索筛选 3 条。`;
}

function createRecommendationCard(post) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  const meta = document.createElement("span");
  const note = document.createElement("small");

  link.textContent = post.title;
  link.href = post.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  meta.textContent = post.board;
  note.textContent = post.note;

  item.append(link, meta, note);
  return item;
}

function renderRecommendations(intent) {
  const recommendations = recommendationMap[currentProfile.occupation]?.[intent] || recommendationMap["Gap期摸索中"][intent];
  const titleMap = {
    opportunity: "机会与连接",
    "same-role": `${currentProfile.occupation} 同类观察`,
    projects: "AI 实战项目",
    beginner: "AI 小白入门路线",
  };

  recommendationTitle.textContent = titleMap[intent] || "你的社区入口";
  displayTier.textContent = "3 MATCHED POSTS";
  recommendationList.replaceChildren(...recommendations.map(createRecommendationCard));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  currentProfile = {
    location: locationSelect.value,
    occupation: occupationSelect.value,
  };

  intentForm.reset();
  recommendationTitle.textContent = "你的社区入口";
  recommendationList.replaceChildren();
  setIntentLabels(currentProfile);
  switchStep(2);
});

intentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selected = new FormData(intentForm).get("interest");
  renderRecommendations(selected);
  showToast("已按公开内容池生成推荐");
});

restartButton.addEventListener("click", () => {
  switchStep(1);
  showToast("可以重新选择身份标签");
});
