import { useTranslation } from 'react-i18next';

// "Lektion 2 — Starting soon": each section is a lesson in the textbook.
// The word stays German on the English pages too.
function Lesson({ n, children }) {
  const { t } = useTranslation();
  return (
    <p className="lesson">
      <span lang="de">{t('lesson', { n })}</span>
      <span>{children}</span>
    </p>
  );
}

export default Lesson;
