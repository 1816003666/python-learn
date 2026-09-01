import { MILESTONES, getMilestones } from '../../lib/progress';

export default function MilestoneWall() {
  const unlockedMilestones = getMilestones();

  return (
    <div className="milestone-wall">
      <h3 className="milestone-wall__title">里程碑墙</h3>
      <div className="milestone-wall__grid">
        {MILESTONES.map((milestone) => {
          const isUnlocked = unlockedMilestones.includes(milestone.id);
          return (
            <div
              key={milestone.id}
              className={`milestone-card ${isUnlocked ? 'milestone-card--unlocked' : ''}`}
            >
              <div className="milestone-card__icon">{milestone.icon}</div>
              <div className="milestone-card__name">{milestone.name}</div>
              <div className="milestone-card__description">{milestone.description}</div>
              {isUnlocked && <div className="milestone-card__badge">已达成</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}