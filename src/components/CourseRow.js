import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import useLocalePath from '../hooks/useLocalePath';
import { euros, formatDate } from '../utils/format';
import Seats from './Seats';
import './CourseRow.css';

// One course as a line in the timetable: start date, level, title and
// times, the seats left and the price. The whole line links to the course.
function CourseRow({ course }) {
  const { t, i18n } = useTranslation();
  const to = useLocalePath();
  const lang = i18n.language;
  const full = course.places === 0;

  return (
    <li className={`CourseRow level-${course.level}`}>
      <p className="CourseRow-date">
        <span className="CourseRow-day">{formatDate(course.start, lang, { day: 'numeric' })}</span>
        <span className="CourseRow-month">{formatDate(course.start, lang, { month: 'short', year: 'numeric' })}</span>
      </p>
      <p className="CourseRow-level">
        <span className="CourseRow-key">{course.level}</span>
        <span>{t(`formats.${course.format}`)}</span>
      </p>
      <div className="CourseRow-main">
        <h3>
          <Link to={to(`/courses/${course.id}`)}>{course.title}</Link>
        </h3>
        <p>
          {course.days}, {course.time}
        </p>
      </div>
      <Seats places={course.places} label={full ? t('courseCard.full') : t('placesLeft', { count: course.places })} />
      <p className="CourseRow-price">{euros(course.price, lang)}</p>
      <span className="CourseRow-arrow" aria-hidden="true">
        →
      </span>
    </li>
  );
}

export default CourseRow;
