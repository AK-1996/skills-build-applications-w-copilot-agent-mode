import { useApiResource } from '../api/useApiResource.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const { data, error, loading } = useApiResource<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard');

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <p>Compare team point totals.</p>
        {error ? (
          <p role="alert">Unable to load leaderboard: {error}</p>
        ) : loading ? (
          <p role="status">Loading leaderboard...</p>
        ) : !data || data.leaderboard.length === 0 ? (
          <p>No leaderboard rankings yet.</p>
        ) : (
          <ol>
            {data.leaderboard.map((entry) => (
              <li key={entry.rank}>
                {entry.teamName}: {entry.totalPoints} points
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
