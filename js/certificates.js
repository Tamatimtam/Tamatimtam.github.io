/**
 * CERTIFICATES.JS
 * Manages the interactive animated marquee of credentials and certifications,
 * with hover grow/glow animations and a rich HD certificate modal viewer.
 */

export const certificatesData = [
  {
    id: "cert-toeic",
    title: "TOEIC Prediction Test — Score: 990/990",
    issuer: "Politeknik Negeri Jakarta",
    issueDate: "Issued Jun 2026",
    credentialId: "1095/PL3.15/B/BB.05.03/2026",
    skills: "English as a Second Language (ESL)",
    companyLogo: "https://media.licdn.com/dms/image/v2/C510BAQFIQBn0aqE5JA/company-logo_100_100/company-logo_100_100/0/1630601533478/politeknik_negeri_jakarta_logo?e=1789603200&v=beta&t=ulOdZJA-h5BSqsAnFE7oArSqokJSsH-m9BMG6FlHtUc",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQG8AEqAuUtS5Q/profile-treasury-document-cover-images_1280/B56aAxECyrHIBA-/0/1787529540381?e=1788868800&v=beta&t=aNtZOIaz_X5octbov-K0nXmcdxUiJ00udD7iop6zrsE",
    companyLink: "",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/823163941/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-itechno",
    title: "Itechno Cup 2025 Finalist",
    issuer: "HIMATIK PNJ",
    issueDate: "Issued Sep 2025",
    credentialId: "",
    skills: "Digital Forensics",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQECLEssvGHPnA/company-logo_100_100/company-logo_100_100/0/1630614612327?e=1789603200&v=beta&t=hYPuvvp-wKA5SV3mDlZVp286cNVkpZJiZXCzJ2LC_u4",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQGkVtDeQD44WA/profile-treasury-image-shrink_160_160/B56Ztn_u9JJAAk-/0/1766976320899?e=1788868800&v=beta&t=WPk32rlwbbU6T8bpq8KkCSVvV4KqsrXHU-63u4ro0AA",
    companyLink: "https://www.linkedin.com/company/37176807/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1744768165/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-compfest17",
    title: "COMPFEST 17 Participant",
    issuer: "COMPFEST",
    issueDate: "Issued Dec 2025",
    credentialId: "",
    skills: "Cybersecurity",
    companyLogo: "https://media.licdn.com/dms/image/v2/D560BAQFIRaoFOxGRoQ/company-logo_100_100/B56Z2KKylYKMAQ-/0/1776139579366?e=1789603200&v=beta&t=oc6YyVjgw4xSIPXLObt_FikRPR6udIJ_DZGzAuay5TQ",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQFliZVVRXCNSA/profile-treasury-document-cover-images_480/B56Ztn7mqlJgBI-/0/1766975238149?e=1788868800&v=beta&t=ZAt7zk44KmtaQNlG0p2j-nLE1axJ18LvtwdflXEWOqo",
    companyLink: "https://www.linkedin.com/company/13256769/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1743692902/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-vertex-ai",
    title: "Prompt Design in Vertex AI Skill Badge",
    issuer: "Google Cloud",
    issueDate: "Issued Jan 2025",
    credentialId: "",
    skills: "Generative AI, Prompt Engineering, Vertex AI",
    companyLogo: "https://media.licdn.com/dms/image/v2/D4E0BAQGv3cqOuUMY7g/company-logo_100_100/B4EZmhegXHGcAU-/0/1759350753990/google_logo?e=1789603200&v=beta&t=jpsYAIAqKU5rz546slwVgPFZugtjPXhXJhxD86SZWJ8",
    certImageHD: "",
    companyLink: "https://www.linkedin.com/company/1441/",
    treasuryLink: ""
  },
  {
    id: "cert-ieee",
    title: "Presenter in the 7th International Conference (ICCI)",
    issuer: "IEEE Computational Intelligence Society",
    issueDate: "Issued Sep 2024",
    credentialId: "",
    skills: "Public Speaking, NLP, AI Research",
    companyLogo: "https://media.licdn.com/dms/image/v2/D4E0BAQE9uz-x3ghUAg/company-logo_100_100/B4EZgyXiMmHIAQ-/0/1753191687473/ieeecis_logo?e=1789603200&v=beta&t=9fqzsyv-s1gcXJEejA_uiNI5vN5B_cSs63RRkiTX6Tg",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQGTGhn4Bw-Deg/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1729409581638?e=1788868800&v=beta&t=hjtF1heIM9-Ko3CB6YEwwyEmmga9nILdlDH6HtDMNE0",
    companyLink: "https://www.linkedin.com/company/79956239/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/685355812/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-itbox-dba",
    title: "Advanced Database Administrator",
    issuer: "ITBOX",
    issueDate: "Issued Oct 2024",
    credentialId: "27534",
    skills: "Database Architecture, SQL Optimization",
    companyLogo: "https://media.licdn.com/dms/image/v2/C4D0BAQF79FzT_jB5pQ/company-logo_100_100/company-logo_100_100/0/1639645491780?e=1789603200&v=beta&t=r78y64jCBQtUigmol2dCWM2yUectYf0cxDb-5sFESV4",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQEyhXrt6QlFFg/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1728010427998?e=1788868800&v=beta&t=46PSdFQd1KY2IQkX-m6vzUCQhonb_tmnMgLe8Nj8jQs",
    companyLink: "",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1433580631/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-itbox-c",
    title: "Algoritma Pemrograman Bahasa C",
    issuer: "ITBOX",
    issueDate: "Issued Sep 2024",
    credentialId: "27534",
    skills: "C Programming, Algorithms, Data Structures",
    companyLogo: "https://media.licdn.com/dms/image/v2/C4D0BAQF79FzT_jB5pQ/company-logo_100_100/company-logo_100_100/0/1639645491780?e=1789603200&v=beta&t=r78y64jCBQtUigmol2dCWM2yUectYf0cxDb-5sFESV4",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQHhCfy4-bMdUw/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1726831201306?e=1788868800&v=beta&t=VNnEsimifyc6x_Ki4Kji5ih-kzgaNOsLYkN8-wUSin0",
    companyLink: "",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/254458463/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-eccouncil",
    title: "Network Defense Essentials (NDE)",
    issuer: "EC-Council",
    issueDate: "Issued Jun 2024 · Expires Jun 2027",
    credentialId: "ECC2861549703",
    skills: "Network Security, Threat Mitigation, Cybersecurity",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQHPon7g_XjJpA/company-logo_100_100/company-logo_100_100/0/1631371916365?e=1789603200&v=beta&t=-1Q5rgHC5YQx8pXj9DIlcc2OdAatJSrwHQuntJQjLFI",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQF22hytPWIaTA/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1722398352217?e=1788868800&v=beta&t=opQPf-ddCXalm_OxC6eNlynkv40uMHQU1IFZlLdVCt8",
    companyLink: "https://www.linkedin.com/company/569038/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/116477224/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-bnsp-competence",
    title: "Certificate of Competence",
    issuer: "BNSP Indonesia",
    issueDate: "Issued Oct 2021",
    credentialId: "62090 2431 0 0010944 2021",
    skills: "Digital Marketing, Media Operations",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQF8yf8tFINjmQ/company-logo_100_100/company-logo_100_100/0/1679901509382/bnsp_logo?e=1789603200&v=beta&t=dh0piO5XPh1rY_tEMY2L63zZaHoTnjEV3-pwgqcVRcM",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQEWIL5GQ65blA/profile-treasury-image-shrink_480_480/profile-treasury-image-shrink_480_480/0/1704613130948?e=1788868800&v=beta&t=G8C22_hKpemCmCD5TQSD736SGnO52EfPF8A3fGbuKg0",
    companyLink: "https://www.linkedin.com/company/384292/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1658605217/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-bnsp-net",
    title: "Certificate of Competence: Network Engineer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    issueDate: "Issued May 2022",
    credentialId: "61200 3513 3 0025177 2022",
    skills: "Network Security, Routing & Switching, Firewalls",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQFBZUziVzn6KA/company-logo_100_100/company-logo_100_100/0/1630642701810?e=1789603200&v=beta&t=Z9JkYAojARTRY2OQxCjOpKhAB3OTWVBQymCwV9uU-oE",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQHf6SaAR1KnOQ/profile-treasury-image-shrink_480_480/profile-treasury-image-shrink_480_480/0/1704612936383?e=1788868800&v=beta&t=TSwAA4Jq2Q1Gr6PPrKPIUEy00TjbEAyn6Fdcy6xM4VI",
    companyLink: "https://www.linkedin.com/company/74752127/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1658414475/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-cambridge",
    title: "Cambridge English Preparation Programme",
    issuer: "Cambridge English",
    issueDate: "Issued Apr 2022",
    credentialId: "A0520",
    skills: "English Grammar, Professional Writing",
    companyLogo: "https://media.licdn.com/dms/image/v2/C4E0BAQF764moHT29Og/company-logo_100_100/company-logo_100_100/0/1650876513245/cambridge_university_press_assessment_english_logo?e=1789603200&v=beta&t=_8LFN4_Mmk4KMpP8AQpBkJKDTim_GYskeKIJyqxtavQ",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQGLJWGOLlmLsA/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1704548459491?e=1788868800&v=beta&t=7H9_RBXNL6QZuXdcg54RkovopXGh5LWHr-mX6Y3Y1zE",
    companyLink: "https://www.linkedin.com/company/785621/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1593960807/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-lpia",
    title: "LPIA-CPT Commercial English Proficiency Test",
    issuer: "LPIA Indonesia Amerika",
    issueDate: "Issued May 2022",
    credentialId: "I-A.LPIA.94.05.22.003907",
    skills: "Professional English, Comprehension",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQFH32b1kI-pVA/company-logo_100_100/company-logo_100_100/0/1645085113197/lpiaprakerja_logo?e=1789603200&v=beta&t=SQ6_w0Pswucn1vwjyf6G_iZGDy0aUbaTYJU5hRmueWw",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQHMGRftT-hHcQ/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1704548252394?e=1788868800&v=beta&t=Fh7yphj-wiA5hH4pnmfI21R-e5jv9P584yq1nmvf2WY",
    companyLink: "https://www.linkedin.com/company/79095387/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1593730634/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-axioo-3",
    title: "Axioo ACP #3 — Hardware Troubleshooting",
    issuer: "Axioo (PT. Tera Data Indonusa)",
    issueDate: "Issued Jun 2020",
    credentialId: "A01421091",
    skills: "Computer Hardware Troubleshooting, Diagnostics",
    companyLogo: "https://media.licdn.com/dms/image/v2/C4E0BAQHSSqoJZGYEVw/company-logo_100_100/company-logo_100_100/0/1631347261751?e=1789603200&v=beta&t=cjR8-RIWSxPNcZ2jlhakVXEVL2g2xsbosdSO37DEXO4",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQH77VuXjBr96w/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1704547672447?e=1788868800&v=beta&t=ekzzO2f3ZyAzK2rEnLM7si4eZKMiNeVu4nyRkePRXRc",
    companyLink: "https://www.linkedin.com/company/6438469/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1593152174/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-axioo-1",
    title: "Axioo ACP #1 — Hardware Fundamental",
    issuer: "Axioo (PT. Tera Data Indonusa)",
    issueDate: "Issued Jun 2020",
    credentialId: "A01420765",
    skills: "Computer Hardware Installation, System Architecture",
    companyLogo: "https://media.licdn.com/dms/image/v2/C4E0BAQHSSqoJZGYEVw/company-logo_100_100/company-logo_100_100/0/1631347261751?e=1789603200&v=beta&t=cjR8-RIWSxPNcZ2jlhakVXEVL2g2xsbosdSO37DEXO4",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQF2vbfmB6V7fQ/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1704547453011?e=1788868800&v=beta&t=mOcQYROZ0qI1JcwPAGxIU0-AmCK9gKi4MhL8F0JYChQ",
    companyLink: "https://www.linkedin.com/company/6438469/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1592948268/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-compfest15-ctf",
    title: "Capture the Flag COMPFEST 15 Participant",
    issuer: "COMPFEST",
    issueDate: "Issued Oct 2023",
    credentialId: "",
    skills: "Digital Forensics, Cryptography, Reverse Engineering",
    companyLogo: "https://media.licdn.com/dms/image/v2/D560BAQFIRaoFOxGRoQ/company-logo_100_100/B56Z2KKylYKMAQ-/0/1776139579366?e=1789603200&v=beta&t=oc6YyVjgw4xSIPXLObt_FikRPR6udIJ_DZGzAuay5TQ",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQE__GTiXxm6Xw/profile-treasury-document-cover-images_1280/profile-treasury-document-cover-images_1280/0/1700658777490?e=1788868800&v=beta&t=U3iR-sMmsDvdqAdK4WP521wCMUlD2Gi86mfPBmC1RVY",
    companyLink: "https://www.linkedin.com/company/13256769/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/1999233981/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-ls-cable",
    title: "Structured Cabling & System Fundamental",
    issuer: "LS Cable & System",
    issueDate: "Issued Oct 2021",
    credentialId: "S000533/CERT-LS-ACP",
    skills: "Structured Cabling, Network Infrastructure",
    companyLogo: "https://media.licdn.com/dms/image/v2/C560BAQH8iFIng0tFxw/company-logo_100_100-alternative/company-logo_100_100-alternative/0/1630668672375/lscns_logo?e=1789603200&v=beta&t=OIXul9W0Yo9eZghzAEkJ-NXIda3wgojc4moLfx-Yoec",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQHre-7Fpl1pyw/profile-treasury-image-shrink_160_160/profile-treasury-image-shrink_160_160/0/1695260412217?e=1788868800&v=beta&t=bc6QoMLn16Mc3FElguuh4qAtLcXYNVIwvHE37TwRIMA",
    companyLink: "https://www.linkedin.com/company/259977/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/895826514/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-pearson",
    title: "Networking Certificate from Pearson",
    issuer: "Pearson",
    issueDate: "Issued Mar 2022",
    credentialId: "wYyXD-2F94",
    skills: "Troubleshooting, Network Administration",
    companyLogo: "https://media.licdn.com/dms/image/v2/D4E0BAQG9W4lfcWc9dQ/company-logo_100_100/B4EZYPofEYHkAQ-/0/1744018993869/pearson_logo?e=1789603200&v=beta&t=ZEve1FIJQ7XfBGiICVpO763n-2dIsrqLmsQ1YYfggw8",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQEs9TkPK4UzXw/profile-treasury-image-shrink_160_160/profile-treasury-image-shrink_160_160/0/1695260236036?e=1788868800&v=beta&t=0kimz_-aU2h_8XrqYbL6WMdoAlBLwwS_ZRFw1aFl8JM",
    companyLink: "https://www.linkedin.com/company/2137/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/895573385/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  },
  {
    id: "cert-mikrotik",
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    issueDate: "Issued Jun 2022",
    credentialId: "2206NA6351",
    skills: "Firewalls, Routing, Wireless Networking, Bandwidth Queues",
    companyLogo: "https://media.licdn.com/dms/image/v2/D4D0BAQFHyCuFZWniRg/company-logo_100_100/company-logo_100_100/0/1716286182359/mikrotik_logo?e=1789603200&v=beta&t=MzNapw0xT_hxeEDyh1me45GhUvs2t9SNZQiBTXM8jLA",
    certImageHD: "https://media.licdn.com/dms/image/v2/D562DAQEsDwsiV9ezHg/profile-treasury-image-shrink_480_480/profile-treasury-image-shrink_480_480/0/1695106473199?e=1788868800&v=beta&t=on8aPdr7fDcuTqTPzdUqR3FGs4ifx6YL_wx7asFgOZA",
    companyLink: "https://www.linkedin.com/company/603566/",
    treasuryLink: "https://www.linkedin.com/in/pratamasiregarpnj/overlay/Certifications/741917250/treasury/?profileId=ACoAAEblDpwBJ6zBOgrG0wiATwZBGFnt13uWokc"
  }
];

function createCertCardHtml(cert) {
  const fallbackIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
  const logoHtml = cert.companyLogo 
    ? `<img src="${cert.companyLogo}" alt="${cert.issuer} logo" class="cert-card-logo" loading="lazy" onerror="this.style.display='none'">` 
    : `<div class="cert-card-fallback-icon">${fallbackIcon}</div>`;

  return `
    <div class="cert-marquee-card" data-cert-id="${cert.id}" tabindex="0" role="button" aria-label="View ${cert.title}">
      <div class="cert-card-header">
        <div class="cert-logo-wrap">${logoHtml}</div>
        <span class="cert-date-badge">${cert.issueDate.split('·')[0].trim()}</span>
      </div>
      <div class="cert-card-content">
        <h4 class="cert-card-title">${cert.title}</h4>
        <p class="cert-card-issuer">${cert.issuer}</p>
        ${cert.skills ? `<div class="cert-card-skills"><span class="cert-skill-pill">${cert.skills.split(',')[0]}</span></div>` : ''}
      </div>
      <div class="cert-card-footer">
        <span class="cert-view-hint">View Details ↗</span>
      </div>
    </div>
  `;
}

export function initCertificatesMarquee() {
  const row1 = document.getElementById("certMarqueeRow1");
  const row2 = document.getElementById("certMarqueeRow2");
  const certModal = document.getElementById("certModal");
  const certCloseBtn = document.getElementById("certModalCloseBtn");

  if (!row1) return;

  // Split into 2 rows for rich visual flow
  const half = Math.ceil(certificatesData.length / 2);
  const list1 = certificatesData.slice(0, half);
  const list2 = certificatesData.slice(half);

  // Duplicate for continuous seamless marquee loop
  const html1 = [...list1, ...list1].map(createCertCardHtml).join("");
  const html2 = [...list2, ...list2].map(createCertCardHtml).join("");

  row1.innerHTML = html1;
  if (row2) row2.innerHTML = html2;

  // Modal elements
  const mTitle = document.getElementById("certModalTitle");
  const mIssuer = document.getElementById("certModalIssuer");
  const mDate = document.getElementById("certModalDate");
  const mId = document.getElementById("certModalId");
  const mIdWrap = document.getElementById("certModalIdWrap");
  const mSkills = document.getElementById("certModalSkills");
  const mSkillsWrap = document.getElementById("certModalSkillsWrap");
  const mImgWrap = document.getElementById("certModalImgWrap");
  const mImg = document.getElementById("certModalImg");
  const mActions = document.getElementById("certModalActions");

  function openCertModal(certId) {
    const cert = certificatesData.find(c => c.id === certId);
    if (!cert || !certModal) return;

    mTitle.textContent = cert.title;
    mIssuer.textContent = cert.issuer;
    mDate.textContent = cert.issueDate;

    if (cert.credentialId) {
      mId.textContent = cert.credentialId;
      mIdWrap.style.display = "flex";
    } else {
      mIdWrap.style.display = "none";
    }

    if (cert.skills) {
      mSkills.innerHTML = cert.skills
        .split(",")
        .map(s => `<span class="tech-badge" style="font-size: 12px; padding: 4px 10px;">${s.trim()}</span>`)
        .join("");
      mSkillsWrap.style.display = "block";
    } else {
      mSkillsWrap.style.display = "none";
    }

    // HD Image preview if present
    if (cert.certImageHD) {
      mImg.src = cert.certImageHD;
      mImgWrap.style.display = "block";
    } else {
      mImgWrap.style.display = "none";
    }

    // Links
    let actionButtons = "";
    if (cert.treasuryLink) {
      actionButtons += `
        <a href="${cert.treasuryLink}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-gold">
          <span>Verify on LinkedIn Treasury</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      `;
    }
    if (cert.companyLink) {
      actionButtons += `
        <a href="${cert.companyLink}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-dark">
          <span>Organization Page</span>
          <svg class="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
        </a>
      `;
    }
    mActions.innerHTML = actionButtons;

    certModal.classList.add("open", "active");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open", "active");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
  }

  // Event Delegation for clicking cards in the marquees
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".cert-marquee-card");
    if (card) {
      const certId = card.getAttribute("data-cert-id");
      if (certId) openCertModal(certId);
    }
  });

  // Card keyboard accessibility
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && document.activeElement.classList.contains("cert-marquee-card")) {
      e.preventDefault();
      const certId = document.activeElement.getAttribute("data-cert-id");
      if (certId) openCertModal(certId);
    }
    if (e.key === "Escape" && certModal && (certModal.classList.contains("open") || certModal.classList.contains("active"))) {
      closeCertModal();
    }
  });

  certCloseBtn?.addEventListener("click", closeCertModal);
  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}
