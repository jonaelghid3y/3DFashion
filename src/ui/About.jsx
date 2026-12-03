import { motion } from 'framer-motion'
import Section, { rise } from './Section'
import { GitHubIcon, LinkedInIcon, MailIcon, PortfolioIcon } from './icons'
import './Editorial.css'

const PEOPLE = [
  {
    name: 'Frontendjoni',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jonael-ghidey-51a780239/', icon: LinkedInIcon },
      { label: 'GitHub', href: 'https://github.com/jonaelghid3y', icon: GitHubIcon },
      { label: 'Portfolio', href: 'https://frontendjoni.vercel.app/', icon: PortfolioIcon },
      { label: 'Email', href: 'mailto:jonaelghidey@hotmail.com', icon: MailIcon },
    ],
  },
  {
    name: 'Arian',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/arian-moeini-50167b265', icon: LinkedInIcon }],
  },
]

export default function About() {
  return (
    <Section id="about" label="About Venturo" className="editorial">
      <motion.div className="editorial__body" {...rise(0.2)}>
        <p className="eyebrow">03 · About</p>
        <h2 className="editorial__title">About us</h2>
        <p className="editorial__text">
          Venturo blends fashion with the immersive 3D of Three.js and React Three Fiber, and the detailed modelling of
          Blender. Three.js brings the visuals to life; Blender gives every garment its realism. For a deeper dive, have
          a look at our portfolios.
        </p>
        <p className="editorial__signature">Arian × Frontendjoni</p>

        <div className="editorial__people">
          {PEOPLE.map((person) => (
            <div key={person.name} className="person">
              <p className="eyebrow">{person.name}</p>
              <ul className="person__links">
                {person.links.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="person__link"
                      aria-label={`${person.name} on ${label}`}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
