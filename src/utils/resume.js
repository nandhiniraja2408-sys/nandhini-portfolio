export function downloadResume() {
  const baseUrl = import.meta.env.BASE_URL || "/";
  const resumeUrl = `${baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`}assets/Nandhini_R_Resume.pdf`;

  const link = document.createElement("a");
  link.href = resumeUrl;
  link.download = "Nandhini_R_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
