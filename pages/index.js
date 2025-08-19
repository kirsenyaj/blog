import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello! I'm Kirsen Yaj Villanueva, a third-year IT student from the University of the Assumption. When I’m not focused on my studies, I love diving into my hobbies. My favorite pastime is listening to music. I'm a big fan of Billie Eilish, especially her song "Happier Than Ever". You can also find me playing games, eating my favorite foods like Kare-Kare and Seafoods, or just getting some much-needed sleep. I'm excited about the future and see myself as a successful web developer in the next five years, creating websites that are both beautiful and functional.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}