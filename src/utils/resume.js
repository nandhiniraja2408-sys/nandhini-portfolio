import {
  certifications,
  educationList,
  experiences,
  profile,
  projects,
  skillGroups,
} from "../data/portfolioData";

export function downloadResume() {
  const edu = educationList[0];
  const lines = [
    profile.fullName.toUpperCase(),
    profile.role,
    `${profile.location} | ${profile.email} | ${profile.phone}`,
    `LinkedIn: ${profile.linkedIn}`,
    "",
    "SUMMARY",
    profile.intro,
    "",
    "EDUCATION",
    `${edu.degree} — ${edu.institution} (${edu.period})`,
    edu.description,
    "",
    "TECHNICAL SKILLS",
    ...skillGroups.map(
      (group) =>
        `${group.category}: ${group.skills.map((skill) => skill.name).join(", ")}`
    ),
    "",
    "INTERNSHIP EXPERIENCE",
    ...experiences.map(
      (exp) => `${exp.role} — ${exp.organization}\n  ${exp.summary}`
    ),
    "",
    "PROJECTS",
    ...projects.map(
      (proj) =>
        `${proj.name} (${proj.category})\n  ${proj.description}\n  Tech: ${proj.technologies.join(", ")}`
    ),
    "",
    "CERTIFICATIONS",
    ...certifications.map((cert) => `${cert.name} — ${cert.provider}`),
  ];

  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Nandhini_R_Resume.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
