import { useState, useEffect } from 'react';
import { getLearningGoals, addLearningGoal, updateLearningGoalProgress, type LearningGoal } from '../../lib/progress';

export function GoalPanel() {
  const [goals, setGoals] = useState<LearningGoal[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState(1);

  useEffect(() => {
    setGoals(getLearningGoals());
  }, []);

  const handleAddGoal = () => {
    if (newGoalTitle.trim()) {
      addLearningGoal({
        name: newGoalTitle,
        target: newGoalTarget,
        current: 0,
        type: 'custom',
      });
      setGoals(getLearningGoals());
      setNewGoalTitle('');
      setNewGoalTarget(1);
      setShowAddForm(false);
    }
  };

  const handleUpdateProgress = (goalId: string, increment: number) => {
    const goal = goals.find((g) => g.id === goalId);
    if (goal) {
      updateLearningGoalProgress(goalId, goal.current + increment);
      setGoals(getLearningGoals());
    }
  };

  const getProgressPercentage = (goal: LearningGoal) => {
    return Math.min((goal.current / goal.target) * 100, 100);
  };

  const getGoalIcon = (type: string) => {
    switch (type) {
      case 'lessons':
        return '📚';
      case 'streak':
        return '🔥';
      case 'custom':
        return '🎯';
      default:
        return '📌';
    }
  };

  return (
    <div className="goal-panel">
      <div className="goal-panel__header">
        <h3 className="goal-panel__title">🎯 学习目标</h3>
        <button
          className="goal-panel__add-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? '取消' : '+ 添加目标'}
        </button>
      </div>

      {showAddForm && (
        <div className="goal-panel__add-form">
          <input
            type="text"
            className="goal-panel__input"
            placeholder="目标名称（如：本周完成 3 节课）"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
          />
          <input
            type="number"
            className="goal-panel__input"
            placeholder="目标数量"
            min="1"
            value={newGoalTarget}
            onChange={(e) => setNewGoalTarget(parseInt(e.target.value) || 1)}
          />
          <button className="goal-panel__submit-btn" onClick={handleAddGoal}>
            添加
          </button>
        </div>
      )}

      <div className="goal-panel__list">
        {goals.length === 0 ? (
          <div className="goal-panel__empty">
            <p>还没有设置学习目标</p>
            <p className="goal-panel__empty-hint">设置一个目标，让学习更有方向感</p>
          </div>
        ) : (
          goals.map((goal) => (
            <div key={goal.id} className="goal-panel__item">
              <div className="goal-panel__item-icon">{getGoalIcon(goal.type)}</div>
              <div className="goal-panel__item-content">
                <div className="goal-panel__item-title">{goal.name}</div>
                <div className="goal-panel__item-progress">
                  <div className="goal-panel__item-progress-bar">
                    <div
                      className="goal-panel__item-progress-fill"
                      style={{ width: `${getProgressPercentage(goal)}%` }}
                    />
                  </div>
                  <span className="goal-panel__item-progress-text">
                    {goal.current} / {goal.target}
                  </span>
                </div>
              </div>
              <div className="goal-panel__item-actions">
                <button
                  className="goal-panel__item-btn"
                  onClick={() => handleUpdateProgress(goal.id, 1)}
                >
                  +1
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
