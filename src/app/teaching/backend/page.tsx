import type { Metadata } from 'next';
import Link from 'next/link';
import { Pastry } from '@/components/Pastry';
import { LectureViewer } from '@/components/LectureViewer';
export const metadata: Metadata = { title: 'Teaching Intro To Backend Development', description: 'Lauren’s experience leading a 2-credit Cornell backend development course for 80+ students and a team of teaching assistants, with an excerpt from Lecture 1.' };
export default function BackendTeachingPage() {
  return <main id="main" className="project-page teaching-project">
    <div className="notebook-toolbar"><Link href="/bakery">← Back to the pastry counter</Link><span>Recipe no. 02</span></div>
    <article className="recipe-book">
      <div className="book-rings" aria-hidden="true">{Array.from({length:9},(_,i)=><span key={i}/>)}</div>
    <header className="recipe-heading"><p className="eyebrow">Cornell AppDev · Lead course instructor</p><h1>Teaching Intro To Backend Development</h1><p>Helping students understand what happens behind the apps they use.</p><div className="recipe-pastry" aria-hidden="true"><Pastry /></div></header>
    <dl className="course-highlights"><div><dt>Cornell course</dt><dd>2 credits</dd></div><div><dt>Students</dt><dd>80+</dd></div><div><dt>My role</dt><dd>Lead instructor</dd></div></dl>
    <div className="recipe-spread teaching-story-grid"><section className="recipe-left"><h2>From using apps to building them</h2><p>When you search for a meal in a dining app, something has to find the right information and send it back to your phone. That behind-the-scenes work is the backend.</p><p>As lead instructor for Cornell’s Intro to Backend Development course, I teach more than 80 students and lead a team of teaching assistants. The 2-credit course introduces the systems that make apps work, from handling requests to storing data.</p></section><section className="recipe-right"><h2>Leading in the classroom and beyond</h2><p>My role brings together technical communication and team leadership: explaining unfamiliar ideas to a large class while leading the TAs who help support students’ learning.</p><p>The lecture below starts with a simple picture of a client and a server, then builds toward requests, responses, and databases. Concrete examples—a search, a login, and Cornell’s Eatery app—connect the concepts to things students already recognize.</p></section></div>
    <LectureViewer />
    <Link href="/experience#appdev" className="back-link teaching-return">More about my work at Cornell AppDev →</Link>
    </article>
  </main>;
}
