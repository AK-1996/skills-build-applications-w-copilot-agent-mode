import { useApiResource } from '../api/useApiResource.js';

type Workout = { title: string; focus?: string; minutes?: number; reason?: string };

export default function Workouts() {
  const userEmail = 'mona@example.com';
  const { data, error, loading } = useApiResource<{ suggestions: Workout[] }>(
    `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
  );

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Workout suggestions</h2>
        <p>Recommend workouts from activity patterns.</p>
        {error ? (
          <p role="alert">Unable to load workout suggestions: {error}</p>
        ) : loading ? (
          <p role="status">Loading workout suggestions...</p>
        ) : !data || data.suggestions.length === 0 ? (
          <p>No workout suggestions yet.</p>
        ) : (
          <ul>
            {data.suggestions.map((workout, index) => (
              <li key={`${workout.title}-${index}`}>
                <strong>{workout.title}</strong>
                {workout.focus ? ` - ${workout.focus}` : ''}
                {workout.minutes ? `, ${workout.minutes} minutes` : ''}
                {workout.reason ? `: ${workout.reason}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
