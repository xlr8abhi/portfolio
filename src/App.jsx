import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from './data/profile';

const contacts = [
  profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
  profile.links.github && { label: 'GitHub', href: profile.links.github, Icon: Github },
  profile.links.linkedin && { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin },
].filter(Boolean);

const nav = [
  ['Projects', '#projects'],
  ['Work', '#work'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function ExternalLink({ href, children, className = '' }) {
  const external = !href.startsWith('mailto:');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

function TextLink({ href, children }) {
  return (
    <ExternalLink
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </ExternalLink>
  );
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tag) => (
        <li key={tag} className="rounded border border-line bg-white px-2 py-1 text-xs text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Links({ links }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <TextLink key={link.href} href={link.href}>
          {link.label}
        </TextLink>
      ))}
    </div>
  );
}

function Heading({ children }) {
  return <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{children}</h2>;
}

export default function App() {
  const { sift, mobile, patches, work } = profile;

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4">
          <a href="#top" className="font-serif text-lg font-semibold">
            {profile.name}
          </a>
          <nav aria-label="Main" className="flex gap-5 text-sm text-muted">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6">
        <section className="py-16 md:py-20">
          <p className="text-sm font-medium text-accent">
            {profile.role} · {profile.location}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-6xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>
        </section>

        <section id="projects" aria-label="Projects">
          <article className="overflow-hidden rounded-2xl bg-ink text-white">
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[2fr_3fr] lg:items-center">
              <div>
                <p className="text-sm text-blue-300">{sift.kind}</p>
                <h2 className="mt-2 font-serif text-5xl font-semibold">{sift.title}</h2>
                <p className="mt-4 text-xl leading-snug">{sift.headline}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{sift.description}</p>
                <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-white/15 py-5">
                  {sift.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse">
                      <dt className="text-xs text-zinc-400">{stat.label}</dt>
                      <dd className="text-2xl font-semibold whitespace-nowrap">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-xs text-zinc-400">{sift.tags.join(' · ')}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {sift.links.map((link) => (
                    <ExternalLink
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-medium text-ink hover:bg-blue-100"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              </div>
              <img {...sift.image} className="h-auto w-full rounded-lg shadow-2xl" />
            </div>
          </article>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {mobile.map((project) => (
              <article key={project.title} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className={`flex justify-center gap-4 px-6 pt-8 ${project.tint}`}>
                  {project.images.map((image) => (
                    <div key={image.src} className="aspect-[9/16] w-1/2 max-w-52 overflow-hidden rounded-t-xl shadow-lg">
                      <img {...image} loading="lazy" className="h-full w-full object-cover object-top" />
                    </div>
                  ))}
                </div>
                <div className="flex grow flex-col p-6 sm:p-8">
                  <p className="text-sm text-accent">{project.kind}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold">{project.title}</h3>
                  <p className="mt-3 grow leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-5">
                    <Tags items={project.tags} />
                  </div>
                  <div className="mt-5">
                    <Links links={project.links} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-10">
            <p className="text-sm text-accent">{patches.kind}</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold">{patches.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{patches.description}</p>
            <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3">
              {patches.images.map(({ caption, ...image }) => (
                <figure key={image.src} className="w-44 shrink-0 snap-start lg:w-auto lg:flex-1 lg:shrink">
                  <img
                    {...image}
                    width="540"
                    height="1134"
                    loading="lazy"
                    className="h-auto w-full rounded-xl border border-line"
                  />
                  <figcaption className="mt-2 text-center text-xs text-muted">{caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <Tags items={patches.tags} />
              <TextLink href={patches.href}>Source on GitHub</TextLink>
            </div>
          </article>
        </section>

        <section id="work" className="mt-24 grid gap-6 border-t border-line pt-12 md:grid-cols-2 md:gap-12">
          <div>
            <p className="mb-2 text-sm font-medium text-accent">At work</p>
            <Heading>{work.title}</Heading>
          </div>
          <p className="text-lg leading-relaxed text-muted">{work.description}</p>
        </section>

        <section id="about" className="mt-20 grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-12">
          <div>
            <Heading>About</Heading>
            <p className="mt-4 leading-relaxed text-muted">{profile.about}</p>
          </div>
          <dl className="space-y-4">
            {profile.skills.map((skill) => (
              <div key={skill.group}>
                <dt className="text-sm font-semibold">{skill.group}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{skill.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="my-20 rounded-2xl bg-accent p-8 text-white sm:p-12">
          <Heading>Get in touch</Heading>
          <p className="mt-3 max-w-xl leading-relaxed text-blue-100">
            I am glad to discuss software development, data extraction and any of the projects above.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {contacts.map(({ label, href, Icon }) => (
              <ExternalLink
                key={label}
                href={href}
                className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-medium text-ink outline-white hover:bg-blue-100 focus-visible:!outline-white"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </ExternalLink>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-xs text-muted">
        {profile.name} ({profile.handle}) · {profile.role}
      </footer>
    </>
  );
}
