// SCL-90问题列表（完整90题）
const questions = [
    "头痛",
    "神经过敏，心中不踏实",
    "头脑中有不必要的想法或字句盘旋",
    "头昏或昏倒",
    "对异性的兴趣减退",
    "对旁人责备求全",
    "感到别人能控制您的思想",
    "责怪别人制造麻烦",
    "忘记性大",
    "担心自己的衣饰整齐及仪态的端正",
    "容易烦恼和激动",
    "胸痛",
    "害怕空旷的场所或街道",
    "感到自己的精力下降，活动减慢",
    "想结束自己的生命",
    "听到旁人听不到的声音",
    "发抖",
    "感到大多数人都不可信任",
    "胃口不好",
    "容易哭泣",
    "同异性相处时感到害羞不自在",
    "感到受骗，中了圈套或有人想抓住您",
    "无缘无故地突然感到害怕",
    "自己不能控制地大发脾气",
    "怕单独出门",
    "经常责怪自己",
    "腰痛",
    "感到难以完成任务",
    "感到孤独",
    "感到苦闷",
    "过分担忧",
    "对事物不感兴趣",
    "感到害怕",
    "您的感情容易受到伤害",
    "旁人能知道您的私下想法",
    "感到别人不理解您、不同情您",
    "感到人们对您不友好，不喜欢您",
    "做事必须做得很慢以保证做得正确",
    "心跳得很厉害",
    "恶心或胃部不舒服",
    "感到比不上他人",
    "肌肉酸痛",
    "感到有人在监视您、谈论您",
    "难以入睡",
    "做事必须反复检查",
    "难以作出决定",
    "怕乘电车、公共汽车、地铁或火车",
    "呼吸有困难",
    "一阵阵发冷或发热",
    "因为感到害怕而避开某些东西、场合或活动",
    "脑子变空了",
    "身体发麻或刺痛",
    "喉咙有梗塞感",
    "感到没有前途没有希望",
    "不能集中注意",
    "感到身体的某一部分软弱无力",
    "感到紧张或容易紧张",
    "感到手或脚发重",
    "想到死亡的事",
    "吃得太多",
    "当别人看着您或谈论您时感到不自在",
    "有一些不属于您自己的想法",
    "有想打人或伤害他人的冲动",
    "醒得太早",
    "必须反复洗手、点数目或触摸某些东西",
    "睡得不稳不深",
    "有想摔坏或破坏东西的冲动",
    "有一些别人没有的想法或念头",
    "感到对别人神经过敏",
    "在商店或电影院等人多的地方感到不自在",
    "感到做任何事情都很困难",
    "一阵阵恐惧或惊恐",
    "感到在公共场合吃东西很不舒服",
    "经常与人争论",
    "单独一人时神经很紧张",
    "别人对您的成绩没有作出恰当的评价",
    "即使和别人在一起也感到孤单",
    "感到坐立不安心神不定",
    "感到自己没有什么价值",
    "感到熟悉的东西变成陌生或不像是真的",
    "大叫或摔东西",
    "害怕会在公共场合昏倒",
    "感到别人想占您的便宜",
    "为一些有关\"性\"的想法而很苦恼",
    "认为应该因为自己的过错而受到惩罚",
    "感到要赶快把事情做完",
    "感到自己的身体有严重问题",
    "从未感到和其他人很亲近",
    "感到自己有罪",
    "感到自己的脑子有毛病"
];

// SCL-90因子分类
const factors = {
    "躯体化": [0, 11, 26, 39, 49, 55, 66, 75, 80],
    "强迫症状": [1, 9, 38, 44, 58, 64, 69, 76, 83],
    "人际关系敏感": [5, 20, 34, 35, 36, 67, 78, 81, 85],
    "抑郁": [3, 13, 15, 19, 28, 39, 47, 52, 63, 72, 86, 88],
    "焦虑": [2, 17, 22, 32, 53, 65, 71, 77, 89],
    "敌对": [6, 21, 40, 59, 68, 79, 84],
    "恐怖": [7, 12, 24, 31, 46, 50, 70, 73, 82],
    "偏执": [8, 18, 42, 60, 61, 74, 87],
    "精神病性": [10, 14, 23, 27, 29, 33, 37, 41, 56, 62, 79],
    "其他": [4, 16, 25, 30, 43, 45, 48, 51, 54, 57, 64, 69, 76, 83]
};

// 因子详细解释
const factorInterpretations = {
    "躯体化": {
        description: "主要反映主观的身体不适感，包括心血管、胃肠道、呼吸和其他系统的主诉不适，和头痛、背痛、肌肉酸痛，以及焦虑等躯体不适表现。",
        symptoms: [
            "心血管、胃肠道或呼吸系统不适",
            "头痛、背痛或肌肉酸痛",
            "其他身体不适感"
        ],
        scoreRanges: {
            "normal": "得分在24分以下，躯体症状表现不明显",
            "mild": "得分在24-36分之间，有轻微躯体不适感",
            "moderate": "得分在36分以上，表明个体在身体上有较明显的不适感，并常伴有头痛、肌肉酸痛等症状"
        }
    },
    "强迫症状": {
        description: "主要指那些明知没有必要，但又无法摆脱的无意义的思想、冲动和行为，还有一些比较一般的认知障碍的行为征象也在这一因子中反映。",
        symptoms: [
            "无意义的思想、冲动或行为",
            "强迫性行为或思维",
            "认知障碍的表现"
        ],
        scoreRanges: {
            "normal": "得分在20分以下，强迫症状不明显",
            "mild": "得分在20-30分之间，有轻微强迫症状",
            "moderate": "得分在30分以上，强迫症状较明显"
        }
    },
    "人际关系敏感": {
        description: "主要是指某些人际的不自在与自卑感，特别是与其他人相比较时更加突出。在人际交往中的自卑感，心神不安，明显的不自在，以及人际交流中的不良自我暗示，消极的期待等是这方面症状的典型原因。",
        symptoms: [
            "人际交往中的自卑感",
            "与他人相比感到不自在",
            "社交场合中的紧张和不安"
        ],
        scoreRanges: {
            "normal": "得分在18分以下，表明个体在人际关系上较为正常",
            "mild": "得分在18-27分之间，有人际关系敏感倾向",
            "moderate": "得分在27分以上，表明个体人际关系较为敏感，人际交往中自卑感较强"
        }
    },
    "抑郁": {
        description: "反映的是临床上忧郁症状群相联系的广泛的概念。忧郁苦闷的感情和心境是代表性症状，它还以对生活的兴趣减退，缺乏活动的愿望、丧失活动力等为特征，并包括失望、悲叹、与忧郁相联系的其它感知及躯体方面的问题。",
        symptoms: [
            "忧郁苦闷的感情和心境",
            "对生活兴趣减退",
            "缺乏活动愿望和动力",
            "失望和悲叹"
        ],
        scoreRanges: {
            "normal": "得分在26分以下，表明个体抑郁程度较弱",
            "mild": "得分在26-39分之间，有轻度抑郁症状",
            "moderate": "得分在39分以上，表明个体的抑郁程度较强，生活缺乏足够的兴趣"
        }
    },
    "焦虑": {
        description: "包括一些通常临床上明显与焦虑症状相联系的症状与体验。一般指那些无法静息、神经过敏、紧张、以及由此产生躯体征象（如震颤）。那种游离不定的焦虑及惊恐发作是本因子的主要内容。",
        symptoms: [
            "无法静息、神经过敏",
            "紧张和焦虑",
            "躯体征象如震颤",
            "游离不定的焦虑及惊恐发作"
        ],
        scoreRanges: {
            "normal": "得分在20分以下，表明个体不易焦虑",
            "mild": "得分在20-30分之间，有轻度焦虑症状",
            "moderate": "得分在30分以上，表明个体较易焦虑，易表现出烦躁、不安静"
        }
    },
    "敌对": {
        description: "主要从三方面来反映敌对的表现：思想、感情及行为。其项目包括厌烦的感觉，摔物，争论直到不可控制的脾气暴发等各方面。",
        symptoms: [
            "厌烦的感觉",
            "争论和摔物",
            "不可控制的脾气暴发"
        ],
        scoreRanges: {
            "normal": "得分在12分以下表明个体容易表现出友好的思想、情感和行为",
            "mild": "得分在12-18分之间，有轻度敌对倾向",
            "moderate": "得分在18分以上，表明个体易表现出敌对的思想、情感和行为"
        }
    },
    "恐怖": {
        description: "与传统的恐怖状态所反映的内容基本一致，恐惧的对象包括出门旅行，空旷场地、人群、或公共场合及交通工具。此外还有反映社交恐怖的项目。",
        symptoms: [
            "对出门旅行的恐惧",
            "对空旷场地的恐惧",
            "对人群或公共场合的恐惧",
            "社交恐怖"
        ],
        scoreRanges: {
            "normal": "得分在14分以下，表明个体的恐怖症状不明显",
            "mild": "得分在14-21分之间，有轻度恐怖症状",
            "moderate": "得分在21分以上，表明个体恐怖症状较为明显"
        }
    },
    "偏执": {
        description: "偏执是一个十分复杂的概念，本因子只是包括了它的一些基本内容，主要是指思维方面，如投射性思维，敌对、猜疑、关系妄想、忘想、被动体验和夸大等。",
        symptoms: [
            "投射性思维",
            "敌对和猜疑",
            "关系妄想",
            "被动体验和夸大"
        ],
        scoreRanges: {
            "normal": "得分在12分以下，表明个体的偏执症状不明显",
            "mild": "得分在12-18分之间，有轻度偏执倾向",
            "moderate": "得分在18分以上，表明个体的偏执症状明显"
        }
    },
    "精神病性": {
        description: "反映各式各样的急性症状和行为，即限定不严的精神病性过程的症状表现。",
        symptoms: [
            "急性症状和行为",
            "精神病性过程的症状表现"
        ],
        scoreRanges: {
            "normal": "得分在20分以下，表明个体的精神病性症状不明显",
            "mild": "得分在20-30分之间，有轻度精神病性症状",
            "moderate": "得分在30分以上，表明个体的精神病性症状较为明显"
        }
    },
    "其他": {
        description: "作为附加项目或其他，作为第10个因子来处理，包括反映睡眠及饮食情况的项目。",
        symptoms: [
            "睡眠问题",
            "饮食问题",
            "其他未分类症状"
        ],
        scoreRanges: {
            "normal": "得分较低，无明显症状",
            "mild": "得分中等，有轻微症状",
            "moderate": "得分较高，症状较为明显"
        }
    }
};

// 初始化变量
let currentQuestion = 0;
let answers = new Array(questions.length);
let factorChart = null;
let testCompleted = false;
let autoAdvanceTimeout = null; // 用于存储自动跳转的timeout

// DOM元素
const introPanel = document.querySelector('.intro-panel');
const testPanel = document.getElementById('test-screen');
const resultPanel = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const submitBtn = document.getElementById('submit-btn');
const startBtn = document.getElementById('start-btn');
const progressBar = document.getElementById('progress');
const progressPercentage = document.getElementById('progress-percentage');
const totalScoreElement = document.getElementById('total-score');
const averageScoreElement = document.getElementById('average-score');
const positiveItemsElement = document.getElementById('positive-items');
const positiveItemsDetailElement = document.getElementById('positive-items-detail');
const positiveAverageElement = document.getElementById('positive-average');
const positiveIndicatorElement = document.getElementById('positive-indicator');
const totalInterpretationElement = document.getElementById('total-interpretation');
const positiveInterpretationElement = document.getElementById('positive-interpretation');
const positiveAverageInterpretationElement = document.getElementById('positive-average-interpretation');
const factorsTableBody = document.getElementById('factors-table-body');
const factorsContainer = document.getElementById('factors-container');
const generalInterpretationElement = document.getElementById('general-interpretation');
const recommendationElement = document.getElementById('recommendation');
const reportLinkElement = document.getElementById('report-link');
const debugInfoElement = document.getElementById('debug-info');

// 显示调试信息
function showDebugInfo(info) {
    debugInfoElement.textContent = info;
    debugInfoElement.style.display = 'block';
    setTimeout(() => {
        debugInfoElement.style.display = 'none';
    }, 3000);
}

// 检查是否已经完成测试
function checkTestCompletion() {
    const savedAnswers = localStorage.getItem('scl90_answers');
    const savedResults = localStorage.getItem('scl90_results');
    
    if (savedAnswers && savedResults) {
        answers = JSON.parse(savedAnswers);
        testCompleted = true;
        
        // 直接显示结果
        introPanel.style.display = 'none';
        testPanel.style.display = 'none';
        resultPanel.style.display = 'block';
        
        // 加载保存的结果
        const results = JSON.parse(savedResults);
        displayResults(results);
    }
}

// 开始测试
startBtn.addEventListener('click', () => {
    // 如果已经完成测试，直接显示结果
    if (testCompleted) {
        introPanel.style.display = 'none';
        testPanel.style.display = 'none';
        resultPanel.style.display = 'block';
        return;
    }
    
    introPanel.style.display = 'none';
    testPanel.style.display = 'block';
    showQuestion(currentQuestion);
});

// 显示特定问题
function showQuestion(index) {
    // 清除之前的自动跳转
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    
    // 更新问题文本
    questionText.textContent = `${index + 1}. ${questions[index]}`;
    
    // 清空选项容器
    optionsContainer.innerHTML = '';
    
    // 创建选项
    const optionLabels = ["没有", "很轻", "中等", "偏重", "严重"];
    const optionValues = [0, 1, 2, 3, 4];
    
    optionValues.forEach((value, i) => {
        const option = document.createElement('div');
        option.className = 'option';
        if (answers[index] === value) {
            option.classList.add('selected');
        }
        
        option.innerHTML = `
            <input type="radio" name="question-${index}" value="${value}" id="option-${index}-${value}" 
                ${answers[index] === value ? 'checked' : ''}>
            <label class="option-label" for="option-${index}-${value}">${optionLabels[i]}</label>
            <span class="option-value">${value}分</span>
        `;
        
        // 使用一次性事件监听器，避免重复绑定
        const handleOptionClick = () => {
            // 移除之前的选择
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // 添加新选择
            option.classList.add('selected');
            
            // 设置答案
            answers[index] = value;
            
            // 更新单选按钮状态
            document.getElementById(`option-${index}-${value}`).checked = true;
            
            // 更新进度条
            updateProgressBar();
            
            // 保存答案到本地存储
            localStorage.setItem('scl90_answers', JSON.stringify(answers));
            
            // 如果是最后一题，显示提交按钮
            if (index === questions.length - 1) {
                submitBtn.style.display = 'block';
                showDebugInfo(`已回答第${index+1}题，这是最后一题`);
            } else {
                // 如果不是最后一题，自动跳转到下一题
                showDebugInfo(`已回答第${index+1}题，准备跳转到第${index+2}题`);
                autoAdvanceTimeout = setTimeout(() => {
                    currentQuestion++;
                    showQuestion(currentQuestion);
                }, 500); // 0.5秒后自动跳转
            }
        };
        
        // 添加事件监听器
        option.addEventListener('click', handleOptionClick, { once: true });
        
        optionsContainer.appendChild(option);
    });
    
    // 更新进度条
    updateProgressBar();
    
    // 更新按钮状态
    prevBtn.disabled = index === 0;
    
    // 显示提交按钮（如果是最后一题且已回答）
    if (index === questions.length - 1 && answers[index] !== undefined) {
        submitBtn.style.display = 'block';
    } else {
        submitBtn.style.display = 'none';
    }
    
    showDebugInfo(`显示第${index+1}题，已回答${answers.filter(a => a !== undefined).length}题`);
}

// 更新进度条 - 修复版本
function updateProgressBar() {
    const answeredCount = answers.filter(a => a !== undefined).length;
    const progress = (answeredCount / questions.length) * 100;
    
    progressBar.style.width = `${progress}%`;
    progressPercentage.textContent = `${Math.round(progress)}%`;
    
    showDebugInfo(`进度更新：已回答${answeredCount}题，进度${Math.round(progress)}%`);
}

// 上一题
prevBtn.addEventListener('click', () => {
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
});

// 提交答案
submitBtn.addEventListener('click', () => {
    if (autoAdvanceTimeout) {
        clearTimeout(autoAdvanceTimeout);
        autoAdvanceTimeout = null;
    }
    
    // 检查是否所有问题都已回答
    const unanswered = answers.some(answer => answer === undefined);
    if (unanswered) {
        alert('请回答所有问题后再提交');
        return;
    }
    
    // 计算结果
    const results = calculateResult();
    
    // 保存结果到本地存储
    localStorage.setItem('scl90_results', JSON.stringify(results));
    testCompleted = true;
    
    // 显示结果屏幕
    testPanel.style.display = 'none';
    resultPanel.style.display = 'block';
    
    // 显示结果
    displayResults(results);
});

// 计算结果
function calculateResult() {
    // 计算总分
    const totalScore = answers.reduce((sum, score) => sum + (score || 0), 0);
    
    // 计算平均分
    const averageScore = (totalScore / questions.length).toFixed(2);
    
    // 计算阳性项目数（评分≥2的项目）
    const positiveItems = answers.filter(score => score >= 2).length;
    
    // 计算阳性症状均分（阳性项目的平均分）
    const positiveScores = answers.filter(score => score >= 2);
    const positiveAverage = positiveScores.length > 0 ? 
        (positiveScores.reduce((sum, score) => sum + score, 0) / positiveScores.length).toFixed(2) : "0";
    
    // 计算各因子分
    const factorScores = {};
    for (const [factorName, questionIndexes] of Object.entries(factors)) {
        const factorQuestions = questionIndexes.filter(index => index < answers.length);
        const factorTotal = factorQuestions.reduce((sum, index) => sum + (answers[index] || 0), 0);
        factorScores[factorName] = {
            total: factorTotal,
            average: (factorTotal / factorQuestions.length).toFixed(2)
        };
    }
    
    return {
        totalScore,
        averageScore,
        positiveItems,
        positiveAverage,
        factorScores
    };
}

// 显示结果
function displayResults(results) {
    const { totalScore, averageScore, positiveItems, positiveAverage, factorScores } = results;
    
    // 显示总分和平均分
    totalScoreElement.textContent = totalScore;
    averageScoreElement.textContent = averageScore;
    positiveItemsElement.textContent = positiveItems;
    positiveItemsDetailElement.textContent = `${positiveItems}/90`;
    positiveAverageElement.textContent = positiveAverage;
    
    // 总体解释
    let totalInterpretation = "";
    let interpretationClass = "";
    if (totalScore < 160) {
        totalInterpretation = "正常范围";
        interpretationClass = "normal";
    } else if (totalScore < 250) {
        totalInterpretation = "轻度症状";
        interpretationClass = "mild";
    } else if (totalScore < 350) {
        totalInterpretation = "中度症状";
        interpretationClass = "moderate";
    } else {
        totalInterpretation = "重度症状";
        interpretationClass = "severe";
    }
    
    totalInterpretationElement.textContent = totalInterpretation;
    totalInterpretationElement.className = `score-interpretation ${interpretationClass}`;
    
    // 阳性项目数解释
    let positiveInterpretation = "";
    let positiveInterpretationClass = "";
    if (positiveItems < 43) {
        positiveInterpretation = "正常";
        positiveInterpretationClass = "normal";
    } else {
        positiveInterpretation = "阳性";
        positiveInterpretationClass = "severe";
    }
    
    positiveInterpretationElement.textContent = positiveInterpretation;
    positiveInterpretationElement.className = `score-interpretation ${positiveInterpretationClass}`;
    
    // 阳性症状均分解释
    let positiveAverageInterpretation = "";
    let positiveAverageInterpretationClass = "";
    const numericPositiveAverage = parseFloat(positiveAverage);
    
    if (numericPositiveAverage < 1.5) {
        positiveAverageInterpretation = "正常";
        positiveAverageInterpretationClass = "normal";
    } else if (numericPositiveAverage < 2.5) {
        positiveAverageInterpretation = "轻度";
        positiveAverageInterpretationClass = "mild";
    } else if (numericPositiveAverage < 3.5) {
        positiveAverageInterpretation = "中度";
        positiveAverageInterpretationClass = "moderate";
    } else {
        positiveAverageInterpretation = "重度";
        positiveAverageInterpretationClass = "severe";
    }
    
    positiveAverageInterpretationElement.textContent = positiveAverageInterpretation;
    positiveAverageInterpretationElement.className = `score-interpretation ${positiveAverageInterpretationClass}`;
    
    // 阳性指示器
    if (totalScore >= 160 || positiveItems >= 43) {
        positiveIndicatorElement.textContent = "您的测试总分为" + totalScore + "分，您的阳性项目数为" + positiveItems + "项，综合以上结果，您的总评估结果为阳性";
    } else {
        positiveIndicatorElement.textContent = "您的测试总分为" + totalScore + "分，您的阳性项目数为" + positiveItems + "项，综合以上结果，您的总评估结果为阴性";
    }
    
    // 生成报告链接
    const reportId = generateReportId();
    reportLinkElement.textContent = window.location.href.split('?')[0] + '?report=' + reportId;
    
    // 总体评估和建议
    let generalInterpretation = "";
    let recommendation = "";
    
    if (totalScore < 160) {
        generalInterpretation = "根据测试结果，您目前的心理状态总体良好，未发现明显的心理症状。";
        recommendation = "继续保持健康的生活方式和积极的心态。定期进行自我心理调适，保持社交活动，适当锻炼，有助于维持良好的心理状态。";
    } else if (totalScore < 250) {
        generalInterpretation = "测试显示您可能存在一些心理困扰，某些方面有轻微症状表现。";
        recommendation = "建议关注自己的情绪变化，尝试通过运动、社交或兴趣爱好来调节心情。如果这种状态持续，可以考虑寻求专业建议。";
    } else if (totalScore < 350) {
        generalInterpretation = "测试结果表明您可能有一定程度的心理困扰，多个方面有中度症状表现。";
        recommendation = "建议与朋友或家人沟通您的感受，或者考虑咨询心理健康专业人士获取支持。早期干预可以帮助防止症状进一步加重。";
    } else {
        generalInterpretation = "测试结果显示您可能正经历显著的心理困扰，多个方面有重度症状表现。";
        recommendation = "强烈建议您寻求专业心理健康服务，与心理咨询师或医生讨论您的情况。请记住，寻求帮助是坚强而非软弱的表现。";
    }
    
    generalInterpretationElement.textContent = generalInterpretation;
    recommendationElement.textContent = recommendation;
    
    // 显示各因子分表格
    renderFactorTable(factorScores);
    
    // 显示各因子详细分析
    renderFactorDetails(factorScores);
    
    // 创建图表
    createFactorChart(factorScores);
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 生成报告ID
function generateReportId() {
    return 'report_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// 渲染因子表格
function renderFactorTable(factorScores) {
    factorsTableBody.innerHTML = '';
    
    for (const [factorName, scores] of Object.entries(factorScores)) {
        const numericScore = parseFloat(scores.average);
        
        let interpretation = "";
        if (numericScore < 1.5) {
            interpretation = "正常";
        } else if (numericScore < 2.5) {
            interpretation = "轻度";
        } else if (numericScore < 3.5) {
            interpretation = "中度";
        } else {
            interpretation = "重度";
        }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${factorName}</td>
            <td>${scores.total}</td>
            <td>${scores.average}</td>
            <td>${interpretation}</td>
        `;
        factorsTableBody.appendChild(row);
    }
}

// 渲染因子详细分析
function renderFactorDetails(factorScores) {
    factorsContainer.innerHTML = '';
    
    for (const [factorName, scores] of Object.entries(factorScores)) {
        const factorElem = document.createElement('div');
        factorElem.className = 'factor';
        
        let interpretation = "";
        let interpretationClass = "";
        const numericScore = parseFloat(scores.average);
        
        if (numericScore < 1.5) {
            interpretation = "正常范围";
            interpretationClass = "normal";
        } else if (numericScore < 2.5) {
            interpretation = "轻度症状";
            interpretationClass = "mild";
        } else if (numericScore < 3.5) {
            interpretation = "中度症状";
            interpretationClass = "moderate";
        } else {
            interpretation = "重度症状";
            interpretationClass = "severe";
        }
        
        // 计算进度条宽度（最大4分）
        const progressWidth = (numericScore / 4) * 100;
        
        // 设置进度条颜色
        let progressColor = "#2ecc71"; // 正常 - 绿色
        if (numericScore >= 1.5 && numericScore < 2.5) progressColor = "#f39c12"; // 轻度 - 黄色
        else if (numericScore >= 2.5 && numericScore < 3.5) progressColor = "#e67e22"; // 中度 - 橙色
        else if (numericScore >= 3.5) progressColor = "#e74c3c"; // 重度 - 红色
        
        // 获取因子详细解释
        const factorInfo = factorInterpretations[factorName] || {};
        
        factorElem.innerHTML = `
            <div class="factor-header">
                <div class="factor-name">${factorName}</div>
                <div class="factor-score">${scores.average} - ${interpretation}</div>
            </div>
            <div class="factor-progress">
                <div class="factor-progress-bar" style="width: ${progressWidth}%; background: ${progressColor};"></div>
            </div>
            
            <div class="factor-details">
                <h4>${factorName}因子详解</h4>
                <p>${factorInfo.description || ''}</p>
                
                <h4>主要症状表现：</h4>
                <ul class="symptom-list">
                    ${factorInfo.symptoms ? factorInfo.symptoms.map(symptom => `<li>${symptom}</li>`).join('') : ''}
                </ul>
                
                <h4>分数解读：</h4>
                <p>${factorInfo.scoreRanges ? factorInfo.scoreRanges[interpretationClass.toLowerCase()] || '' : ''}</p>
            </div>
        `;
        factorsContainer.appendChild(factorElem);
    }
}

// 创建因子图表
function createFactorChart(factorScores) {
    const ctx = document.getElementById('factorChart').getContext('2d');
    
    // 销毁现有图表（如果存在）
    if (factorChart) {
        factorChart.destroy();
    }
    
    // 准备图表数据
    const labels = Object.keys(factorScores);
    const data = Object.values(factorScores).map(scores => parseFloat(scores.average));
    
    // 设置背景颜色
    const backgroundColors = data.map(score => {
        if (score < 1.5) return '#2ecc71'; // 正常 - 绿色
        if (score < 2.5) return '#f39c12'; // 轻度 - 黄色
        if (score < 3.5) return '#e67e22'; // 中度 - 橙色
        return '#e74c3c'; // 重度 - 红色
    });
    
    // 创建图表
    factorChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '因子得分',
                data: data,
                backgroundColor: backgroundColors,
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'SCL-90各因子得分',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `得分: ${context.raw}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 4,
                    title: {
                        display: true,
                        text: '分数'
                    },
                    ticks: {
                        callback: function(value) {
                            if (value === 1.5) return '轻度阈值';
                            if (value === 2.5) return '中度阈值';
                            if (value === 3.5) return '重度阈值';
                            return value;
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '因子'
                    }
                }
            }
        }
    });
}

// 初始化页面
window.addEventListener('load', () => {
    // 检查URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const reportId = urlParams.get('report');
    
    if (reportId) {
        // 如果有报告ID，尝试加载报告
        checkTestCompletion();
    }
    
    // 添加淡入效果
    document.body.style.opacity = 0;
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = 1;
    }, 100);
});