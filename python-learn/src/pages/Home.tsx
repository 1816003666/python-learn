import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { metas } from "../lessons";
import { getProgress, getStreakDays, getLevel, getPoints } from "../lib/progress";
import { useEffect, useState } from "react";

export function Home() {
  const first = metas[0];
  const [stats, setStats] = useState({
    completedCount: 0,
    totalCount: metas.length,
    streak: 0,
    level: 1,
    points: 0,
  });

  useEffect(() => {
    const done = getProgress();
    setStats({
      completedCount: Array.isArray(done) ? done.length : 0,
      totalCount: metas.length,
      streak: getStreakDays(),
      level: getLevel(),
      points: getPoints(),
    });
  }, []);

  const features = [
    {
      icon: "🚀",
      title: "零基础友好",
      description: "从打印一句话开始，一步步认识变量、循环和函数",
    },
    {
      icon: "💻",
      title: "浏览器内运行",
      description: "不用安装任何软件，打开网页就能写、能运行、能看到结果",
    },
    {
      icon: "🎮",
      title: "游戏化学习",
      description: "等级系统、成就徽章、连续学习统计，让学习更有趣",
    },
    {
      icon: "📚",
      title: "完整课程体系",
      description: "25 节课，三个阶段，从入门到实战项目",
    },
    {
      icon: "⚡",
      title: "即时反馈",
      description: "代码运行成功显示庆祝动画，错误提示友好易懂",
    },
    {
      icon: "📝",
      title: "学习笔记",
      description: "每节课都可以记录学习笔记，巩固学习成果",
    },
  ];

  const stages = [
    {
      name: "第一阶段：基础入门",
      description: "学习 Python 的基础语法",
      lessons: metas.filter((m) => m.stage === 1),
      color: "var(--green)",
    },
    {
      name: "第二阶段：进阶提升",
      description: "掌握更复杂的概念和技巧",
      lessons: metas.filter((m) => m.stage === 2),
      color: "var(--amber)",
    },
    {
      name: "第三阶段：实用技能",
      description: "完成实战项目，综合运用所学知识",
      lessons: metas.filter((m) => m.stage === 3),
      color: "var(--accent)",
    },
  ];

  return (
    <div className="home">
      {/* 主视觉 */}
      <section className="hero container">
        <div className="hero__copy">
          <h1 className="hero__title">
            零基础，也能写出
            <br />
            第一行 <span className="hero__accent">Python</span>
          </h1>
          <p className="hero__sub">
            不用安装任何软件，打开网页就能写、能运行、能看到结果。
            从打印一句话开始，一步步认识变量、循环和函数。
          </p>
          <div className="hero__cta">
            <Link to={`/learn/${first.id}`}>
              <Button size="lg">开始第一节课 →</Button>
            </Link>
            <Link to="/sandbox">
              <Button variant="ghost" size="lg">
                自由练习
              </Button>
            </Link>
          </div>

          {/* 学习统计 */}
          {stats.completedCount > 0 && (
            <div className="hero__stats">
              <div className="hero__stat">
                <div className="hero__stat-value">{stats.completedCount}/{stats.totalCount}</div>
                <div className="hero__stat-label">已完成课程</div>
              </div>
              <div className="hero__stat">
                <div className="hero__stat-value">🔥 {stats.streak}</div>
                <div className="hero__stat-label">连续学习天数</div>
              </div>
              <div className="hero__stat">
                <div className="hero__stat-value">⭐ {stats.level}</div>
                <div className="hero__stat-label">当前等级</div>
              </div>
              <div className="hero__stat">
                <div className="hero__stat-value">💎 {stats.points}</div>
                <div className="hero__stat-label">积分</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 特色介绍 */}
      <section className="container features">
        <h2 className="section__title">为什么选择我们</h2>
        <div className="features__grid">
          {features.map((f) => (
            <div className="feature" key={f.title}>
              <div className="feature__icon">{f.icon}</div>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__description">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 学习路径 */}
      <section className="container path">
        <div className="path__head">
          <h2 className="section__title">学习路径</h2>
          <Link to="/learn" className="path__all">
            查看全部 →
          </Link>
        </div>
        <div className="path__stages">
          {stages.map((stage) => (
            <div className="path-stage" key={stage.name}>
              <div className="path-stage__header">
                <div className="path-stage__icon" style={{ background: stage.color }}>
                  {stage.name.includes("基础") && "🌱"}
                  {stage.name.includes("进阶") && "🚀"}
                  {stage.name.includes("实用") && "💎"}
                </div>
                <div>
                  <h3 className="path-stage__name">{stage.name}</h3>
                  <p className="path-stage__description">{stage.description}</p>
                </div>
              </div>
              <div className="path-stage__lessons">
                {stage.lessons.map((lesson, i) => (
                  <Link to={`/learn/${lesson.id}`} className="path-chip" key={lesson.id}>
                    <span className="path-chip__no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="path-chip__t">{lesson.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 数据统计 */}
      <section className="container stats">
        <h2 className="section__title">学习数据</h2>
        <div className="stats__grid">
          <div className="stat">
            <div className="stat__value">25</div>
            <div className="stat__label">完整课程</div>
          </div>
          <div className="stat">
            <div className="stat__value">3</div>
            <div className="stat__label">学习阶段</div>
          </div>
          <div className="stat">
            <div className="stat__value">7</div>
            <div className="stat__label">实战项目</div>
          </div>
          <div className="stat">
            <div className="stat__value">14</div>
            <div className="stat__label">里程碑</div>
          </div>
        </div>
      </section>

      {/* 最后 CTA */}
      <section className="container cta">
        <div className="cta__content">
          <h2 className="cta__title">准备好开始学习了吗？</h2>
          <p className="cta__description">
            从零基础到 Python 入门，只需要 25 节课。现在就开始你的编程之旅吧！
          </p>
          <Link to={`/learn/${first.id}`}>
            <Button size="lg">立即开始学习 →</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
