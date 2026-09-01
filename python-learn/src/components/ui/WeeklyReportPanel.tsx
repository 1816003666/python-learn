import { useState, useEffect } from 'react';
import { getProgress, getStreakDays, getXP, getPoints } from '../../lib/progress';

interface WeeklyStats {
  lessonsCompleted: number;
  totalRuns: number;
  xpEarned: number;
  pointsEarned: number;
  streakDays: number;
  mostActiveDay: string;
}

export function WeeklyReportPanel() {
  const [stats, setStats] = useState<WeeklyStats | null>(null);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable');

  useEffect(() => {
    // 获取本周的统计数据
    const progress = getProgress();
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay()); // 本周第一天（周日）

    // 统计本周完成的课程
    let lessonsThisWeek = 0;
    const dayCounts: { [key: string]: number } = {};

    progress.forEach((lessonId) => {
      const completionTime = localStorage.getItem(`lesson_${lessonId}_completed_at`);
      if (completionTime) {
        const completedDate = new Date(parseInt(completionTime));
        if (completedDate >= weekStart) {
          lessonsThisWeek++;
          const dayKey = completedDate.toISOString().split('T')[0];
          dayCounts[dayKey] = (dayCounts[dayKey] || 0) + 1;
        }
      }
    });

    // 找出最活跃的一天
    let mostActiveDay = '无';
    let maxCount = 0;
    Object.entries(dayCounts).forEach(([day, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostActiveDay = new Date(day).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
      }
    });

    // 计算趋势（与上周对比）
    const lastWeekStart = new Date(weekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);
    let lessonsLastWeek = 0;

    progress.forEach((lessonId) => {
      const completionTime = localStorage.getItem(`lesson_${lessonId}_completed_at`);
      if (completionTime) {
        const completedDate = new Date(parseInt(completionTime));
        if (completedDate >= lastWeekStart && completedDate < weekStart) {
          lessonsLastWeek++;
        }
      }
    });

    let trendValue: 'up' | 'down' | 'stable' = 'stable';
    if (lessonsThisWeek > lessonsLastWeek) {
      trendValue = 'up';
    } else if (lessonsThisWeek < lessonsLastWeek) {
      trendValue = 'down';
    }

    setTrend(trendValue);

    setStats({
      lessonsCompleted: lessonsThisWeek,
      totalRuns: 0, // TODO: 需要添加运行次数统计
      xpEarned: getXP(),
      pointsEarned: getPoints(),
      streakDays: getStreakDays(),
      mostActiveDay,
    });
  }, []);

  if (!stats) {
    return null;
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return '📈';
      case 'down':
        return '📉';
      default:
        return '➡️';
    }
  };

  const getTrendText = () => {
    switch (trend) {
      case 'up':
        return '比上周进步';
      case 'down':
        return '比上周减少';
      default:
        return '与上周持平';
    }
  };

  return (
    <div className="weekly-report-panel">
      <div className="weekly-report-panel__header">
        <h3 className="weekly-report-panel__title">📊 本周学习报告</h3>
        <span className={`weekly-report-panel__trend weekly-report-panel__trend--${trend}`}>
          {getTrendIcon()} {getTrendText()}
        </span>
      </div>
      <div className="weekly-report-panel__stats">
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">📚</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.lessonsCompleted}</div>
            <div className="weekly-report-panel__stat-label">完成课程</div>
          </div>
        </div>
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">▶️</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.totalRuns}</div>
            <div className="weekly-report-panel__stat-label">运行代码</div>
          </div>
        </div>
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">⭐</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.xpEarned}</div>
            <div className="weekly-report-panel__stat-label">获得经验值</div>
          </div>
        </div>
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">💎</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.pointsEarned}</div>
            <div className="weekly-report-panel__stat-label">获得积分</div>
          </div>
        </div>
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">🔥</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.streakDays}</div>
            <div className="weekly-report-panel__stat-label">连续学习天数</div>
          </div>
        </div>
        <div className="weekly-report-panel__stat">
          <div className="weekly-report-panel__stat-icon">📅</div>
          <div className="weekly-report-panel__stat-content">
            <div className="weekly-report-panel__stat-value">{stats.mostActiveDay}</div>
            <div className="weekly-report-panel__stat-label">最活跃的一天</div>
          </div>
        </div>
      </div>
    </div>
  );
}
