import { Link } from 'react-router-dom';
import { useContent } from '../content';
import levels from '../data/levels';
import useLocalePath from '../hooks/useLocalePath';
import './LevelPath.css';

// The levels A1–C1 as a staircase: each step a little higher, with what you
// can do once you are standing on it.
const LevelPath = () => {
  const texts = useContent('levels');
  const to = useLocalePath();

  return (
    <ol className="LevelPath">
      {levels.map((key, index) => (
        <li key={key} className={`level-${key}`} style={{ '--step': index + 1 }}>
          <Link className="LevelPath-step" to={to(`/courses?level=${key}`)}>
            <span className="LevelPath-key">{key}</span>
          </Link>
          <span className="LevelPath-name">{texts[key].name}</span>
          <p>{texts[key].canDo}</p>
        </li>
      ))}
    </ol>
  );
};

export default LevelPath;
