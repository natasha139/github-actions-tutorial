export const chapters = [
  {
    id: 'ch1',
    title: '第一章：什么是 GitHub Actions？',
    metaphor: {
      title: '教务处的自动批改系统',
      description: '想象你是一所学校的校长。以前学生交作业，老师要手动批改。现在你引入了“自动批改系统”。只要学生把作业放进收件箱，系统就会自动检查语法、打分。GitHub Actions 就是这套系统，只不过它批改的是代码。'
    },
    trace: {
      startAction: '开发者点击“保存并推送到 GitHub”',
      steps: [
        '代码到达 GitHub 仓库（学生把作业放进收件箱）',
        'GitHub 发现新代码，触发 Workflow（收件箱感应到新作业，按响铃铛）',
        'Runner 启动，按 YAML 步骤执行（自动批改机开机，读取批改标准）',
        '任务完成，显示绿勾或红叉（返回成绩单给学生）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，我刚提交了最新的代码作业！', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '收到了。我正在启动一台干净的电脑（Runner）来检查你的作业。', avatar: '🤖' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '第一步：检查语法错误... 没问题！', avatar: '🤖' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '第二步：运行测试... 糟糕，第 42 行报错了，作业退回！', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '哎呀，我马上修改再交一次！', avatar: '👨‍💻' }
    ],
    codeTranslations: [
      {
        code: `name: Check Homework\non: [push]\njobs:\n  grade:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4`,
        translation: `【大白话翻译】\n名字：检查作业\n触发条件：当有人提交作业时 (push)\n工作内容：\n  批改任务：\n    工作环境：借用一台最新的 Ubuntu 电脑\n    具体步骤：\n      - 第一步：把学生的作业本拿过来 (checkout)`
      }
    ],
    quiz: {
      question: '情景应用：如果学生抱怨说，他们交了作业，但系统完全没有反应（没有开始批改）。你应该去排查哪个文件或配置？',
      options: [
        '检查作业里的拼写错误。',
        '检查 YAML 文件里的 `on:` 触发条件是否写对了。',
        '换一台更快的电脑来批改。'
      ],
      correctAnswer: 1,
      explanation: '对！`on:` 决定了系统什么时候启动。如果条件没写对（比如写成了 pull_request 但学生是 push），系统就不会被唤醒。'
    }
  },
  {
    id: 'ch2',
    title: '第二章：结合 Python 自动化',
    metaphor: {
      title: '代课老师的标准化教案',
      description: 'Python 脚本就像一位代课老师。为了让代课老师能顺利上课，你必须在教案里写清楚：去哪里拿教材（安装依赖），第一节课讲什么（运行脚本）。GitHub Actions 就是那个负责把教案递给代课老师，并监督他上课的教务主任。'
    },
    trace: {
      startAction: '触发定时任务 (Schedule) 或代码推送',
      steps: [
        'GitHub Actions 启动一台新电脑（教务主任安排了一间空教室）',
        '安装 Python 环境（在教室里装上黑板和投影仪）',
        '运行 pip install -r requirements.txt（让代课老师去领教材和教具）',
        '运行 python main.py（代课老师开始按教案上课）'
      ]
    },
    chat: [
      { role: 'teacher', name: 'GitHub Actions (Principal)', text: 'Python 老师，请去 302 教室准备上课。', avatar: '👔' },
      { role: 'student', name: 'Python (Substitute)', text: '好的，但我需要 Python 3.10 的环境，这里只有 3.8。', avatar: '🐍' },
      { role: 'teacher', name: 'GitHub Actions (Principal)', text: '没问题，我马上用 setup-python 给你升级环境。', avatar: '👔' },
      { role: 'student', name: 'Python (Substitute)', text: '环境好了！但我还需要 requests 库来发网络请求。', avatar: '🐍' },
      { role: 'teacher', name: 'GitHub Actions (Principal)', text: '执行 pip install，教材马上送到。现在可以开始运行你的脚本了！', avatar: '👔' }
    ],
    codeTranslations: [
      {
        code: `steps:\n  - uses: actions/setup-python@v5\n    with:\n      python-version: '3.10'\n  - run: pip install -r requirements.txt\n  - run: python script.py`,
        translation: `【大白话翻译】\n具体步骤：\n  - 动作：布置 Python 环境\n    要求：必须是 3.10 版本\n  - 动作：去领教材（安装依赖包）\n  - 动作：开始上课（执行 script.py 脚本）`
      }
    ],
    quiz: {
      question: '情景应用：Python 脚本在你的本地电脑运行正常，但在 GitHub Actions 里报错说 "ModuleNotFoundError: No module named \'requests\'"。你应该怎么办？',
      options: [
        '重新启动 GitHub Actions。',
        '在 YAML 文件里加上 `run: pip install requests` 或确保它在 requirements.txt 里。',
        '把 Python 版本降级。'
      ],
      correctAnswer: 1,
      explanation: '正确！GitHub Actions 每次都在一台全新的空电脑上运行。你的本地电脑装了 requests，但新电脑没有，所以必须在教案（YAML）里明确写出安装步骤。'
    }
  },
  {
    id: 'ch3',
    title: '第三章：部署到 Cloudflare',
    metaphor: {
      title: '校报的全球印刷厂',
      description: '你写好了一篇精彩的校报（代码）。以前，你得自己复印并一张张贴到各个班级。Cloudflare 就像一个拥有全球分店的超级印刷厂。只要你把原稿交给它，它瞬间就能把校报印发到全世界的每一个角落。'
    },
    trace: {
      startAction: 'Python 脚本生成了最新的静态网页文件',
      steps: [
        '网页文件生成完毕，存放在 ./dist 文件夹（校报排版完成，放在桌上）',
        'GitHub Actions 拿到 Cloudflare 的 API 钥匙（出示印刷厂的 VIP 会员卡）',
        '通过 Wrangler 动作将文件上传（把原稿快递给印刷厂）',
        'Cloudflare 接收文件并分发到全球边缘节点（印刷厂开始全球同步印刷分发）'
      ]
    },
    chat: [
      { role: 'student', name: 'GitHub Actions (Editor)', text: '校报排版好了！Cloudflare 厂长，请查收原稿。', avatar: '📝' },
      { role: 'teacher', name: 'Cloudflare (Printer)', text: '请出示你的 API Token（暗号），我得确认你是本校的编辑。', avatar: '☁️' },
      { role: 'student', name: 'GitHub Actions (Editor)', text: '这是我的 Token：***（从 Secrets 里拿出来的）。', avatar: '📝' },
      { role: 'teacher', name: 'Cloudflare (Printer)', text: '暗号正确！正在接收 ./dist 文件夹的内容... 接收完毕！', avatar: '☁️' },
      { role: 'teacher', name: 'Cloudflare (Printer)', text: '已经把你的校报分发到全球 300 多个城市的节点了，读者访问秒开！', avatar: '☁️' }
    ],
    codeTranslations: [
      {
        code: `steps:\n  - name: Deploy to Cloudflare Pages\n    uses: cloudflare/pages-action@v1\n    with:\n      apiToken: \${{ secrets.CF_API_TOKEN }}\n      accountId: \${{ secrets.CF_ACCOUNT_ID }}\n      projectName: my-school-news\n      directory: ./dist`,
        translation: `【大白话翻译】\n具体步骤：\n  - 任务名：发布到 Cloudflare\n    使用工具：Cloudflare 官方快递员\n    携带物品：\n      VIP卡号：从保险箱(secrets)拿的 API Token\n      账户ID：从保险箱拿的 Account ID\n      项目名：校报名称 (my-school-news)\n      原稿位置：桌上的 ./dist 文件夹`
      }
    ],
    quiz: {
      question: '情景应用：你发现部署失败，错误提示是 "Authentication error: Invalid API Token"。你应该去哪里排查？',
      options: [
        '检查 Python 脚本是否生成了 ./dist 文件夹。',
        '去 GitHub 仓库的 Settings -> Secrets 检查 CF_API_TOKEN 是否填错或过期。',
        '检查 Cloudflare 的服务器是不是宕机了。'
      ],
      correctAnswer: 1,
      explanation: '完全正确！API Token 就是你的 VIP 身份证明。如果提示无效，说明保险箱（Secrets）里的密码不对，或者密码已经过期了，需要重新生成一个。'
    }
  },
  {
    id: 'ch4',
    title: '第四章：管理环境变量与密钥 (.env)',
    metaphor: {
      title: '私密储物柜、物品清单与教务处保险箱',
      description: '想象 .env 文件是你家里的私密储物柜，装着真钥匙（API Key）。保安（.gitignore）绝不允许你把它带进学校（GitHub）。那别人怎么知道你需要哪些钥匙？这就需要 .env.example（物品清单）。它是一张公开的填空卷，只写“需要大门钥匙”，不给真钥匙。这样，CI/CD 系统（代课老师）一看清单，就知道该去教务处保险箱（GitHub Secrets）里准备哪些真钥匙了。'
    },
    trace: {
      startAction: 'Python 脚本需要 API Key 来获取天气数据',
      steps: [
        '本地开发：脚本从家里的 .env 文件读取真钥匙',
        '提交代码：.gitignore 拦住 .env，但放行了 .env.example（物品清单）',
        '配置 CI/CD：管理员看着 .env.example，把真钥匙存进 GitHub Secrets 保险箱',
        '云端运行：GitHub Actions 从保险箱取出钥匙，通过 YAML 塞给 Python 脚本'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，既然 .env 不能上传，那新同事或者 CI/CD 系统怎么知道需要配置哪些密码？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '好问题！所以我们需要一个 .env.example 文件。它就像一个填空题模板，只写变量名，不写密码（比如 API_KEY=your_key_here）。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '懂了！这个模板可以安全地公开提交到 GitHub。大家看着模板，就知道要去 GitHub Secrets 里配置哪些环境变量了！', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '完全正确。在 CI/CD 流水线中，我会对照着这个清单，从 Secrets 保险箱里把真实的密码提取出来，在运行时注入给程序。', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `# .env.example (公开提交到 GitHub)\nAPI_KEY=your_api_key_here\nDB_PASS=your_database_password`,
        translation: `【大白话翻译】\n公开的物品清单：\n需要一把叫 API_KEY 的钥匙（真钥匙请自己找）\n需要一把叫 DB_PASS 的钥匙（真钥匙请自己找）`
      },
      {
        code: `steps:\n  - run: python script.py\n    env:\n      API_KEY: \${{ secrets.MY_API_KEY }}`,
        translation: `【大白话翻译】\nCI/CD YAML 配置：\n  - 动作：运行 Python 脚本\n    环境变量（随身携带的纸条）：\n      API_KEY：从学校保险箱(secrets)里拿出来的真实 MY_API_KEY`
      }
    ],
    interactiveComponent: 'EnvEditor',
    quiz: {
      question: '情景应用：新同事拉取了你的代码，准备配置 CI/CD 流水线，但他不知道需要去 GitHub Secrets 里配置哪些环境变量。你应该怎么做？',
      options: [
        '把你的 `.env` 文件私发给他。',
        '在代码仓库里提供一个 `.env.example` 文件，列出所有需要的变量名。',
        '让他直接运行代码，看哪里报错就去配置哪个。'
      ],
      correctAnswer: 1,
      explanation: '正确！`.env.example` 是最佳实践。它作为一个公开的模板提交到代码库，既保护了真实密钥的安全，又明确告诉了团队成员和 CI/CD 系统需要准备哪些环境变量。'
    }
  },
  {
    id: 'ch5',
    title: '第五章：部署 Python 到 Cloudflare Workers',
    metaphor: {
      title: '全球分身客服与物流主管',
      description: '以前你写 Python 脚本，就像在自己电脑上雇了一个客服，只能服务本地。Cloudflare Workers 就像是克隆技术，能把你的 Python 客服瞬间克隆到全球数百个城市的办事处。而 GitHub Actions 就是那个物流主管，负责把你的代码打包，并安全地护送到克隆中心。'
    },
    trace: {
      startAction: '开发者推送 Python 代码到 GitHub',
      steps: [
        'GitHub Actions 启动，准备部署环境（物流主管接单）',
        '调用 Wrangler 部署工具（呼叫 Cloudflare 官方快递车）',
        '读取 wrangler.toml 配置（查看克隆中心的说明书）',
        '将 Python 代码打包并分发到全球边缘节点（客服分身瞬间到达全球各地）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，Python 也能运行在 Cloudflare Workers 上吗？我以为它只支持 JavaScript！', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '以前是这样，但现在 Cloudflare 支持了 Pyodide，这让 Python 也能在边缘节点上飞速运行！', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '太酷了！那我怎么用 GitHub Actions 把它部署上去呢？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '非常简单！你只需要在项目里放一个 wrangler.toml 配置文件，然后让 Actions 运行 wrangler-action 就可以了。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: 'wrangler.toml 具体是干什么用的？里面要写些什么配置呢？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '它就像是给克隆中心的“说明书”。里面有几个关键配置：\n1. `name`: 你的 Worker 名字。\n2. `main`: 程序的入口文件（比如 src/index.py）。\n3. `compatibility_date`: 兼容性日期，确保 Cloudflare 运行环境的版本稳定。\n4. `kv_namespaces`: 如果你需要用 KV 存储数据，就在这里绑定。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那 wrangler-action 是怎么用到这个文件的？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '当 GitHub Actions 运行 `cloudflare/wrangler-action` 时，它会自动在你的代码仓库根目录寻找 `wrangler.toml`。找到后，它就会按照里面的说明书，把你的 Python 代码打包并部署到 Cloudflare！', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `name = "my-python-worker"\nmain = "src/index.py"\ncompatibility_date = "2024-03-20"\n\n# 绑定 KV 命名空间\n[[kv_namespaces]]\nbinding = "MY_KV"\nid = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"`,
        translation: `【大白话翻译】\nwrangler.toml 说明书：\n  名字：叫 "my-python-worker"\n  入口：从 "src/index.py" 开始执行\n  环境版本：使用 "2024-03-20" 的特性\n  \n  附加装备（KV 存储）：\n    代码里叫它："MY_KV"\n    真实仓库编号："xxxx..."`
      },
      {
        code: `steps:\n  - uses: actions/checkout@v4\n  - name: Deploy to Cloudflare Workers\n    uses: cloudflare/wrangler-action@v3\n    with:\n      apiToken: \${{ secrets.CF_API_TOKEN }}`,
        translation: `【大白话翻译】\nYAML 配置：\n  - 动作：把代码拿过来\n  - 任务名：部署到 Cloudflare Workers\n    使用工具：Cloudflare 的 Wrangler 快递员\n    携带物品：VIP卡号（从保险箱拿的 API Token）`
      },
      {
        code: `from js import Response\n\nasync def on_fetch(request, env):\n    return Response.new("Hello from Python on Cloudflare Workers!")`,
        translation: `【大白话翻译】\nPython Worker 代码：\n从 JavaScript 环境借用 Response 对象\n当有人访问时 (on_fetch)：\n    返回一段文字："Hello from Python on Cloudflare Workers!"`
      }
    ],
    quiz: {
      question: '情景应用：你的 Python Worker 部署成功了，但访问时报错。你发现是因为代码里使用了 `open("local_file.txt")`。为什么在 Workers 里不能这么做？',
      options: [
        '因为 GitHub Actions 忘记把 txt 文件打包进去了。',
        '因为 Workers 运行在云端的 V8 引擎沙箱中，没有传统的本地硬盘，所以不能直接操作本地文件。',
        '因为 Python 版本太低，不支持 open 函数。'
      ],
      correctAnswer: 1,
      explanation: '完全正确！Cloudflare Workers 运行在安全的沙箱环境中，它不是传统的服务器，没有本地硬盘。所以你的 Python 代码要避免使用传统的文件系统操作，而是应该使用 Cloudflare 提供的 KV、D1 或 R2 等云端存储服务。'
    }
  },
  {
    id: 'ch6',
    title: '第六章：配置与管理 GitHub Secrets',
    metaphor: {
      title: '教务处的隐形墨水与多层保险箱',
      description: '配置 Secrets 就像把密码用隐形墨水写在纸上，锁进教务处的保险箱。你可以设置“全校通用保险箱”（Repository Secrets），也可以设置“高三专属保险箱”（Environment Secrets）只给特定环境使用。一旦锁进去，连你自己都看不见原文，系统在公开展示（日志）时也会自动打上马赛克（***）。'
    },
    trace: {
      startAction: '开发者在 GitHub 网页端添加 Secret',
      steps: [
        '进入仓库 Settings -> Secrets and variables -> Actions（找到教务处保险箱）',
        '点击 New repository secret，输入名称和值并保存（放入密码并上锁，原文永久隐藏）',
        'Workflow 运行时，Runner 向 GitHub 请求该 Secret（代课老师申请使用密码）',
        'GitHub 验证权限后，解密并注入到运行环境中（解密并悄悄递给老师，日志里打印也会被自动屏蔽）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，我到底要在 GitHub 的哪里填这些密码？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '在你的代码仓库页面，点击顶部的 Settings，然后在左侧找到 Secrets and variables -> Actions，点击 New repository secret 就可以添加了。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '如果我有测试环境和正式环境，两边的密码不一样怎么办？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '好问题！你可以使用 Environment Secrets。在 Settings -> Environments 里创建 "production" 和 "development" 环境，分别存入不同的密码。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那如果我不小心在代码里 `print(api_key)`，密码会泄露在运行日志里吗？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '不会！GitHub Actions 非常聪明，它会在日志输出前扫描所有已知的 Secrets，并把它们替换成 `***`。', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `jobs:\n  deploy:\n    environment: production\n    runs-on: ubuntu-latest\n    steps:\n      - run: python deploy.py\n        env:\n          API_KEY: \${{ secrets.PROD_API_KEY }}`,
        translation: `【大白话翻译】\n工作内容：\n  部署任务：\n    指定环境：生产环境 (production) -> 这会去拿生产环境专属的保险箱\n    工作环境：Ubuntu 电脑\n    具体步骤：\n      - 动作：运行部署脚本\n        环境变量：从生产保险箱拿 PROD_API_KEY`
      }
    ],
    quiz: {
      question: '情景应用：你在 GitHub Actions 的日志里看到报错信息：`Error: Invalid token ***`。这说明了什么？',
      options: [
        '你的代码里写了三个星号。',
        'GitHub Actions 成功读取了 Secret，但在打印日志时为了安全自动将其打码了，说明密码本身可能填错了或已过期。',
        'Secrets 系统崩溃了，没有读取到密码。'
      ],
      correctAnswer: 1,
      explanation: '正确！GitHub 会自动把日志中的 Secrets 替换为 `***` 以防泄露。看到 `***` 说明 Secret 已经成功注入到了运行环境中，但因为业务报错（比如密码过期或填错），你需要去 Settings 里更新这个 Secret。'
    }
  },
  {
    id: 'ch7',
    title: '第七章：为 Cloudflare Workers 配置密钥 (Secrets)',
    metaphor: {
      title: '跨国快递与收件人专属密码箱',
      description: '之前我们把密码存在 GitHub（教务处保险箱）给 Actions（代课老师）用。但如果你的 Python 代码运行在 Cloudflare Workers（全球分身客服）上，它也需要密码怎么办？你不能让客服每次都跑回学校拿密码。你需要用 Wrangler（快递员）把密码装进“专属密码箱”，直接寄给 Cloudflare，让客服在当地随时取用。'
    },
    trace: {
      startAction: '开发者需要给部署在 Cloudflare 的 Worker 传递数据库密码',
      steps: [
        '在 GitHub Secrets 中保存 `DB_PASSWORD`（把密码存入学校保险箱）',
        'GitHub Actions 运行 `wrangler secret put` 命令（快递员从保险箱取出密码，准备寄出）',
        'Wrangler 将密码安全传输并加密保存在 Cloudflare（密码被锁入 Cloudflare 的专属密码箱）',
        'Worker 运行时，通过 `env.DB_PASSWORD` 读取（全球客服从当地密码箱拿钥匙开门）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，我的 Python Worker 需要连数据库，密码写在哪？还是用 `os.getenv` 吗？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '不行哦！Workers 运行在沙箱里，没有传统的系统环境变量。你需要把密码存到 Cloudflare 的 Secrets 里。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那我怎么把 GitHub 里的密码同步给 Cloudflare 呢？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '在 GitHub Actions 里，你可以用 `wrangler secret put` 命令。它会读取 GitHub Secrets，然后安全地发送给 Cloudflare。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那在 Python 代码里怎么读出来？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: 'Worker 每次处理请求时，都会收到一个 `env` 对象，里面就装着你的密码，直接用 `env.DB_PASSWORD` 就能拿到啦！', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `steps:\n  - name: Put Secret\n    run: echo \${{ secrets.DB_PASSWORD }} | npx wrangler secret put DB_PASSWORD --name my-worker\n    env:\n      CLOUDFLARE_API_TOKEN: \${{ secrets.CF_API_TOKEN }}`,
        translation: `【大白话翻译】\nYAML 配置：\n  - 动作：上传密码到 Cloudflare\n    具体指令：把学校保险箱里的 DB_PASSWORD 拿出来，交给 Wrangler 快递员，存到叫 my-worker 的项目里。\n    通行证：快递员带上了 CF_API_TOKEN 证明身份。`
      },
      {
        code: `from js import Response\n\nasync def on_fetch(request, env):\n    db_pass = env.DB_PASSWORD\n    return Response.new(f"成功获取数据库密码，长度为 {len(db_pass)}")`,
        translation: `【大白话翻译】\nPython Worker 代码：\n当有人访问时 (on_fetch)，系统会递给你一个 env（当地密码箱）：\n    从密码箱里拿出 DB_PASSWORD\n    返回文字："成功获取数据库密码..."`
      }
    ],
    quiz: {
      question: '情景应用：你的 Worker 报错说找不到 `env.API_KEY`，但你明明在 GitHub 仓库的 Secrets 里配置了 `API_KEY`。最可能漏掉了哪一步？',
      options: [
        '没有在 Python 代码里 `import os`。',
        '忘记在 GitHub Actions 中使用 `wrangler secret put` 将密码同步到 Cloudflare。',
        'Cloudflare 不支持大写的环境变量名。'
      ],
      correctAnswer: 1,
      explanation: '完全正确！GitHub 的 Secrets 和 Cloudflare 的 Secrets 是两个独立的保险箱。你必须在 CI/CD 流程中用 Wrangler 把密码从 GitHub 搬运到 Cloudflare，Worker 才能通过 `env` 对象读取到它。'
    }
  },
  {
    id: 'ch8',
    title: '第八章：使用 Cloudflare KV 存储数据',
    metaphor: {
      title: '全球分布的超级备忘录',
      description: 'Cloudflare KV 就像一本全球同步的超级备忘录。由于 Worker（客服分身）没有本地硬盘，它们不能把数据写在自己的小本子上。KV 就是一个云端的大本子，无论哪个城市的客服写下了一笔记录，全球其他城市的客服都能立刻看到。它非常适合存储那些读得多、写得少的数据，比如网站配置或用户状态。'
    },
    trace: {
      startAction: 'Python Worker 需要记录网站的访问次数',
      steps: [
        '在 Cloudflare 后台或通过 Wrangler 创建一个 KV 命名空间（买一本新的备忘录）',
        '在 wrangler.toml 中将 KV 绑定到 Worker（把备忘录发给所有客服分身）',
        '掌握 KV 读写最佳实践（存取 JSON 复杂数据、设置 TTL 缓存失效）',
        'Worker 运行时，通过 `env.MY_KV.get("visits")` 读取数据（客服翻看备忘录）',
        'Worker 处理完后，通过 `env.MY_KV.put("visits", count)` 更新数据（客服在备忘录上写下新数字）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，之前说 Worker 没有本地硬盘不能用 `open()`，那我想存点数据怎么办？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '你可以使用 Cloudflare 提供的云端存储服务，最简单的一种就是 KV（键值对存储）。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '键值对？听起来像 Python 里的字典（Dictionary）？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '没错！你可以把它当成一个全球同步的超级大字典。你可以用 `put(key, value)` 存数据，用 `get(key)` 读数据。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那在 Python 代码里怎么调用它呢？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '只要你在配置里绑定了 KV，它就会出现在 `env` 对象里。比如你绑定了叫 `MY_KV` 的空间，就可以用 `await env.MY_KV.get("my_key")` 来读取啦！', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '老师，能专门讲讲“KV 读写最佳实践”吗？比如怎么存复杂的对象，怎么做缓存失效？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '这是个非常好的问题！**KV 读写最佳实践**主要包括两点：\n1. **JSON 数据存取**：这是最重要的一点！**KV 数据库在底层只能存储字符串 (Strings)**。如果你想把 Python 的字典 (Dictionary) 或列表存进去，直接存是会报错的。你必须在存入前用 `json.dumps()` 将其序列化为 JSON 字符串，在读取后用 `json.loads()` 将其反序列化回 Python 对象。\n2. **设置 TTL 实现缓存失效**：用作缓存时，务必在 `put()` 时传入 `expirationTtl` 参数，让数据到期自动销毁，保持高效！', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '如果两个用户同时访问，同时读取并更新 `visits`，会不会导致计数不准？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '非常敏锐！KV 是“最终一致性”的，高并发下确实会发生竞态条件（Race Condition），导致计数丢失。KV 其实不适合做高频精准计数器，更适合读多写少的场景（如配置、缓存）。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '那如果我想实现“只有当这个键不存在时才写入”的条件写入（Conditional Writes），该怎么做呢？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '在 Cloudflare KV 中，这是做不到绝对安全的！因为你先 get() 检查不存在，再 put()，这两个动作之间如果有其他请求介入，就会发生覆盖。如果你需要强一致性的事务或条件写入，应该换用 Cloudflare D1（SQL 数据库）或 Durable Objects。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '老师，那我到底该怎么选？能给我总结一下 KV、D1 和 Durable Objects 的使用场景吗？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '没问题！记住这个口诀：\n1. **KV** 适合“读多写少、不怕慢半拍”的简单数据（如用户配置、页面缓存）。\n2. **D1 (SQL)** 适合“需要绝对准确、有关系结构”的数据（如库存扣减、条件写入、用户表）。\n3. **Durable Objects** 适合“实时互动、需要排队处理”的场景（如多人游戏、聊天室、严格的限流器）。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '除了 JSON 和 TTL，使用 KV 还有其他需要注意的最佳实践吗？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '当然有！还有三个非常重要的实战技巧：\n1. **错误处理**：网络请求总有失败的可能，读写 KV 时一定要用 `try...except` 捕获异常。\n2. **键名设计 (Key Design)**：建议使用冒号分隔的层级结构，比如 `user:1001:profile`，这样不仅清晰，以后还能按前缀批量列出 (List) 数据。\n3. **数据大小限制**：KV 的 Key 最大 512 字节，Value 最大 25MB。不要把超大文件（比如高清视频）塞进 KV，那种场景应该用 R2 对象存储！', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `# 💡 选型指南：KV vs D1 vs Durable Objects

# 1. Cloudflare KV (键值对)
# 特点：全球分布，读取极快，但写入同步慢（最终一致性）。
# 适用：用户偏好设置、静态页面缓存、全局配置。
# 禁忌：高频计数器、秒杀扣库存、分布式锁。

# 2. Cloudflare D1 (SQL 数据库)
# 特点：强一致性，支持事务和复杂查询。
# 适用：电商订单、用户资产、需要条件写入（如 UNIQUE 约束）的场景。

# 3. Durable Objects (持久化对象)
# 特点：单点强一致性，内存状态保持，支持 WebSocket。
# 适用：在线文档协同编辑、多人游戏房间、实时聊天室。`,
        translation: `【大白话翻译】\n🎯 选型总结：\n- 如果你的数据像“公告板”（大家都在看，偶尔改一次），用 KV。\n- 如果你的数据像“银行账本”（一分钱都不能错，需要严谨的规则），用 D1。\n- 如果你的场景像“会议室”（大家实时在一个房间里互动，按顺序发言），用 Durable Objects！`
      },
      {
        code: `kv_namespaces = [\n  { binding = "MY_KV", id = "xxxxxx" }\n]`,
        translation: `【大白话翻译】\nwrangler.toml 配置：\n  给 Worker 发一本备忘录：\n    在代码里叫它 "MY_KV"\n    它的真实编号是 "xxxxxx"`
      },
      {
        code: `# 📖 基础读写：使用 get() 和 put()\nfrom js import Response\n\nasync def on_fetch(request, env):\n    # 读取 KV 数据\n    count = await env.MY_KV.get("visits")\n    \n    # 更新数据\n    new_count = int(count or 0) + 1\n    \n    # 写入 KV 数据\n    await env.MY_KV.put("visits", str(new_count))\n    \n    return Response.new(f"你是第 {new_count} 位访客！")`,
        translation: `【大白话翻译】\n✅ 基础读写：\n当有人访问时：\n    去 MY_KV 备忘录里查 "visits"（访问量）\n    把数字加 1\n    把新数字写回 MY_KV 备忘录\n    返回文字："你是第 X 位访客！"\n    （注意：高并发下此代码会发生竞态条件，导致计数丢失）`
      },
      {
        code: `# 🏆 KV 读写最佳实践 1：存取 JSON 格式的复杂数据\nfrom js import Response\nimport json\n\nasync def on_fetch(request, env):\n    # 1. 准备要存入的字典（对象）\n    user_prefs = {"theme": "dark", "notifications": True}\n    \n    # 2. 写入 KV：必须先将字典转换为 JSON 字符串\n    await env.MY_KV.put("user_1001", json.dumps(user_prefs))\n    \n    # 3. 读取 KV：获取到的是字符串\n    data_str = await env.MY_KV.get("user_1001")\n    \n    # 4. 将字符串解析回 Python 字典\n    if data_str:\n        parsed_data = json.loads(data_str)\n        return Response.new(f"用户主题是: {parsed_data['theme']}")\n    \n    return Response.new("未找到数据")`,
        translation: `【大白话翻译】\n✅ 最佳实践 1：如何在 KV 里存复杂的字典/对象？\nKV 只能存“字符串”。所以存入前，我们要用 json.dumps() 把字典打包成字符串。\n读取时，拿到的也是字符串，我们要用 json.loads() 把它拆包还原成字典。\n这就像寄快递：存入前打包装箱，收到后拆箱使用！`
      },
      {
        code: `# 🏆 KV 读写最佳实践 2：设置 TTL 实现缓存失效\nfrom js import Response\n\nasync def on_fetch(request, env):\n    # 写入 KV 时设置过期时间 (TTL)\n    # expirationTtl 最小值为 60 秒\n    await env.MY_KV.put(\n        "session_123", \n        "user_data", \n        expirationTtl=3600\n    )\n    return Response.new("缓存已写入，1小时后自动失效！")`,
        translation: `【大白话翻译】\n✅ 最佳实践 2：用作缓存时如何自动清理？\n在 MY_KV 备忘录里写下 "session_123" 的数据时，附加指令：这条记录 3600 秒（1小时）后自动销毁！\n这能有效防止缓存无限膨胀，实现自动的缓存失效。`
      },
      {
        code: `# 🏆 KV 读写最佳实践 3：错误处理与键名设计\nfrom js import Response\nimport json\n\nasync def on_fetch(request, env):\n    user_id = "1001"\n    # 1. 优秀的键名设计：使用冒号分隔业务线、ID和数据类型\n    kv_key = f"user:{user_id}:profile"\n    \n    try:\n        # 2. 错误处理：网络调用必须捕获异常\n        data_str = await env.MY_KV.get(kv_key)\n        if not data_str:\n            return Response.new("用户不存在", status=404)\n            \n        return Response.new(f"获取成功: {data_str}")\n        \n    except Exception as e:\n        # 3. 降级处理或报错\n        print(f"KV 读取失败: {e}")\n        return Response.new("数据库开小差了，请稍后再试", status=500)`,
        translation: `【大白话翻译】\n✅ 最佳实践 3：防患于未然\n- 名字要起好：用 "user:1001:profile" 这种带冒号的格式，就像文件夹分类一样整齐。\n- 做好最坏打算：去备忘录查资料时，可能会遇到网络波动查不到。用 try...except 保护起来，如果出错了，给用户一个友好的提示，而不是直接崩溃。`
      },
      {
        code: `# ❌ 危险的条件写入（会产生竞态条件）\nfrom js import Response\n\nasync def on_fetch(request, env):\n    existing = await env.MY_KV.get("lock_key")\n    if not existing:\n        # 此时如果有并发请求，可能两个请求都发现没有 lock_key，然后同时写入！\n        await env.MY_KV.put("lock_key", "locked")\n        return Response.new("获取锁成功！")\n    return Response.new("锁已被占用！")`,
        translation: `【大白话翻译】\n❌ 危险做法：先看备忘录上有没有写“已锁”，没有的话就写上“已锁”。\n⚠️ 为什么危险：因为备忘录同步需要时间，两个城市的客服可能同时看到“没锁”，然后同时写上“已锁”，导致条件写入失败！需要强一致性时，请换用 D1 数据库。`
      },
      {
        code: `# ✅ 安全的条件写入（使用 Cloudflare D1 替代 KV）\nfrom js import Response\n\nasync def on_fetch(request, env):\n    try:\n        # D1 提供强一致性。假设表 locks 的 key 列有 UNIQUE 约束\n        await env.MY_DB.prepare(\n            "INSERT INTO locks (key, status) VALUES (?1, ?2)"\n        ).bind("lock_key", "locked").run()\n        return Response.new("获取锁成功！")\n    except Exception as e:\n        # 如果 key 已存在，插入会抛出异常\n        return Response.new("锁已被占用！")`,
        translation: `【大白话翻译】\n✅ 安全做法：放弃 KV，改用 D1 数据库（强一致性）。\n利用数据库的“唯一性约束”（UNIQUE），如果别人抢先写了 "lock_key"，你的写入就会直接报错被拒绝。\n这就像是给备忘录加上了“排队叫号”系统，绝对不会发生冲突！`
      }
    ],
    quiz: {
      question: '情景应用：你的 Python Worker 尝试执行 `await env.MY_KV.get("user_id")`，但报错说 `env` 对象没有 `MY_KV` 属性。最可能的原因是什么？',
      options: [
        'Python 不支持 `await` 关键字。',
        '你没有在 `wrangler.toml` 中配置 `kv_namespaces` 来绑定这个 KV。',
        'KV 只能存数字，不能存字符串。'
      ],
      correctAnswer: 1,
      explanation: '正确！在代码中使用 KV 之前，必须先在 `wrangler.toml` 中进行绑定（Binding）。绑定后，Cloudflare 才会把这个 KV 实例挂载到 `env` 对象上供你调用。'
    }
  },
  {
    id: 'ch9',
    title: '第九章：Python Workers 最佳实践与避坑指南',
    metaphor: {
      title: '快餐店的超级收银员',
      description: 'Cloudflare Worker 就像快餐店里极其高效的收银员（异步操作）。他可以同时招呼好几个客人，但前提是：当厨房在做汉堡时（网络请求/数据库查询），他不能傻站着等（阻塞调用），而是要立刻转头去给下一个客人点单。如果遇到胡闹的客人（代码报错），他需要礼貌地呼叫保安（错误处理），而不是直接掀桌子让整个餐厅停摆。'
    },
    trace: {
      startAction: '编写高效且健壮的 Python Worker 代码',
      steps: [
        '使用 `async/await` 处理所有 I/O 操作（收银员点单后立刻接待下一位）',
        '避免使用 `time.sleep()` 或死循环（严禁收银员在柜台前发呆）',
        '使用 `try...except` 包裹核心逻辑（遇到突发状况要有应急预案）',
        '返回友好的 HTTP 错误状态码（给客人一个体面的答复）',
        '使用 `ctx.waitUntil()` 处理日志等后台任务（让会计在后台记账，不耽误收银员）'
      ]
    },
    chat: [
      { role: 'student', name: '前端 (Student)', text: '老师，我在 Worker 里用 `requests.get()` 抓取网页，为什么感觉特别卡，甚至经常超时？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '因为 `requests` 是同步库！它会“阻塞”整个 Worker。在 Workers 环境里，你必须使用异步（Async）的方式，比如用 `pyodide.http.pyfetch`。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '原来如此！那如果代码报错了，用户会看到什么？', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '如果没有处理，用户会看到一个冷冰冰的 "Internal Server Error" (500)。所以一定要用 `try...except` 捕获异常，并返回带有明确错误信息的 Response。', avatar: '🤖' },
      { role: 'student', name: '前端 (Student)', text: '我还想把每次访问的日志发给第三方统计平台，但每次发完再返回给用户，感觉特别慢！', avatar: '👨‍💻' },
      { role: 'teacher', name: 'GitHub Actions (Teacher)', text: '传统的同步日志会成为性能瓶颈（客人干等会计记账）。在 Worker 中，你可以使用 `ctx.waitUntil()`。它能让日志在后台异步发送，用户能立刻收到响应，完全不被阻塞！', avatar: '🤖' }
    ],
    codeTranslations: [
      {
        code: `# ❌ 错误示范：阻塞调用 (会卡死)\n# import requests\n# res = requests.get("https://api.example.com")\n\n# ✅ 正确示范：异步调用\nfrom pyodide.http import pyfetch\nfrom js import Response\n\nasync def on_fetch(request, env):\n    res = await pyfetch("https://api.example.com")\n    data = await res.json()\n    return Response.new(f"获取成功: {data}")`,
        translation: `【大白话翻译】\n❌ 错误做法：收银员死等厨房做饭，后面排起长队。\n✅ 正确做法：收银员把订单发给厨房（await pyfetch），立刻转头接待下一位，饭做好了再端给客人。`
      },
      {
        code: `from js import Response\n\nasync def on_fetch(request, env):\n    try:\n        # 模拟可能出错的代码\n        result = 10 / 0\n        return Response.new("计算成功！")\n    except Exception as e:\n        # 优雅地处理错误\n        return Response.new(f"抱歉，服务器开小差了: {str(e)}", status=500)`,
        translation: `【大白话翻译】\n尝试 (try)：\n    做一些危险动作（比如除以零）\n如果搞砸了 (except)：\n    不要崩溃！给用户鞠个躬，说声抱歉，并记录下错误原因（status=500）。`
      },
      {
        code: `# 🏆 最佳实践 1：异步日志记录 (使用 ctx.waitUntil)\nfrom js import Response\nfrom pyodide.http import pyfetch\nimport asyncio\n\nasync def send_log(url):\n    await pyfetch(url, method="POST")\n\n# 注意：这里需要接收 ctx 参数\nasync def fetch(request, env, ctx):\n    # 1. 准备日志任务\n    log_task = send_log("https://log.example.com")\n    \n    # 2. 告诉 Worker：在后台执行这个任务，不要等它完成！\n    ctx.waitUntil(asyncio.create_task(log_task))\n    \n    # 3. 立刻返回给用户，不被日志阻塞\n    return Response.new("请求已处理！")`,
        translation: `【大白话翻译】\n✅ 正确做法：收银员把点单结果立刻给客人（返回 Response），然后转身把账单扔给后台会计（ctx.waitUntil）。\n⚠️ 为什么重要：传统的同步日志会让客人站在柜台前干等会计记完账。使用 waitUntil 可以实现“非阻塞日志”，极大提升响应速度！`
      },
      {
        code: `# 🏆 最佳实践 2：批量日志记录 (Batched Logging)\nfrom js import Response\nfrom pyodide.http import pyfetch\nimport asyncio\nimport json\n\n# 全局变量，在 Worker 实例存活期间保留\nlog_buffer = []\n\nasync def flush_logs(logs):\n    # 批量发送日志到第三方平台\n    await pyfetch("https://log.example.com/batch", method="POST", body=json.dumps(logs))\n\nasync def fetch(request, env, ctx):\n    global log_buffer\n    log_buffer.append({"url": request.url, "time": "2026-04-02"})\n    \n    # 当积攒了 10 条日志时，一次性发送\n    if len(log_buffer) >= 10:\n        logs_to_send = log_buffer[:]\n        log_buffer.clear()\n        # 使用 waitUntil 在后台批量发送\n        ctx.waitUntil(asyncio.create_task(flush_logs(logs_to_send)))\n        \n    return Response.new("请求已处理！")`,
        translation: `【大白话翻译】\n✅ 进阶做法：会计不每一笔账都跑去银行存，而是先记在小本子（全局数组 log_buffer）上。\n等攒够了 10 笔账，再让跑腿小哥（waitUntil）一次性送去银行（批量发送）。\n⚠️ 优势：大幅减少了网络请求次数，进一步降低了性能开销和第三方 API 的调用成本！`
      }
    ],
    quiz: {
      question: '在编写 Python Worker 时，以下哪种做法是**强烈不建议**的？',
      options: [
        '使用 `try...except` 捕获可能的异常。',
        '使用 `time.sleep(5)` 来等待某个任务完成。',
        '使用 `await pyfetch()` 发起网络请求。'
      ],
      correctAnswer: 1,
      explanation: '正确！`time.sleep()` 是同步阻塞调用，它会让整个 Worker 停下来“发呆”，导致其他用户的请求也被卡住。在异步环境中，应该使用 `asyncio.sleep()`，或者尽量避免人为的等待。'
    }
  }
];
