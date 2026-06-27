const phraseGroups = [
  {
    id: "cat-greetings",
    title: "问候与礼貌",
    note: "先把见面、感谢、道歉说顺。",
    phrases: [
      ["Bonjour.", "你好 / 早上好。", "bon-zhoor", "Bonjour"],
      ["Bonsoir.", "晚上好。", "bon-swahr", "Bonsoir"],
      ["Salut !", "嗨！", "sa-lu", "Salut"],
      ["Au revoir.", "再见。", "oh ruh-vwahr", "revoir"],
      ["À bientôt.", "回头见。", "ah byen-toh", "bientôt"],
      ["Merci.", "谢谢。", "mehr-see", "Merci"],
      ["Merci beaucoup.", "非常感谢。", "mehr-see bo-koo", "beaucoup"],
      ["De rien.", "不客气。", "duh ryehn", "rien"],
      ["S'il vous plaît.", "请。", "seel voo pleh", "plaît"],
      ["Excusez-moi.", "不好意思 / 打扰一下。", "ehk-sku-zay mwah", "Excusez"],
      ["Pardon.", "抱歉。", "par-don", "Pardon"],
      ["Oui.", "是的。", "wee", "Oui"],
      ["Non.", "不是 / 不。", "non", "Non"],
      ["D'accord.", "好的 / 同意。", "da-kor", "accord"],
      ["Ce n'est pas grave.", "没关系。", "suh neh pah grav", "grave"]
    ]
  },
  {
    id: "cat-intro",
    title: "自我介绍",
    note: "让别人知道你是谁、来自哪里、会不会说法语。",
    phrases: [
      ["Je m'appelle Li Hua.", "我叫李华。", "zhuh ma-pel", "appelle"],
      ["Comment vous appelez-vous ?", "您叫什么名字？", "ko-mon voo za-play voo", "Comment"],
      ["Enchanté.", "很高兴认识你。", "on-shon-tay", "Enchanté"],
      ["Je suis chinois.", "我是中国人。", "zhuh swee shee-nwah", "suis"],
      ["Je viens de Chine.", "我来自中国。", "zhuh vyen duh sheen", "viens"],
      ["J'habite à Shanghai.", "我住在上海。", "zha-beet ah", "habite"],
      ["Je suis étudiant.", "我是学生。", "zhuh swee zay-tu-dyon", "étudiant"],
      ["Je travaille ici.", "我在这里工作。", "zhuh tra-vai ee-see", "travaille"],
      ["Je parle un peu français.", "我会说一点法语。", "zhuh parl un puh fron-seh", "parle"],
      ["Je ne parle pas bien français.", "我法语说得不好。", "zhuh nuh parl pah byen", "bien"],
      ["Parlez-vous anglais ?", "您会说英语吗？", "par-lay voo zon-gleh", "anglais"],
      ["Je ne comprends pas.", "我不明白。", "zhuh nuh kom-pron pah", "comprends"],
      ["Pouvez-vous répéter ?", "您能重复一遍吗？", "poo-vay voo ray-pay-tay", "répéter"],
      ["Parlez plus lentement, s'il vous plaît.", "请说慢一点。", "par-lay plu lont-mon", "lentement"],
      ["Comment dit-on cela en français ?", "这个用法语怎么说？", "ko-mon dee ton suh-la", "français"]
    ]
  },
  {
    id: "cat-daily",
    title: "日常需求",
    note: "表达想要、需要、感觉和基本状态。",
    phrases: [
      ["Je voudrais un café.", "我想要一杯咖啡。", "zhuh voo-dreh un ka-fay", "voudrais"],
      ["Je veux de l'eau.", "我想要水。", "zhuh vuh duh loh", "eau"],
      ["J'ai besoin d'aide.", "我需要帮助。", "zhay buh-zwang ded", "besoin"],
      ["J'ai faim.", "我饿了。", "zhay fang", "faim"],
      ["J'ai soif.", "我渴了。", "zhay swaf", "soif"],
      ["Je suis fatigué.", "我累了。", "zhuh swee fa-tee-gay", "fatigué"],
      ["Je suis perdu.", "我迷路了。", "zhuh swee pair-du", "perdu"],
      ["Je suis malade.", "我生病了。", "zhuh swee ma-lad", "malade"],
      ["Ça va ?", "你好吗？", "sa va", "Ça"],
      ["Ça va bien.", "我很好。", "sa va byen", "bien"],
      ["Comme ci, comme ça.", "一般般。", "kom see kom sa", "comme"],
      ["Il fait chaud.", "天气很热。", "eel feh sho", "chaud"],
      ["Il fait froid.", "天气很冷。", "eel feh frwah", "froid"],
      ["C'est très bien.", "这很好。", "seh treh byen", "très"],
      ["Ce n'est pas possible.", "这不可能 / 不行。", "suh neh pah po-see-bl", "possible"]
    ]
  },
  {
    id: "cat-time",
    title: "时间与数字",
    note: "约时间、确认日期和数量时最常用。",
    phrases: [
      ["Quelle heure est-il ?", "现在几点？", "kel eur eh teel", "heure"],
      ["Il est huit heures.", "现在八点。", "eel eh weet eur", "huit"],
      ["Aujourd'hui.", "今天。", "oh-zhoor-dwee", "Aujourd"],
      ["Demain.", "明天。", "duh-mang", "Demain"],
      ["Hier.", "昨天。", "yehr", "Hier"],
      ["Maintenant.", "现在。", "man-ten-on", "Maintenant"],
      ["Plus tard.", "晚一点。", "plu tar", "tard"],
      ["Une minute, s'il vous plaît.", "请等一分钟。", "oon mee-nut", "minute"],
      ["Je suis en retard.", "我迟到了。", "zhuh swee zon ruh-tar", "retard"],
      ["C'est ouvert ?", "这里开门吗？", "seh too-vehr", "ouvert"],
      ["C'est fermé.", "这里关门了。", "seh fehr-may", "fermé"],
      ["Un billet, s'il vous plaît.", "请给我一张票。", "un bee-yay", "billet"],
      ["Deux billets, s'il vous plaît.", "请给我两张票。", "duh bee-yay", "Deux"],
      ["Combien de temps ?", "需要多长时间？", "kom-byen duh ton", "temps"],
      ["À quelle heure ?", "几点？", "ah kel eur", "quelle"]
    ]
  },
  {
    id: "cat-travel",
    title: "交通与问路",
    note: "旅行、地铁、出租车和问方向。",
    phrases: [
      ["Où est la gare ?", "火车站在哪里？", "oo eh la gar", "gare"],
      ["Où sont les toilettes ?", "洗手间在哪里？", "oo son lay twa-let", "toilettes"],
      ["Je cherche l'hôtel.", "我在找酒店。", "zhuh shersh lo-tel", "cherche"],
      ["C'est loin ?", "远吗？", "seh lwang", "loin"],
      ["C'est près d'ici ?", "离这里近吗？", "seh preh dee-see", "près"],
      ["Allez tout droit.", "一直往前走。", "a-lay too drwah", "droit"],
      ["Tournez à gauche.", "向左转。", "toor-nay ah gosh", "gauche"],
      ["Tournez à droite.", "向右转。", "toor-nay ah drwat", "droite"],
      ["Je voudrais un taxi.", "我想要一辆出租车。", "zhuh voo-dreh un tak-see", "taxi"],
      ["À l'aéroport, s'il vous plaît.", "请去机场。", "ah lay-ro-por", "aéroport"],
      ["Combien ça coûte ?", "这要多少钱？", "kom-byen sa koot", "coûte"],
      ["Je descends ici.", "我在这里下车。", "zhuh day-son ee-see", "descends"],
      ["Le métro est où ?", "地铁在哪里？", "luh may-tro eh oo", "métro"],
      ["Ce bus va à Paris ?", "这辆公交去巴黎吗？", "suh bus va ah pa-ree", "Paris"],
      ["Je voudrais aller à cette adresse.", "我想去这个地址。", "zhuh voo-dreh a-lay", "adresse"]
    ]
  },
  {
    id: "cat-food",
    title: "餐饮购物",
    note: "点餐、买东西和结账。",
    phrases: [
      ["Une table pour deux, s'il vous plaît.", "请给两个人一张桌子。", "oon tabl poor duh", "table"],
      ["La carte, s'il vous plaît.", "请给我菜单。", "la kart", "carte"],
      ["Je voudrais commander.", "我想点餐。", "zhuh voo-dreh ko-mon-day", "commander"],
      ["Qu'est-ce que vous recommandez ?", "您推荐什么？", "kes kuh voo ruh-ko-mon-day", "recommandez"],
      ["Je suis végétarien.", "我是素食者。", "zhuh swee vay-zhay-ta-ryen", "végétarien"],
      ["Sans sucre, s'il vous plaît.", "请不要糖。", "son sukr", "sucre"],
      ["Sans glace, s'il vous plaît.", "请不要冰。", "son glas", "glace"],
      ["C'est délicieux.", "很好吃。", "seh day-lee-syuh", "délicieux"],
      ["L'addition, s'il vous plaît.", "请结账。", "la-dee-syon", "addition"],
      ["C'est combien ?", "多少钱？", "seh kom-byen", "combien"],
      ["C'est trop cher.", "太贵了。", "seh tro shehr", "cher"],
      ["Je peux payer par carte ?", "我可以刷卡吗？", "zhuh puh pay-yay par kart", "payer"],
      ["Je voudrais acheter ça.", "我想买这个。", "zhuh voo-dreh ash-tay sa", "acheter"],
      ["Avez-vous une taille plus grande ?", "有大一号的吗？", "a-vay voo oon tai", "taille"],
      ["Je regarde seulement.", "我只是看看。", "zhuh ruh-gard seul-mon", "regarde"]
    ]
  },
  {
    id: "cat-help",
    title: "求助与安全",
    note: "遇到麻烦时，先把关键信息说出来。",
    phrases: [
      ["Aidez-moi, s'il vous plaît.", "请帮帮我。", "ay-day mwah", "Aidez"],
      ["J'ai un problème.", "我有一个问题 / 麻烦。", "zhay un pro-blem", "problème"],
      ["Appelez la police.", "请叫警察。", "a-puh-lay la po-lees", "police"],
      ["Appelez un médecin.", "请叫医生。", "a-puh-lay un med-sang", "médecin"],
      ["Où est l'hôpital ?", "医院在哪里？", "oo eh lo-pee-tal", "hôpital"],
      ["J'ai perdu mon passeport.", "我的护照丢了。", "zhay pair-du mon pas-por", "passeport"],
      ["On m'a volé mon sac.", "我的包被偷了。", "on ma vo-lay mon sak", "sac"],
      ["C'est une urgence.", "这是紧急情况。", "seh toon ur-zhons", "urgence"],
      ["Je ne me sens pas bien.", "我感觉不舒服。", "zhuh nuh muh son pah byen", "sens"],
      ["Pouvez-vous m'aider ?", "您能帮我吗？", "poo-vay voo may-day", "aider"]
    ]
  }
];

const allPhrases = phraseGroups.flatMap((group) =>
  group.phrases.map(([fr, zh, sound, answer]) => ({ ...group, fr, zh, sound, answer }))
);

const attractions = [
  {
    name: "埃菲尔铁塔",
    french: "Tour Eiffel",
    place: "巴黎",
    intro: "巴黎最有代表性的地标之一，原本为 1889 年世界博览会建造。它适合作为认识法国的第一站：城市、建筑、浪漫想象，几乎都浓缩在这里。",
    tip: "适合学句子：Je voudrais aller à la Tour Eiffel."
  },
  {
    name: "卢浮宫",
    french: "Musée du Louvre",
    place: "巴黎",
    intro: "世界知名博物馆，收藏范围从古埃及、古希腊罗马到欧洲绘画。很多人会为《蒙娜丽莎》和玻璃金字塔而来，但它本身也是一座巨大的历史宫殿。",
    tip: "适合学句子：Où est le musée ?"
  },
  {
    name: "凡尔赛宫",
    french: "Château de Versailles",
    place: "凡尔赛",
    intro: "法国王室历史的象征，以镜厅、宫殿花园和宏大的巴洛克风格闻名。它很适合理解法国宫廷文化和“grand”的审美。",
    tip: "关键词：château 是“城堡 / 宫殿”。"
  },
  {
    name: "圣米歇尔山",
    french: "Mont-Saint-Michel",
    place: "诺曼底",
    intro: "海湾中的修道院小岛，涨潮时像从海里升起的童话城堡。它同时是自然景观、宗教建筑和中世纪街巷体验。",
    tip: "适合学句子：C'est très beau."
  },
  {
    name: "巴黎塞纳河畔",
    french: "Rives de la Seine",
    place: "巴黎",
    intro: "沿着塞纳河可以看到巴黎圣母院、桥梁、书摊和许多历史建筑。这里很适合慢慢散步，把法语问路句子真正用起来。",
    tip: "关键词：rive 是“河岸”。"
  },
  {
    name: "卢瓦尔河谷城堡群",
    french: "Châteaux de la Loire",
    place: "卢瓦尔河谷",
    intro: "法国著名城堡区域，香波堡、舍农索城堡等都在这里。这里比巴黎更像一页展开的法国文艺复兴建筑课本。",
    tip: "复数 châteaux 表示“城堡群”。"
  },
  {
    name: "蔚蓝海岸",
    french: "Côte d'Azur",
    place: "尼斯 / 戛纳一带",
    intro: "法国南部地中海沿岸，以海水、阳光、电影节和度假气氛出名。尼斯、戛纳、摩纳哥周边都是常见旅行目的地。",
    tip: "适合学句子：Il fait chaud."
  },
  {
    name: "普罗旺斯",
    french: "Provence",
    place: "法国东南部",
    intro: "以薰衣草田、古村、集市和南法生活气息闻名。它不只是风景，也很适合学习食物、颜色、天气相关的法语词。",
    tip: "适合学句子：C'est délicieux."
  }
];

const distractors = [
  "Bonjour", "Merci", "pardon", "voudrais", "combien", "gare", "droite", "carte",
  "aider", "temps", "bien", "Paris", "taxi", "eau", "toilettes", "problème"
];

let currentIndex = 0;
let currentQuestion = null;
let frenchVoice = null;

function findFrenchVoice() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  frenchVoice =
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("fr-fr")) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith("fr")) ||
    null;
}

function speakFrench(text) {
  if (!("speechSynthesis" in window)) {
    document.querySelector("#quizFeedback").textContent = "这个浏览器暂时不支持朗读功能。";
    return;
  }

  findFrenchVoice();
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = 0.82;
  utterance.pitch = 1.05;
  if (frenchVoice) utterance.voice = frenchVoice;
  window.speechSynthesis.speak(utterance);
}

function renderPhrases() {
  const container = document.querySelector("#phraseGroups");
  container.innerHTML = phraseGroups
    .map((group) => {
      const items = group.phrases
        .map(
          ([fr, zh, sound], index) => `
            <article class="phrase-item">
              <div class="phrase-line">
                <strong>${index + 1}. ${fr}</strong>
                <button class="mini-listen" type="button" data-phrase="${encodeURIComponent(fr)}">听</button>
              </div>
              <p>${zh}</p>
              <small>发音提示：${sound}</small>
            </article>
          `
        )
        .join("");

      return `
        <section class="phrase-group" id="${group.id}">
          <h3>${group.title}<small>${group.note}</small></h3>
          <div class="phrase-list">${items}</div>
        </section>
      `;
    })
    .join("");
}

function renderAttractions() {
  const container = document.querySelector("#attractionList");
  container.innerHTML = attractions
    .map(
      (item) => `
        <article class="attraction-item">
          <div class="attraction-kicker">
            <span>${item.place}</span>
            <span>${item.french}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.intro}</p>
          <span class="attraction-tip">${item.tip}</span>
        </article>
      `
    )
    .join("");
}

function makeQuestion(index) {
  const phrase = allPhrases[index % allPhrases.length];
  const blanked = phrase.fr.replace(phrase.answer, "_____");
  const pool = [...new Set([phrase.answer, ...distractors])]
    .filter((word) => word !== phrase.answer)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [phrase.answer, ...pool].sort(() => Math.random() - 0.5);
  return { phrase, blanked, options };
}

function renderQuiz(index = currentIndex) {
  const question = makeQuestion(index);
  currentQuestion = question;
  document.querySelector("#quizMeta").textContent = `题目 ${(index % allPhrases.length) + 1} / ${allPhrases.length}`;
  document.querySelector("#quizPrompt").textContent = question.blanked;
  document.querySelector("#quizTranslation").textContent = question.phrase.zh;
  document.querySelector("#quizFeedback").textContent = "";

  const options = document.querySelector("#quizOptions");
  options.innerHTML = "";
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.addEventListener("click", () => {
      const correct = option === question.phrase.answer;
      button.classList.add(correct ? "correct" : "wrong");
      document.querySelector("#quizFeedback").textContent = correct
        ? `对啦：${question.phrase.fr}（${question.phrase.zh}）`
        : `差一点。正确答案是 ${question.phrase.answer}：${question.phrase.fr}`;
      [...options.children].forEach((child) => {
        child.disabled = true;
        if (child.textContent === question.phrase.answer) child.classList.add("correct");
      });
    });
    options.appendChild(button);
  });

  speakFrench(question.phrase.fr);
}

function nextQuestion() {
  currentIndex = (currentIndex + 1) % allPhrases.length;
  renderQuiz(currentIndex);
}

function randomPractice() {
  currentIndex = Math.floor(Math.random() * allPhrases.length);
  renderQuiz(currentIndex);
  document.querySelector("#practice").scrollIntoView({ behavior: "smooth", block: "start" });
}

function speakCurrentQuestion() {
  if (currentQuestion) speakFrench(currentQuestion.phrase.fr);
}

function handlePhraseListen(event) {
  const button = event.target.closest(".mini-listen");
  if (!button) return;
  speakFrench(decodeURIComponent(button.dataset.phrase));
}

function highlightNav() {
  const links = [...document.querySelectorAll(".nav-list a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const active = sections
    .filter((section) => section.getBoundingClientRect().top < window.innerHeight * 0.42)
    .at(-1);

  if (!active) return;
  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${active.id}`);
  });
}

renderPhrases();
renderAttractions();
renderQuiz();

document.querySelector("#nextQuestion").addEventListener("click", nextQuestion);
document.querySelector("#randomPractice").addEventListener("click", randomPractice);
document.querySelector("#speakQuestion").addEventListener("click", speakCurrentQuestion);
document.querySelector("#phraseGroups").addEventListener("click", handlePhraseListen);
window.speechSynthesis?.addEventListener?.("voiceschanged", findFrenchVoice);
window.addEventListener("scroll", highlightNav, { passive: true });
