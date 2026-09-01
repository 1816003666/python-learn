import { useState, useEffect } from 'react';
import { getProgress } from '../../lib/progress';

interface ReviewReminder {
  lessonId: string;
  lessonTitle: string;
  daysAgo: number;
  priority: 'high' | 'medium' | 'low';
}

export function ReviewReminderPanel() {
  const [reminders, setReminders] = useState<ReviewReminder[]>([]);

  useEffect(() => {
    // 基于遗忘曲线的复习提醒
    // 1天后、3天后、7天后、14天后、30天后
    const progress = getProgress();
    const today = new Date();

    const reviewSchedule = [
      { days: 1, priority: 'high' as const },
      { days: 3, priority: 'high' as const },
      { days: 7, priority: 'medium' as const },
      { days: 14, priority: 'medium' as const },
      { days: 30, priority: 'low' as const },
    ];

    const newReminders: ReviewReminder[] = [];

    progress.forEach((lessonId) => {
      // 从 localStorage 获取课程完成时间
      const completionTime = localStorage.getItem(`lesson_${lessonId}_completed_at`);
      if (completionTime) {
        const completedDate = new Date(parseInt(completionTime));
        const daysAgo = Math.floor((today.getTime() - completedDate.getTime()) / (1000 * 60 * 60 * 24));

        reviewSchedule.forEach(({ days, priority }) => {
          if (daysAgo === days) {
            newReminders.push({
              lessonId,
              lessonTitle: `第 ${lessonId.split('-')[1]} 课`,
              daysAgo,
              priority,
            });
          }
        });
      }
    });

    setReminders(newReminders);
  }, []);

  if (reminders.length === 0) {
    return null;
  }

  return (
    <div className="review-reminder-panel">
      <div className="review-reminder-panel__header">
        <h3 className="review-reminder-panel__title">⏰ 复习提醒</h3>
        <span className="review-reminder-panel__subtitle">根据遗忘曲线，是时候复习这些课程了</span>
      </div>
      <div className="review-reminder-panel__list">
        {reminders.map((reminder) => (
          <div
            key={reminder.lessonId}
            className={`review-reminder-panel__item review-reminder-panel__item--${reminder.priority}`}
          >
            <div className="review-reminder-panel__item-icon">
              {reminder.priority === 'high' ? '🔥' : reminder.priority === 'medium' ? '⭐' : '💡'}
            </div>
            <div className="review-reminder-panel__item-content">
              <div className="review-reminder-panel__item-title">{reminder.lessonTitle}</div>
              <div className="review-reminder-panel__item-meta">
                完成于 {reminder.daysAgo} 天前
              </div>
            </div>
            <a href={`#/lesson/${reminder.lessonId}`} className="review-reminder-panel__item-link">
              复习
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
