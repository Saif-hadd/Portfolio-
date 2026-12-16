import { Github, Linkedin, Mail, Download } from 'lucide-react';
import cvFile from '../assets/saif-eddine-cv.pdf';

export const GITHUB_URL = 'https://github.com/Saif-hadd';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/saif-eddine-keraa-2838a71b9/';
export const EMAIL = 'Haddedseif746@gmail.com';
export const LOCATION = 'Sfax, Tunisia';

export function downloadCV() {
  const link = document.createElement('a');
  link.href = cvFile;
  link.download = 'Saif_Eddine_Keraa_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const socials = [
  { label: 'GitHub', href: GITHUB_URL, icon: Github },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: Linkedin },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail },
  { label: 'Download CV', href: cvFile, download: true, icon: Download },
];
