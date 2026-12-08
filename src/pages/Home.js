import { Trans, useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import Photo from '../components/Photo';
import CourseRow from '../components/CourseRow';
import Lesson from '../components/Lesson';
import LevelPath from '../components/LevelPath';
import { useContent } from '../content';
import quiz from '../data/quiz';
import site from '../data/site';
import useLocalePath from '../hooks/useLocalePath';
import usePageTitle from '../hooks/usePageTitle';
import { upcomingCourses } from '../utils/courses';
import './Home.css';

// The first question of the placement quiz, answerable right here: the
// answer goes along to the quiz page, which carries on with question two.
function QuizTeaser() {
  const { t } = useTranslation();
  const to = useLocalePath();
  const navigate = useNavigate();
  const first = quiz[0];
  const [before, after] = first.question.split('___');

  return (
    <div className="Home-teaser">
      <p className="Home-teaser-step">{t('home.quizStep', { total: quiz.length })}</p>
      <p className="Home-teaser-question" lang="de">
        {before}
        <span className="Home-teaser-gap">
          <span className="visually-hidden">___</span>
        </span>
        {after}
      </p>
      <div className="Home-teaser-options">
        {first.options.map((option, index) => (
          <button
            key={option}
            type="button"
            lang="de"
            onClick={() => navigate(to('/placement'), { state: { first: index } })}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function Home() {
  usePageTitle();
  const { t, i18n } = useTranslation();
  const to = useLocalePath();
  const { reasons } = useContent('home');
  const quotes = useContent('quotes');
  const titleParts = t('home.titleParts', { returnObjects: true });
  const next = upcomingCourses(i18n.language).slice(0, 4);
  const [lead, ...more] = quotes;

  return (
    <>
      <section className="Home-hero">
        <div className="container Home-hero-grid">
          <div>
            <p className="eyebrow">{t('home.eyebrow', { city: site.address.city })}</p>
            {/* The title taken apart like a sentence in class: a bracket
                under each part and its name in the teacher's red. */}
            <h1 className="Home-parse">
              {titleParts.map((part, i) => (
                <span key={i} className="Home-parse-part">
                  <span className="Home-parse-text">
                    <Trans i18nKey={`home.titleParts.${i}.text`} components={{ mark: <span className="mark" /> }} />
                  </span>
                  <span className="Home-parse-label" lang="de" aria-hidden="true">
                    {part.label}
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className="Home-lead">{t('home.lead')}</p>
            <p className="Home-actions">
              <Link className="button" to={to('/placement')}>
                {t('home.findLevel')}
              </Link>
              <Link className="button is-light" to={to('/courses')}>
                {t('home.seeCourses')}
              </Link>
            </p>
          </div>
          <div className="Home-hero-photo">
            <Photo name="hero-classroom" eager sizes="(min-width: 60rem) 34rem, 100vw" />
            <p className="Home-sticky">
              <Trans
                i18nKey="home.nextStart"
                values={{ title: next[0] ? next[0].title : t('home.soon') }}
                components={{ strong: <strong /> }}
              />
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <Lesson n={1}>{t('home.levelsEyebrow')}</Lesson>
        <h2 className="section-title">{t('home.levelsTitle')}</h2>
        <LevelPath />
      </section>

      <section className="section Home-next">
        <div className="container">
          <Lesson n={2}>{t('home.nextEyebrow')}</Lesson>
          <div className="Home-next-head">
            <h2 className="section-title">{t('home.nextTitle')}</h2>
            <Link className="Home-more" to={to('/courses')}>
              {t('home.allCourses')}
            </Link>
          </div>
          <ul className="CourseList">
            {next.map((course) => (
              <CourseRow key={course.id} course={course} />
            ))}
          </ul>
        </div>
      </section>

      <section className="section container">
        <Lesson n={3}>{t('home.whyEyebrow')}</Lesson>
        <div className="Home-why">
          <div>
            <h2 className="section-title">{t('home.whyTitle')}</h2>
            <ol className="Home-reasons">
              {reasons.map((reason, i) => (
                <li key={reason.title}>
                  <span className="Home-reasons-n" aria-hidden="true">
                    {i + 1}.
                  </span>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <Photo name="kitchen-break" sizes="(min-width: 60rem) 32rem, 100vw" className="Home-why-photo" />
        </div>
      </section>

      <section className="section container">
        <Lesson n={4}>{t('home.quotesEyebrow')}</Lesson>
        <h2 className="visually-hidden">{t('home.quotesTitle')}</h2>
        {lead && (
          <figure className="Home-quote">
            <blockquote>{t('home.quote', { text: lead.text })}</blockquote>
            <figcaption>{lead.name}</figcaption>
          </figure>
        )}
        <div className="Home-quotes">
          {more.map((quote) => (
            <figure key={quote.name}>
              <blockquote>{t('home.quote', { text: quote.text })}</blockquote>
              <figcaption>{quote.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="Home-quiz">
        <div className="container Home-quiz-grid">
          <div>
            <h2>{t('home.quizTitle')}</h2>
            <p>{t('home.quizText')}</p>
            <p className="Home-quiz-try">{t('home.quizTry')}</p>
          </div>
          <QuizTeaser />
        </div>
      </section>
    </>
  );
}

export default Home;
