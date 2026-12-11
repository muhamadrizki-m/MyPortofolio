import {
  siBootstrap,
  siCss,
  siDbeaver,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostman,
  siReact,
  siVite,
} from 'simple-icons'

const icons = {
  React: siReact,
  JavaScript: siJavascript,
  HTML5: siHtml5,
  CSS3: siCss,
  Bootstrap: siBootstrap,
  Vite: siVite,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  PHP: siPhp,
  'Laravel': siLaravel,
  MySQL: siMysql,
  DBeaver: siDbeaver,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
}

function SkillIcon({ name }) {
  const icon = icons[name]

  if (icon) {
    return (
      <svg
        className="skill-tag-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ color: `#${icon.hex}` }}
      >
        <path fill="currentColor" d={icon.path} />
      </svg>
    )
  }

  if (name === 'VS Code') {
    return (
      <svg className="skill-tag-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#007ACC" d="M17.7 2.2 8.5 10.8 3.4 7 1 8.3v7.4L3.4 17l5.1-3.8 9.2 8.6 5.3-2.1V4.3l-5.3-2.1Zm0 3.4v12.8l-6.4-6.4 6.4-6.4ZM8.5 11.1v1.8L4.4 12l4.1-.9Z" />
      </svg>
    )
  }

  return (
    <svg className="skill-tag-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 8.5h8a3.5 3.5 0 0 1 0 7h-1m-7-7h-1a3.5 3.5 0 0 0 0 7h1m-1-3.5h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default SkillIcon
