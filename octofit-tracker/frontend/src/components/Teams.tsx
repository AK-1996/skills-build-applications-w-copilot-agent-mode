import { useApiResource } from '../api/useApiResource.js';

type Team = { name: string; mascot: string; members: string[] };

export default function Teams() {
  const { data, error, loading } = useApiResource<{ teams: Team[] }>('/api/teams');

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        {error ? (
          <p role="alert">Unable to load teams: {error}</p>
        ) : loading ? (
          <p role="status">Loading teams...</p>
        ) : !data || data.teams.length === 0 ? (
          <p>No teams yet.</p>
        ) : (
          <ul>
            {data.teams.map((team, index) => (
              <li key={`${team.name}-${index}`}>
                <strong>{team.name}</strong> ({team.mascot}) - {team.members.length} members
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
