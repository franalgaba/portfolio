interface WorkExperienceProps {
  title: string
  description: string
  achievements: readonly string[]
}

/**
 * Work experience card component displaying job title, description, and achievements.
 */
export function WorkExperience({ title, description, achievements }: WorkExperienceProps) {
  // Split title into company/role and description parts
  const parts = title.split(',')
  const companyRole = parts[0]?.trim() || title
  const subtitle = parts.slice(1).join(',').trim()

  return (
    <div className="mb-8">
      <div className="mb-3">
        <h3 className="mb-1 text-lg font-semibold text-foreground">{companyRole}</h3>
        {subtitle && (
          <p className="text-sm font-normal text-foreground/60">{subtitle}</p>
        )}
      </div>
      <p className="mb-3 leading-relaxed text-foreground text-justify" dangerouslySetInnerHTML={{ __html: description }} />
      <ul className="list-inside list-disc space-y-1.5 text-foreground/90">
        {achievements.map((achievement, index) => (
          <li key={index} className="leading-relaxed text-justify" dangerouslySetInnerHTML={{ __html: achievement }} />
        ))}
      </ul>
    </div>
  )
}

