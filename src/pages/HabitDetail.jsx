import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useHabit } from '../context/HabitContext';
import { TREE_COMPONENTS, STAGE_LABELS, getTreeStage } from '../components/Trees';

export default function HabitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { habits, habitsData, checkInHabit, updateNotes, resetHabit, isCheckedToday } = useHabit();

  const habit = habits.find(h => h.id === id);
  const data = habitsData[id];
  const [notes, setNotes] = useState(data?.notes || '');
  const [showReset, setShowReset] = useState(false);
  const [pulse, setPulse] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setNotes(data?.notes || '');
  }, [id]);

  // Auto-save notes with debounce
  useEffect(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      updateNotes(id, notes);
    }, 600);
    return () => clearTimeout(timerRef.current);
  }, [notes, id, updateNotes]);

  const handleCheckin = useCallback(() => {
    if (!isCheckedToday(id)) {
      checkInHabit(id);
      setPulse(true);
      setTimeout(() => setPulse(false), 800);
    }
  }, [id, checkInHabit, isCheckedToday]);

  const handleReset = () => {
    resetHabit(id);
    setShowReset(false);
  };

  if (!habit || !data) return <div className="error-page">Habit not found. <span className="link" onClick={() => navigate('/dashboard')}>Back</span></div>;

  const streak = data.streak;
  const stage = getTreeStage(streak);
  const TreeComponent = TREE_COMPONENTS[habit.treeType];
  const checkedToday = isCheckedToday(id);
  const nextMilestone = [1, 3, 7, 14, 21, 30].find(m => m > streak) || streak + 10;

  return (
    <div className="detail-page">
      <button id="back-btn" className="back-btn" onClick={() => navigate('/dashboard')}>← Back to Grove</button>

      <div className="detail-hero" style={{ '--card-color': habit.color }}>
        <div className={`detail-tree-wrap ${pulse ? 'pulse' : ''}`}>
          <TreeComponent stage={stage} color={habit.color} />
        </div>
        <div className="detail-info">
          <h1 className="detail-habit-name">{habit.icon} {habit.name}</h1>
          <div className="detail-stage-badge">{STAGE_LABELS[stage]} Tree</div>
          <div className="detail-streak">
            <span className="big-num">{streak}</span>
            <span className="streak-label">day streak</span>
          </div>
          <div className="detail-progress-wrap">
            <div className="progress-label">Next milestone: {nextMilestone} days</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${Math.min((streak / nextMilestone) * 100, 100)}%`, background: habit.color }} />
            </div>
          </div>
          <button
            id={`detail-checkin-${id}`}
            className={`btn-primary big-checkin ${checkedToday ? 'done' : ''}`}
            onClick={handleCheckin}
            disabled={checkedToday}
          >
            {checkedToday ? '✅ Already checked in today!' : '🌱 Check In Today'}
          </button>
        </div>
      </div>

      <div className="detail-bottom">
        <div className="detail-history">
          <h3>Last 14 days</h3>
          <div className="history-grid">
            {Array.from({ length: 14 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (13 - i));
              const ds = d.toDateString();
              const done = data.history?.some(h => h.date === ds);
              return (
                <div key={i} className={`history-dot ${done ? 'filled' : ''}`}
                  style={{ '--dot-color': habit.color }}
                  title={ds} />
              );
            })}
          </div>
        </div>

        <div className="detail-notes">
          <h3>My Notes</h3>
          <textarea
            id={`notes-${id}`}
            className="notes-area"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="How's it going? Write anything here..."
            rows={4}
          />
          <span className="notes-hint">Auto-saved ✓</span>
        </div>

        <div className="milestones">
          <h3>Tree Growth Path</h3>
          <div className="milestone-list">
            {[
              { days: 0, label: 'Seed', emoji: '🌰' },
              { days: 3, label: 'Sprout', emoji: '🌱' },
              { days: 6, label: 'Sapling', emoji: '🪴' },
              { days: 11, label: 'Young Tree', emoji: '🌿' },
              { days: 21, label: 'Grown Tree', emoji: '🌳' },
              { days: 31, label: 'Ancient Tree', emoji: '🏔️' },
            ].map(m => (
              <div key={m.days} className={`milestone-item ${streak >= m.days ? 'achieved' : ''}`}
                style={{ '--card-color': habit.color }}>
                <span className="m-emoji">{m.emoji}</span>
                <span className="m-label">{m.label}</span>
                <span className="m-days">{m.days}+ days</span>
                {streak >= m.days && <span className="m-check">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <button id="reset-habit-btn" className="btn-danger-ghost" onClick={() => setShowReset(true)}>Reset Habit</button>

        {showReset && (
          <div className="modal-overlay" onClick={() => setShowReset(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <p>⚠️ Reset <strong>{habit.name}</strong>? Your tree and streak will be lost.</p>
              <div className="modal-btns">
                <button id="confirm-reset" className="btn-danger" onClick={handleReset}>Yes, Reset</button>
                <button id="cancel-reset" className="btn-ghost" onClick={() => setShowReset(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
