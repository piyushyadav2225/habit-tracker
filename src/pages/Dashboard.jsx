import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabit } from '../context/HabitContext';
import { TREE_COMPONENTS, STAGE_LABELS, getTreeStage } from '../components/Trees';

export default function Dashboard() {
  const { user, logout, habits, habitsData, checkInHabit, isCheckedToday, totalStreak } = useHabit();
  const navigate = useNavigate();

  const topHabit = useMemo(() => {
    return habits.reduce((best, h) => {
      return (habitsData[h.id]?.streak || 0) > (habitsData[best.id]?.streak || 0) ? h : best;
    }, habits[0]);
  }, [habits, habitsData]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-brand">🌳 GroveTracker</div>
        <div className="dash-user-block">
          <span className="dash-welcome">Hey, <strong>{user?.username}</strong> 👋</span>
          <button id="logout-btn" className="btn-ghost" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dash-content">
        <div className="stats-bar">
          <div className="stat-chip">
            <span className="stat-icon">🔥</span>
            <span className="stat-val">{totalStreak}</span>
            <span className="stat-label">Total Streak</span>
          </div>
          <div className="stat-chip">
            <span className="stat-icon">🏆</span>
            <span className="stat-val">{habits.filter(h => isCheckedToday(h.id)).length}/{habits.length}</span>
            <span className="stat-label">Done Today</span>
          </div>
          <div className="stat-chip">
            <span className="stat-icon">⭐</span>
            <span className="stat-val">{topHabit.icon} {habitsData[topHabit.id]?.streak || 0}d</span>
            <span className="stat-label">Best Streak</span>
          </div>
        </div>

        <h2 className="section-title">Your Grove</h2>
        <div className="habits-grid">
          {habits.map(habit => {
            const data = habitsData[habit.id];
            const streak = data?.streak || 0;
            const stage = getTreeStage(streak);
            const checkedToday = isCheckedToday(habit.id);
            const TreeComponent = TREE_COMPONENTS[habit.treeType];

            return (
              <div key={habit.id} className={`habit-card ${checkedToday ? 'checked' : ''}`}
                style={{ '--card-color': habit.color }}
                onClick={() => navigate(`/habit/${habit.id}`)}>
                <div className="card-tree-area">
                  <TreeComponent stage={stage} color={habit.color} />
                </div>
                <div className="card-info">
                  <div className="card-habit-name">
                    <span>{habit.icon}</span> {habit.name}
                  </div>
                  <div className="card-streak">{streak} day streak · {STAGE_LABELS[stage]}</div>
                </div>
                <button
                  id={`checkin-${habit.id}`}
                  className={`btn-checkin ${checkedToday ? 'done' : ''}`}
                  onClick={e => { e.stopPropagation(); if (!checkedToday) checkInHabit(habit.id); }}
                  disabled={checkedToday}
                  aria-label={`Check in ${habit.name}`}
                >
                  {checkedToday ? '✅ Done!' : '+ Check In'}
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
