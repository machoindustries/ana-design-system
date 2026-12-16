/**
 * ContentHubArticlePage.jsx
 * Example: Content Hub resource detail, What to Expect During Nursing
 * Clinicals. Based on dev2.nursingworld.org/content-hub/resources/
 * becoming-a-nurse/what-to-expect-during-clinicals/.
 *
 * Page Header (breadcrumb to the topic, type, H1, Length and Published) →
 * hero image → In this post → long-form body → Related resources.
 *
 * dev2's body starts at H3 under the H1; here its H3s are H2s and its H4s
 * H3s, so the outline has no skipped levels. The trail ends at the topic.
 */
import { ArticleBody, ArticleFigure, ArticleMeta, HubBar, PageHeader, ResourceGrid, TableOfContents, hubHeadingClass } from '../components/core'
import { clinicalsArticle as article, hubPaths, topics } from '../data/contentHubData'
import { formatNewsDate } from '../data/newsData'

const ids = Object.fromEntries(article.toc.map(item => [item.id, item.label]))
const H2 = ({ id }) => <h2 id={id}>{ids[id]}</h2>

export function ContentHubArticlePage() {
  return (
    <>
      <HubBar href={hubPaths.hub} searchAction={hubPaths.hub} topics={topics} />
      <PageHeader
        breadcrumbs={[
          { label: 'Content Hub', href: hubPaths.hub },
          { label: article.topic.title, href: hubPaths.topic },
        ]}
        eyebrow={<p className="text-sm leading-5 font-semibold uppercase tracking-wider">{article.type}</p>}
        narrow
        title={article.title}
      >
        <div className="mt-2 border-t border-[var(--color-border-default)] pt-4">
          <ArticleMeta items={[{ label: 'Length', value: `${article.minutes} min read` }, { label: 'Published', value: formatNewsDate(article.date) }]} />
        </div>
      </PageHeader>

      <div className="flex flex-col items-center gap-8 px-4 pb-16 pt-10 sm:px-8">
        <ArticleFigure image={article.heroImage} wide />
        <div className="w-full max-w-[45rem]"><TableOfContents items={article.toc} /></div>

        <ArticleBody>
          <p>Although nursing clinicals are essential to your nursing curriculum, you might be hesitant to provide hands-on patient care, especially if you&apos;re unsure what to expect in clinical nursing rotations. Learn what&apos;s involved in the clinical process, how to prepare, and how you&apos;re measured.</p>

          <H2 id="clinicals" />
          <p>The nursing curriculum can vary in length and presentation depending on your school and state requirements. Educational content is generally divided into three presentation methods.</p>
          <ol>
            <li><strong>Traditional didactic teaching</strong> is presented in classroom or online lectures and provides a fundamental nursing knowledge base.</li>
            <li><strong>The simulation lab</strong> provides a no-risk environment to practice skills in a safe setting before caring for a patient.</li>
            <li><strong>Nursing clinicals</strong> offer opportunities to apply the skills you learn in classroom and laboratory settings. You&apos;ll better understand complex patient needs, the disease process, and treatment plans.</li>
          </ol>
          <p>Although the time spent in a nursing clinical is unpaid, the knowledge you gain is invaluable. Besides applying your educational foundation in nursing, clinical experience allows you to discover what <a href="#types-of-nurses">type of nursing</a> you enjoy most, hone your skills with confidence, and network to build connections with potential future employers.</p>

          <H2 id="clinicals-hours" />
          <p>Clinical rotations in nursing allow students to work on practical nursing skills in various health care settings under the supervision of an RN clinical instructor. Clinical rotations can span several semesters or years, depending on the length and structure of the nursing program.</p>
          <p>Clinical hours vary from state to state, and each board of nursing determines the required hours and settings. Some states permit <a href="https://ncsbn.org/nursing-regulation/education/national-simulation-guidelines.page">simulated hours</a> online or in-person instruction in the lab to count toward the required clinical hours.</p>

          <H2 id="clinicals-rotation" />
          <p>The clinical nursing experience includes diverse clinical settings and specialties, which can help you narrow down the types of roles to pursue. You may even find you enjoy a specialty you hadn&apos;t considered before.</p>
          <p>Most clinical rotations are several days a week during the semester and can range from four to six hours to an eight-to-twelve-hour shift.</p>
          <h3>Clinical Rotations for Nursing May Include:</h3>
          <ul>
            {['Long-term care', 'Acute care', 'Medical surgical clinics', 'Pediatrics', 'Labor and delivery', 'Mental health facilities', 'Community settings'].map(item => <li key={item}>{item}</li>)}
          </ul>

          <H2 id="prepare-clinicals" />
          <p>Your school will provide instructions regarding the appropriate attire for your clinical rotation. These guidelines typically include the following:</p>
          <ul>
            {['Scrubs or school uniforms in the school color', 'Comfortable closed-toe shoes', 'Name badge from your nursing program', 'Additional identification badge specific to the health care facility'].map(item => <li key={item}>{item}</li>)}
          </ul>
          <p>Other tips on attire include:</p>
          <ul>
            {['Wearing compression socks for long shifts', 'Ensuring hair is neat and pulled back', 'Presenting an overall professional appearance'].map(item => <li key={item}>{item}</li>)}
          </ul>
          <p>Most importantly, nursing clinicals require a balance of confidence and curiosity. Don&apos;t worry about not having all the answers but be prepared to find out if you don&apos;t know.</p>

          <H2 id="clinicals-experience" />
          <ArticleFigure image={article.inlineImage} ratio="3/2" />
          <p>Your clinical instructor will be on-site to support and monitor you and answer your questions. The number of students assigned to a clinical instructor is typically six to ten. That ratio depends on the school, clinical site, and state regulations.</p>
          <h3>Your First Day of Clinicals</h3>
          <p>During your first day of clinicals, you&apos;ll receive a tour of the facility and the floor to which you&apos;re assigned. You&apos;ll be introduced to staff members and shown the location of equipment, supplies, emergency exits, and patient and procedure rooms. Other topics reviewed may include policies and procedures, parking, and directions to areas like the cafeteria or break room.</p>
          <h3>Clinical Pre-Conference Meetings</h3>
          <p>This recurring team meeting with your clinical instructor and other students occurs before the start of each shift. Your clinical instructor will usually discuss plans for the day, go over patient assignments, and allow time for questions. They may also review classroom content that connects to the clinical experience.</p>
          <h3>Hands-on Patient Care</h3>
          <p>Assignments for clinical shifts may vary depending on where you are in the nursing program, the clinical setting, and the health care facility. You might start by caring for one patient, working with a student buddy, or being assigned to a nurse. Your clinical instructor will check in with you throughout the shift to answer questions and may offer opportunities for you to assist with or view a procedure.</p>
          <h3>Clinical Post-Conference Meetings</h3>
          <p>This debriefing with your clinical instructor occurs at the end of each shift. You&apos;ll have time to discuss the patients cared for that day, ask questions, and practice critical thinking by analyzing how you handled each situation.</p>

          <H2 id="students-clinicals" />
          <p>During nursing clinicals, you&apos;ll be responsible for various tasks depending on what stage you&apos;re at in the nursing program. You&apos;ll also be required to complete a nursing care plan utilizing the <a href="#nursing-process">nursing process</a>.</p>
          <h3>Other General Nursing Tasks You May Perform:</h3>
          <ul>
            {['Taking a medical history', 'Performing a head-to-toe assessment', 'Obtaining vital signs', 'Bathing or dressing patients', 'Making beds', 'Assisting patients to walk or toilet', 'Assisting with procedures', 'Administering medication'].map(item => <li key={item}>{item}</li>)}
          </ul>
          <p>During these tasks, you&apos;ll practice communicating with patients and their families.</p>
          <h3>How Are Students Graded?</h3>
          <p>Each school has its specific grading system, but all must adhere to the guidelines of the accrediting bodies. Nursing students typically get graded on the following:</p>
          <ul>
            {['Attendance', 'Participation', 'Preparedness', 'Homework'].map(item => <li key={item}>{item}</li>)}
          </ul>
          <p>By the end of a clinical nursing rotation, you should be able to achieve more autonomy and the confidence to care for multiple patients independently. If you put in your best effort, are engaged, and act as a patient advocate, you can make the most of your clinical nursing rotations.</p>
          <p className="text-sm leading-5 text-[var(--color-text-secondary)]">Images sourced from Getty Images</p>
        </ArticleBody>
      </div>

      <section aria-labelledby="related-resources" className="border-t border-[var(--color-border-default)] bg-surface-soft">
        <div className="ds-container flex flex-col gap-6 pb-16 pt-12">
          <h2 className={hubHeadingClass} id="related-resources">Related Resources</h2>
          <ResourceGrid items={article.related} />
        </div>
      </section>
    </>
  )
}
