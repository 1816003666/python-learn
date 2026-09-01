import { getLevel, getXP, getXPProgress } from '../../lib/progress';

export default function LevelPanel() {
  const level = getLevel();
  const xp = getXP();
  const { current, required, percentage } = getXPProgress();

  const getLevelTitle = (level: number): string => {
    if (level >= 20) return '💎 Python 专家';
    if (level >= 15) return '🏅 Python 大师';
    if (level >= 10) return '🎓 Python 熟练者';
    if (level >= 5) return '📚 Python 学徒';
    return '🌱 Python 新手';
  };

  return (
    <div className="level-panel">
      <div className="level-panel__header">
        <div className="level-panel__title">
          <span className="level-panel__level">Lv.{level}</span>
          <span className="level-panel__name">{getLevelTitle(level)}</span>
        </div>
        <div className="level-panel__xp">{xp} XP</div>
      </div>
      <div className="level-panel__progress">
        <div className="level-panel__progress-bar">
          <div
            className="level-panel__progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="level-panel__progress-text">
          {current} / {required} XP
        </div>
      </div>
    </div>
  );
}