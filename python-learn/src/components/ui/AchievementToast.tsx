import { useEffect, useState } from "react";
import type { Achievement } from "../../lib/progress";

interface AchievementToastProps {
  achievement: Achievement;
  onClose: () => void;
}

export function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 延迟显示动画
    setTimeout(() => setIsVisible(true), 100);

    // 5秒后自动关闭
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`achievement-toast ${isVisible ? "achievement-toast--visible" : ""}`}
      onClick={() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }}
    >
      <div className="achievement-toast__icon">{achievement.icon}</div>
      <div className="achievement-toast__content">
        <div className="achievement-toast__title">🎉 解锁成就：{achievement.name}</div>
        <div className="achievement-toast__desc">{achievement.description}</div>
      </div>
    </div>
  );
}

interface AchievementManagerProps {
  achievements: Achievement[];
  onClear: () => void;
}

export function AchievementManager({ achievements, onClear }: AchievementManagerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (achievements.length === 0) return null;

  const current = achievements[currentIndex];

  const handleClose = () => {
    if (currentIndex < achievements.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClear();
    }
  };

  return <AchievementToast achievement={current} onClose={handleClose} />;
}
