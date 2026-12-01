window.PLAN_DATA = {
  meta: {
    title: 'Java 全栈求职半年计划',
    start: '2026-11-30',
    end: '2027-05-30',
    weeks: 26,
    goal: '2027 年 5 月底前拿到 offer'
  },

  howto: [
    '每天照着“学什么 / 做什么”两列执行，做完打勾',
    '每周日花 30 分钟复盘：完成率高不高、哪个知识点没懂、下周怎么调整',
    '日期是参考，考试周 / 寒假按学校的实际日历前后平移即可',
    '如果你是大四（2027 届春招），把 W14 之后的投递节点整体提前 3 周'
  ],

  rhythm: {
    semester: {
      name: '学期周（W1–W6、W14–W26）',
      rows: [
        { when: '周一–周五 晚', what: '1.5h 新知识 + 0.5h 算法 2 题' },
        { when: '周六', what: '上午项目 · 下午练习' },
        { when: '周日', what: '上午算法错题 + 总结 · 下午投递 / 复盘' }
      ]
    },
    winter: {
      name: '寒假周（W7–W13）',
      rows: [
        { when: '周一–周五', what: '上午 9:00–12:00 后端 / 下午 14:00–17:00 前端·项目 / 晚 19:00–21:00 算法' },
        { when: '周六', what: '全天项目' },
        { when: '周日', what: '上午算法 · 下午复盘' }
      ]
    }
  },

  stages: [
    { id: 1, name: 'Java 核心 + 前端基础', short: 'Java 核心', period: '12 月', weeks: ['W1', 'W2', 'W3', 'W4', 'W5'] },
    { id: 2, name: '数据库 + Spring 全家桶 + Vue', short: '数据库 · Spring', period: '1–2 月', weeks: ['W6', 'W7', 'W8', 'W9', 'W10'] },
    { id: 3, name: '全栈项目 + 部署', short: '全栈项目', period: '2–3 月', weeks: ['W11', 'W12', 'W13', 'W14'] },
    { id: 4, name: '八股 + 投递 + 面试', short: '八股 · 面试', period: '3–4 月', weeks: ['W15', 'W16', 'W17', 'W18', 'W19', 'W20', 'W21', 'W22', 'W23'], note: '面试期作息改为：工作日晚上 1h 八股 + 1h 算法；周六面试 / 笔试；周日复盘投递。' },
    { id: 5, name: '收尾', short: '收尾', period: '5 月', weeks: ['W24', 'W25', 'W26'] }
  ],

  milestones: [
    { date: '2026-12-31', text: 'Java 集合 / 并发 / JVM 入门，HTML / CSS / JS 能写页面' },
    { date: '2027-01-31', text: 'MySQL + JDBC + MyBatis + Spring 核心，Vue3 能写组件' },
    { date: '2027-02-28', text: 'Spring Boot 能写 REST API，全栈项目主流程完成' },
    { date: '2027-03-07', text: '项目上线 + 简历 v2 + 首批投递' },
    { date: '2027-03-31', text: '八股一轮完成，面试 4+' },
    { date: '2027-04-30', text: '投递 60+，面试 10+，至少 1 个 offer 或终面' },
    { date: '2027-05-31', text: '拿到 offer 并完成决策' }
  ],

  resources: [
    { cat: 'Java 后端', items: 'JavaGuide、小林 coding（MySQL / Redis / 计网 / OS）' },
    { cat: '前端', items: 'MDN、Vue3 官方文档、Element Plus 文档' },
    { cat: '算法', items: 'LeetCode Hot 100、代码随想录' },
    { cat: '项目教程', items: '尚硅谷 / 黑马 Spring Boot + Vue 全栈实战' },
    { cat: '面经', items: '牛客网面经板块' },
    { cat: '部署', items: 'Docker 官方文档、Nginx 快速入门' }
  ],

  quote: '每天只问自己一句：今天这两个小时，是让我离 offer 更近了一点，还是只是在“看起来在学习”？',

  weeks: [
    {
      id: 'W1', stage: 1, start: '2026-11-30', end: '2026-12-06',
      title: '环境 · Git · 面向对象 · HTML',
      algo: ['LC 1', 'LC 26', 'LC 27', 'LC 283', 'LC 167', 'LC 125', 'LC 344', 'LC 541', 'LC 58', 'LC 14'],
      days: [
        { label: '周一 11/30', d: '2026-11-30', span: 1, learn: 'JDK17、IDEA、Maven 配置；Git 安装', out: '环境跑通 HelloWorld' },
        { label: '周二 12/01', d: '2026-12-01', span: 1, learn: 'Git：add / commit / branch / merge / remote / push', out: '已有代码推送到 GitHub' },
        { label: '周三 12/02', d: '2026-12-02', span: 1, learn: '接口 vs 抽象类、多态、重载重写', out: '3 个接口 + 实现类示例' },
        { label: '周四 12/03', d: '2026-12-03', span: 1, learn: '泛型、枚举、注解', out: '泛型工具类 + 自定义注解' },
        { label: '周五 12/04', d: '2026-12-04', span: 1, learn: '异常体系、String / StringBuilder、包装类', out: 'Java 基础笔记 v1' },
        { label: '周六 12/05', d: '2026-12-05', span: 1, learn: '上午：5 道面向对象练习（银行账户 / 图书 / 学生）；下午：HTML 标签、表单、表格', out: '5 个练习 + 简历页骨架' },
        { label: '周日 12/06', d: '2026-12-06', span: 1, learn: '算法 LC 1 / 26 / 27 / 283；补完简历页；周复盘', out: '可访问的简历页' }
      ]
    },
    {
      id: 'W2', stage: 1, start: '2026-12-07', end: '2026-12-13',
      title: '集合源码 · IO · CSS',
      algo: ['LC 11', 'LC 15', 'LC 88', 'LC 283', 'LC 209', 'LC 76（了解）', 'LC 242', 'LC 349', 'LC 1', 'LC 454'],
      days: [
        { label: '周一 12/07', d: '2026-12-07', span: 1, learn: 'ArrayList / LinkedList 源码、扩容机制', out: '手写动态数组' },
        { label: '周二 12/08', d: '2026-12-08', span: 1, learn: 'HashMap：hash 扰动、数组 + 链表 + 红黑树、扩容、树化阈值', out: '画出 put 完整流程图' },
        { label: '周三 12/09', d: '2026-12-09', span: 1, learn: 'TreeMap / HashSet / ConcurrentHashMap 概览；Comparator / Comparable', out: '集合对比表' },
        { label: '周四 12/10', d: '2026-12-10', span: 1, learn: 'IO：字节流 / 字符流 / 缓冲流 / 对象序列化', out: '文件拷贝 + 序列化 demo' },
        { label: '周五 12/11', d: '2026-12-11', span: 1, learn: 'NIO 基础（Buffer / Channel）；本周复习', out: '笔记 v2' },
        { label: '周六 12/12', d: '2026-12-12', span: 1, learn: '上午：手写简化版 HashMap；下午：CSS 盒模型、选择器优先级、Flex', out: '简化 HashMap + Flex 布局页' },
        { label: '周日 12/13', d: '2026-12-13', span: 1, learn: '算法错题重做；Grid 复刻网站卡片区；复盘', out: '复刻页（手机宽度也不错乱）' }
      ]
    },
    {
      id: 'W3', stage: 1, start: '2026-12-14', end: '2026-12-20',
      title: '并发编程 · JavaScript',
      algo: ['LC 206', 'LC 21', 'LC 141', 'LC 2', 'LC 19', 'LC 24', 'LC 146（LRU 先看懂）', 'LC 20', 'LC 150', 'LC 155'],
      days: [
        { label: '周一 12/14', d: '2026-12-14', span: 1, learn: '线程创建、生命周期、synchronized 原理（对象头 / Monitor）', out: '3 种创建线程 demo' },
        { label: '周二 12/15', d: '2026-12-15', span: 1, learn: 'volatile、CAS、AQS 概览；线程池 7 参数 + 拒绝策略', out: '自定义线程池 demo' },
        { label: '周三 12/16', d: '2026-12-16', span: 1, learn: 'JUC：ReentrantLock、CountDownLatch、Semaphore、ThreadLocal、CompletableFuture', out: '并发工具练习' },
        { label: '周四 12/17', d: '2026-12-17', span: 1, learn: 'JS：语法、函数、作用域、闭包、数组方法', out: 'JS 练习 10 题' },
        { label: '周五 12/18', d: '2026-12-18', span: 1, learn: 'JS：DOM、事件冒泡与委托、ES6 新特性', out: 'DOM 操作练习' },
        { label: '周六 12/19', d: '2026-12-19', span: 1, learn: '上午：多线程批量处理 demo；下午：原生 JS 待办清单', out: 'demo + 待办清单' },
        { label: '周日 12/20', d: '2026-12-20', span: 1, learn: '待办清单加 localStorage；并发笔记；复盘', out: '完整可用的待办清单' }
      ]
    },
    {
      id: 'W4', stage: 1, start: '2026-12-21', end: '2026-12-27',
      title: 'JVM · 工程化 · JS 进阶',
      algo: ['LC 102', 'LC 94', 'LC 144', 'LC 145', 'LC 104', 'LC 226', 'LC 101', 'LC 110', 'LC 543', 'LC 617'],
      days: [
        { label: '周一 12/21', d: '2026-12-21', span: 1, learn: 'JVM 内存区域（堆 / 栈 / 方法区 / PC）、对象创建过程', out: 'JVM 内存结构图' },
        { label: '周二 12/22', d: '2026-12-22', span: 1, learn: 'GC 算法与 G1、类加载与双亲委派、OOM 排查思路', out: 'JVM 笔记' },
        { label: '周三 12/23', d: '2026-12-23', span: 1, learn: 'JUnit5、Logback、Lombok、Maven 多模块与依赖管理', out: '给旧项目加单测 + 日志' },
        { label: '周四 12/24', d: '2026-12-24', span: 1, learn: 'Promise、async-await、事件循环', out: '异步练习 5 个' },
        { label: '周五 12/25', d: '2026-12-25', span: 1, learn: 'fetch / Axios 请求、ES Module、Vite 概念', out: '请求封装工具' },
        { label: '周六 12/26', d: '2026-12-26', span: 1, learn: '上午：项目补测；下午：Axios 调公开 API 渲染列表', out: '数据列表页' },
        { label: '周日 12/27', d: '2026-12-27', span: 1, learn: '算法错题；JVM 复习；页面完善；复盘', out: '复盘记录' }
      ]
    },
    {
      id: 'W5', stage: 1, start: '2026-12-28', end: '2027-01-03',
      title: '期末复习 + 阶段小项目',
      days: [
        { label: '周一 12/28', d: '2026-12-28', span: 1, learn: '期末复习（60%）；算法 2 题', out: '复习笔记' },
        { label: '周二 12/29', d: '2026-12-29', span: 1, learn: '期末复习；算法 2 题', out: '复习笔记' },
        { label: '周三 12/30', d: '2026-12-30', span: 1, learn: '期末复习；算法 1 题', out: '—' },
        { label: '周四 12/31', d: '2026-12-31', span: 1, learn: '期末复习；12 月总结', out: '12 月复盘' },
        { label: '周五 01/01', d: '2027-01-01', span: 1, learn: '元旦，休息', out: '—' },
        { label: '周六 01/02', d: '2027-01-02', span: 1, learn: '上午：记账项目分层设计（dao / service / controller）；下午：期末复习', out: '项目骨架' },
        { label: '周日 01/03', d: '2027-01-03', span: 1, learn: '上午：文件持久化 + 异常处理；下午：期末复习 + 复盘', out: '可运行的小项目' }
      ]
    },
    {
      id: 'W6', stage: 2, start: '2027-01-04', end: '2027-01-10',
      title: '考试周（低强度）',
      days: [
        { label: '周一 01/04', d: '2027-01-04', span: 1, learn: '考试；每天 1 题算法', out: '保持手感' },
        { label: '周二 01/05', d: '2027-01-05', span: 1, learn: '考试；每天 1 题算法', out: '—' },
        { label: '周三 01/06', d: '2027-01-06', span: 1, learn: '考试；每天 1 题算法', out: '—' },
        { label: '周四 01/07', d: '2027-01-07', span: 1, learn: '考试；每天 1 题算法', out: '—' },
        { label: '周五 01/08', d: '2027-01-08', span: 1, learn: '考试；每天 1 题算法', out: '—' },
        { label: '周六 01/09', d: '2027-01-09', span: 1, learn: 'MySQL 安装；DDL / DML（建表、增删改）', out: '建 3 张表并插入数据' },
        { label: '周日 01/10', d: '2027-01-10', span: 1, learn: '查询：where / order / group / limit、join、子查询', out: '3 表关联查询练习 + 复盘' }
      ]
    },
    {
      id: 'W7', stage: 2, start: '2027-01-11', end: '2027-01-17',
      title: '寒假①：MySQL 进阶 · JDBC · Vue3 入门',
      algo: ['LC 121', 'LC 53', 'LC 70', 'LC 198', 'LC 46', 'LC 322', 'LC 200', 'LC 300', 'LC 1143', 'LC 416'],
      days: [
        { label: '周一 01/11', d: '2027-01-11', span: 1, learn: '索引原理（B+ 树）、聚簇索引 vs 二级索引、回表', out: '索引实验（explain 对比）' },
        { label: '周二 01/12', d: '2027-01-12', span: 1, learn: 'explain 执行计划、事务 ACID / 隔离级别 / MVCC', out: '事务并发实验' },
        { label: '周三 01/13', d: '2027-01-13', span: 1, learn: '锁（行锁 / 表锁 / 间隙锁）、慢查询优化、范式', out: '慢 SQL 优化练习' },
        { label: '周四 01/14', d: '2027-01-14', span: 1, learn: 'JDBC：连接、PreparedStatement、事务控制、连接池', out: 'JDBC 转账 demo（含事务）' },
        { label: '周五 01/15', d: '2027-01-15', span: 1, learn: 'Vue3：组合式 API、模板语法、v-model、条件 / 列表渲染、生命周期', out: 'Vue 计数器 + 待办' },
        { label: '周六 01/16', d: '2027-01-16', span: 1, learn: '上午：JDBC demo 完善（异常 / 回滚）；下午：Vue 待办清单', out: '2 个 demo 完成' },
        { label: '周日 01/17', d: '2027-01-17', span: 1, learn: '算法；MySQL + Vue 笔记；复盘', out: '第二周笔记' }
      ]
    },
    {
      id: 'W8', stage: 2, start: '2027-01-18', end: '2027-01-24',
      title: '寒假②：MyBatis · Spring 核心 · Vue 组件',
      days: [
        { label: '周一 01/18', d: '2027-01-18', span: 1, learn: 'MyBatis：Mapper、动态 SQL、resultMap', out: '单表 CRUD' },
        { label: '周二 01/19', d: '2027-01-19', span: 1, learn: 'MyBatis 一级 / 二级缓存；MyBatis-Plus 常用 API', out: '多表查询' },
        { label: '周三 01/20', d: '2027-01-20', span: 1, learn: 'Spring IOC / DI、Bean 生命周期与作用域', out: '纯注解配置 demo' },
        { label: '周四 01/21', d: '2027-01-21', span: 1, learn: 'Spring AOP 原理与使用、事务传播行为', out: 'AOP 日志切面' },
        { label: '周五 01/22', d: '2027-01-22', span: 1, learn: 'Vue 组件化、props / emit、Vue Router、Pinia', out: '组件拆分练习' },
        { label: '周六 01/23', d: '2027-01-23', span: 1, learn: '记账项目改造成 Spring + MyBatis（只做后端 API）', out: '可用 Postman 调通' },
        { label: '周日 01/24', d: '2027-01-24', span: 1, learn: '接口测试；Vue 组件练习；复盘', out: '本周验收' }
      ]
    },
    {
      id: 'W9', stage: 2, start: '2027-01-25', end: '2027-01-31',
      title: '寒假③：Spring Boot 实战',
      days: [
        { label: '周一 01/25', d: '2027-01-25', span: 1, learn: 'Spring Boot 自动配置原理、配置文件、多环境', out: '建 Boot 工程' },
        { label: '周二 01/26', d: '2027-01-26', span: 1, learn: 'RESTful 设计、参数校验、全局异常处理、统一响应体', out: '统一返回结构' },
        { label: '周三 01/27', d: '2027-01-27', span: 1, learn: '拦截器 / 过滤器、跨域配置、Swagger / Knife4j', out: '接口文档' },
        { label: '周四 01/28', d: '2027-01-28', span: 1, learn: 'Element Plus、Axios 封装、路由守卫、登录态', out: '前端请求层' },
        { label: '周五 01/29', d: '2027-01-29', span: 1, learn: '前后端联调准备：接口对齐、CORS、代理', out: '联调清单' },
        { label: '周六 01/30', d: '2027-01-30', span: 1, learn: '图书管理：登录 + 图书 CRUD 前后端打通', out: '可演示系统' },
        { label: '周日 01/31', d: '2027-01-31', span: 1, learn: '联调补 bug；笔记；复盘', out: '阶段验收' }
      ]
    },
    {
      id: 'W10', stage: 2, start: '2027-02-01', end: '2027-02-07',
      title: '春节周（轻量）',
      days: [
        { label: '周一 02/01', d: '2027-02-01', span: 1, learn: '复习集合 + 算法 2 题', out: '笔记' },
        { label: '周二 02/02', d: '2027-02-02', span: 1, learn: '复习并发 + 算法 2 题', out: '笔记' },
        { label: '周三 02/03', d: '2027-02-03', span: 1, learn: '复习 MySQL + 算法 2 题', out: '笔记' },
        { label: '周四 02/04', d: '2027-02-04', span: 1, learn: '复习 Spring + 算法 2 题', out: '笔记' },
        { label: '周五 02/05', d: '2027-02-05', span: 1, learn: '除夕，休息', out: '—' },
        { label: '周六 02/06', d: '2027-02-06', span: 1, learn: '春节，休息', out: '—' },
        { label: '周日 02/07', d: '2027-02-07', span: 1, learn: '轻量：整理笔记目录', out: '八股笔记框架' }
      ]
    },
    {
      id: 'W11', stage: 3, start: '2027-02-08', end: '2027-02-14',
      title: '项目立项 + 骨架',
      days: [
        { label: '周一 02/08', d: '2027-02-08', span: 1, learn: '需求分析、技术选型、ER 图设计', out: '需求文档 + ER 图' },
        { label: '周二 02/09', d: '2027-02-09', span: 1, learn: '接口设计（RESTful）、Swagger 配置', out: '接口文档 v1' },
        { label: '周三 02/10', d: '2027-02-10', span: 1, learn: '后端骨架：Spring Boot 3 + MyBatis-Plus + Redis', out: '后端工程跑通' },
        { label: '周四 02/11', d: '2027-02-11', span: 1, learn: '前端骨架：Vue3 + Vite + Element Plus', out: '前端工程跑通' },
        { label: '周五 02/12', d: '2027-02-12', span: 1, learn: 'JWT 登录：登录接口 + token 校验', out: '登录可用' },
        { label: '周六 02/13', d: '2027-02-13', span: 1, learn: 'RBAC 权限（角色 / 菜单 / 接口鉴权）+ 联调', out: '权限可用' },
        { label: '周日 02/14', d: '2027-02-14', span: 1, learn: '补文档；复盘', out: '骨架验收' }
      ]
    },
    {
      id: 'W12', stage: 3, start: '2027-02-15', end: '2027-02-21',
      title: '核心业务开发',
      days: [
        { label: '周一 02/15', d: '2027-02-15', span: 1, learn: '商品 / 文章模块后端 CRUD', out: '接口完成' },
        { label: '周二 02/16', d: '2027-02-16', span: 1, learn: '分页、条件查询、排序', out: '列表接口' },
        { label: '周三 02/17', d: '2027-02-17', span: 1, learn: '文件上传、参数校验、业务异常', out: '上传接口' },
        { label: '周四 02/18', d: '2027-02-18', span: 1, learn: '前端列表页（表格 / 分页 / 搜索）', out: '列表页' },
        { label: '周五 02/19', d: '2027-02-19', span: 1, learn: '前端详情页 + 新增 / 编辑表单', out: '表单页' },
        { label: '周六 02/20', d: '2027-02-20', span: 1, learn: '菜单路由、权限按钮、前后端联调', out: '主流程打通' },
        { label: '周日 02/21', d: '2027-02-21', span: 1, learn: '主流程验收；复盘', out: '演示视频 v1' }
      ]
    },
    {
      id: 'W13', stage: 3, start: '2027-02-22', end: '2027-02-28',
      title: '亮点功能 + 算法冲刺（开学）',
      days: [
        { label: '周一 02/22', d: '2027-02-22', span: 1, learn: 'Redis 缓存设计：穿透 / 击穿 / 雪崩', out: '缓存模块' },
        { label: '周二 02/23', d: '2027-02-23', span: 1, learn: '分布式锁（SETNX / Redisson）', out: '秒杀或库存场景' },
        { label: '周三 02/24', d: '2027-02-24', span: 1, learn: '接口限流、定时任务', out: '限流注解 + 定时任务' },
        { label: '周四 02/25', d: '2027-02-25', span: 1, learn: 'ECharts 数据图表', out: '统计看板' },
        { label: '周五 02/26', d: '2027-02-26', span: 1, learn: '富文本编辑、图片裁剪（可选）', out: '富文本页' },
        { label: '周六 02/27', d: '2027-02-27', span: 1, learn: '算法冲刺，累计 150 题', out: '题量达成' },
        { label: '周日 02/28', d: '2027-02-28', span: 1, learn: '把 2 个亮点整理成面试话术；复盘', out: '亮点讲稿' }
      ]
    },
    {
      id: 'W14', stage: 3, start: '2027-03-01', end: '2027-03-07',
      title: '部署上线 + 简历 v2 + 首批投递',
      days: [
        { label: '周一 03/01', d: '2027-03-01', span: 1, learn: 'Dockerfile：后端 jar 打包、前端 nginx 镜像', out: '镜像构建成功' },
        { label: '周二 03/02', d: '2027-03-02', span: 1, learn: 'Nginx 反向代理、云服务器部署、端口 / 防火墙', out: '线上可访问' },
        { label: '周三 03/03', d: '2027-03-03', span: 1, learn: 'JMeter 压测：QPS、响应时间、错误率', out: '压测报告' },
        { label: '周四 03/04', d: '2027-03-04', span: 1, learn: '简历 v2：项目量化、技术栈分点、GitHub 链接', out: '简历定稿' },
        { label: '周五 03/05', d: '2027-03-05', span: 1, learn: '投递第一批 15 家（练手厂）', out: '投递记录表' },
        { label: '周六 03/06', d: '2027-03-06', span: 1, learn: '查漏：目标公司 JD 对照技能差距', out: '差距清单' },
        { label: '周日 03/07', d: '2027-03-07', span: 1, learn: '投递复盘 + 跟进；简历微调', out: '复盘' }
      ]
    },
    {
      id: 'W15', stage: 4, start: '2027-03-08', end: '2027-03-14',
      title: '八股① + 笔试',
      days: [
        { label: '周一 03/08', d: '2027-03-08', span: 1, learn: 'Java 基础 + 集合八股', out: '八股笔记' },
        { label: '周二 03/09', d: '2027-03-09', span: 1, learn: '并发八股（结合自己项目讲）', out: '话术卡' },
        { label: '周三 03/10', d: '2027-03-10', span: 1, learn: '算法 Hot 100 二刷', out: '10 题' },
        { label: '周四 03/11', d: '2027-03-11', span: 1, learn: '投递 10 家 + 参加 1 场笔试', out: '投递 25 家' },
        { label: '周五 03/12', d: '2027-03-12', span: 1, learn: '笔试复盘', out: '错题整理' },
        { label: '周六 03/13', d: '2027-03-13', span: 1, learn: '笔试 2 场 / 模拟面试 1 次', out: '—' },
        { label: '周日 03/14', d: '2027-03-14', span: 1, learn: '投递 + 复盘', out: '周总结' }
      ]
    },
    {
      id: 'W16', stage: 4, start: '2027-03-15', end: '2027-03-21',
      title: '八股② + 面试启动',
      days: [
        { label: '周一 03/15', d: '2027-03-15', span: 1, learn: 'JVM 八股（内存 / GC / 类加载 / 调优）', out: '八股笔记' },
        { label: '周二 03/16', d: '2027-03-16', span: 1, learn: 'MySQL 八股（索引 / 事务 / 锁 / 优化）', out: '八股笔记' },
        { label: '周三 03/17', d: '2027-03-17', span: 1, learn: 'Redis 八股（数据结构 / 持久化 / 缓存问题）', out: '八股笔记' },
        { label: '周四 03/18', d: '2027-03-18', span: 1, learn: '项目深挖准备：缓存一致性、幂等、压测数据', out: '项目讲稿 v2' },
        { label: '周五 03/19', d: '2027-03-19', span: 1, learn: '面试 1 场 + 24 小时内复盘', out: '复盘文档' },
        { label: '周六 03/20', d: '2027-03-20', span: 1, learn: '面试 2 场', out: '—' },
        { label: '周日 03/21', d: '2027-03-21', span: 1, learn: '复盘 + 补漏', out: '补漏清单' }
      ]
    },
    {
      id: 'W17', stage: 4, start: '2027-03-22', end: '2027-03-28',
      title: '八股③ + 手撕',
      days: [
        { label: '周一 03/22', d: '2027-03-22', span: 1, learn: '计算机网络（TCP / HTTP / HTTPS / DNS）', out: '八股笔记' },
        { label: '周二 03/23', d: '2027-03-23', span: 1, learn: '操作系统（进程线程 / 内存 / IO）', out: '八股笔记' },
        { label: '周三 03/24', d: '2027-03-24', span: 1, learn: 'Spring 全家桶（IOC / AOP / 事务 / Boot 原理）', out: '八股笔记' },
        { label: '周四 03/25', d: '2027-03-25', span: 1, learn: '手撕：LRU、单例、反转链表', out: '白板写 3 题' },
        { label: '周五 03/26', d: '2027-03-26', span: 1, learn: '手撕：生产者消费者、快排、TopK', out: '白板写 3 题' },
        { label: '周六 03/27', d: '2027-03-27', span: 1, learn: '面试 2–3 场', out: '—' },
        { label: '周日 03/28', d: '2027-03-28', span: 1, learn: '复盘 + 补漏', out: '周总结' }
      ]
    },
    {
      id: 'W18', stage: 4, start: '2027-03-29', end: '2027-04-04',
      title: '面试密集',
      days: [
        { label: '周一 03/29', d: '2027-03-29', span: 1, learn: '面试 1 场 + 当天复盘', out: '复盘' },
        { label: '周二 03/30', d: '2027-03-30', span: 1, learn: '面试 1 场 + 复盘；补当日考点', out: '复盘' },
        { label: '周三 03/31', d: '2027-03-31', span: 1, learn: '面试 1 场 + 复盘', out: '复盘' },
        { label: '周四 04/01', d: '2027-04-01', span: 1, learn: '面试 1 场 + 复盘', out: '复盘' },
        { label: '周五 04/02', d: '2027-04-02', span: 1, learn: '面试 1 场 + 复盘', out: '复盘' },
        { label: '周六 04/03', d: '2027-04-03', span: 1, learn: '补漏专项（挂两次的考点集中攻）', out: '专项笔记' },
        { label: '周日 04/04', d: '2027-04-04', span: 1, learn: '投递 20 家（中小厂 / 日常实习兜底）+ 总结', out: '投递 60+' }
      ]
    },
    {
      id: 'W19', stage: 4, start: '2027-04-05', end: '2027-04-11',
      title: '行为面 + HR 面',
      days: [
        { label: '周一 04/05', d: '2027-04-05', span: 1, learn: '自我介绍 1 分钟版 / 3 分钟版', out: '逐字稿 + 背熟' },
        { label: '周二 04/06', d: '2027-04-06', span: 1, learn: '项目难点、职业规划、为什么选这个岗位', out: '话术卡' },
        { label: '周三 04/07', d: '2027-04-07', span: 1, learn: '反问问题清单、HR 高频问题（期望薪资 / 城市 / 离职原因）', out: '反问清单' },
        { label: '周四 04/08', d: '2027-04-08', span: 1, learn: '模拟面试 1（录屏回听）', out: '改进点' },
        { label: '周五 04/09', d: '2027-04-09', span: 1, learn: '模拟面试 2（找同学 / 牛客 AI）', out: '改进点' },
        { label: '周六 04/10', d: '2027-04-10', span: 1, learn: '算法累计 200 题', out: '题量达成' },
        { label: '周日 04/11', d: '2027-04-11', span: 1, learn: '复盘', out: '周总结' }
      ]
    },
    {
      id: 'W20', stage: 4, start: '2027-04-12', end: '2027-04-18',
      title: '中期检查（关键节点）',
      note: '判断标准：无笔试 → 简历问题；有笔试无面试 → 笔试 / 算法问题；一面挂 → 八股 / 项目深度问题；终面挂 → 表达 / 匹配度问题。',
      days: [
        { label: '周一 04/12', d: '2027-04-12', span: 1, learn: '面试', out: '—' },
        { label: '周二 04/13', d: '2027-04-13', span: 1, learn: '面试', out: '—' },
        { label: '周三 04/14', d: '2027-04-14', span: 1, learn: '面试', out: '—' },
        { label: '周四 04/15', d: '2027-04-15', span: 1, learn: '数据盘点：投递数 / 笔试数 / 面试数 / offer 数', out: '漏斗图' },
        { label: '周五 04/16', d: '2027-04-16', span: 1, learn: '判断卡在哪一环，定调整策略', out: '策略文档' },
        { label: '周六 04/17', d: '2027-04-17', span: 1, learn: '执行新策略（改简历 / 换方向 / 补短板）', out: '—' },
        { label: '周日 04/18', d: '2027-04-18', span: 1, learn: '总结', out: '周总结' }
      ]
    },
    {
      id: 'W21', stage: 4, start: '2027-04-19', end: '2027-04-25',
      title: '扩大投递面',
      days: [
        { label: '周一–周五 04/19–23', d: '2027-04-19', lend: '2027-04-23', span: 5, learn: '每天投 10 家 + 面试 1 场', out: '投递 90+' },
        { label: '周六 04/24', d: '2027-04-24', span: 1, learn: '拓展：中小厂、测试开发、Python 后端、外包过渡', out: '新投递渠道' },
        { label: '周日 04/25', d: '2027-04-25', span: 1, learn: '复盘', out: '周总结' }
      ]
    },
    {
      id: 'W22', stage: 4, start: '2027-04-26', end: '2027-05-02',
      title: '面试冲刺',
      days: [
        { label: '周一–周五 04/26–30', d: '2027-04-26', lend: '2027-04-30', span: 5, learn: '每天 1–2 场面试 + 当天复盘', out: '面试 15+' },
        { label: '周六 05/01', d: '2027-05-01', span: 1, learn: '劳动节：补漏 + 放松', out: '—' },
        { label: '周日 05/02', d: '2027-05-02', span: 1, learn: '复盘', out: '周总结' }
      ]
    },
    {
      id: 'W23', stage: 4, start: '2027-05-03', end: '2027-05-09',
      title: 'offer 决策准备',
      days: [
        { label: '周一 05/03', d: '2027-05-03', span: 1, learn: '决策维度：城市 / 方向 / 成长 / 薪资 / 转正率', out: '维度清单' },
        { label: '周二 05/04', d: '2027-05-04', span: 1, learn: '给手上 offer 打分，做决策矩阵', out: '决策矩阵表' },
        { label: '周三–周五 05/05–07', d: '2027-05-05', lend: '2027-05-07', span: 3, learn: '继续面试 / 谈薪；未拿 offer 则补投', out: '—' },
        { label: '周六 05/08', d: '2027-05-08', span: 1, learn: '与学长 / 老师 / 同行聊，交叉验证', out: '信息汇总' },
        { label: '周日 05/09', d: '2027-05-09', span: 1, learn: '总结', out: '周总结' }
      ]
    },
    {
      id: 'W24', stage: 5, start: '2027-05-10', end: '2027-05-16',
      title: '确定去向',
      days: [
        { label: '周一–周三 05/10–12', d: '2027-05-10', lend: '2027-05-12', span: 3, learn: '', out: '确定 offer / 继续投递' },
        { label: '周四–周五 05/13–14', d: '2027-05-13', lend: '2027-05-14', span: 2, learn: '', out: '签约或口头确认，确认实习 / 入职时间' },
        { label: '周六 05/15', d: '2027-05-15', span: 1, learn: '', out: '列出入职前需要补的技能清单' },
        { label: '周日 05/16', d: '2027-05-16', span: 1, learn: '', out: '复盘' }
      ]
    },
    {
      id: 'W25', stage: 5, start: '2027-05-17', end: '2027-05-23',
      title: '入职前提升',
      days: [
        { label: '周一–周五 05/17–21', d: '2027-05-17', lend: '2027-05-21', span: 5, learn: '', out: '按目标公司的技术栈补短板（如 Kafka、K8s、云服务）' },
        { label: '周六 05/22', d: '2027-05-22', span: 1, learn: '', out: '算法 10 题保持手感' },
        { label: '周日 05/23', d: '2027-05-23', span: 1, learn: '', out: '复盘' }
      ]
    },
    {
      id: 'W26', stage: 5, start: '2027-05-24', end: '2027-05-30',
      title: '半年复盘',
      days: [
        { label: '周一–周五 05/24–28', d: '2027-05-24', lend: '2027-05-28', span: 5, learn: '', out: '写半年复盘：完成率、最大卡点、有效方法' },
        { label: '周六 05/29', d: '2027-05-29', span: 1, learn: '', out: '若为大三：制定 2027 秋招（8–10 月）计划' },
        { label: '周日 05/30', d: '2027-05-30', span: 1, learn: '', out: '总结，结束本阶段' }
      ]
    }
  ]
};
