import { EducationItem } from '@/data/education';
import { ProfileData } from '@/data/profile';
import { CvExtraData } from '@/data/cv';

function esc(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function list(items: string[]) {
  return items.map((i) => `<li>${esc(i)}</li>`).join('');
}

export function buildCvHtml(
  profile: ProfileData,
  education: EducationItem[],
  cv: CvExtraData
): string {
  const eduHtml = education
    .map(
      (e) => `
    <div class="block">
      <strong>${esc(e.level)} — ${esc(e.school)}</strong>
      <p>${esc(e.tahunMasuk)} — ${esc(e.tahunLulus)}${e.jurusan ? ` · ${esc(e.jurusan)}` : ''}</p>
      ${e.prestasi ? `<p><em>${esc(e.prestasi)}</em></p>` : ''}
    </div>`
    )
    .join('');

  const orgHtml = cv.organisasi
    .map(
      (o) =>
        `<div class="block"><strong>${esc(o.name)}</strong><p>${esc(o.role)} · ${esc(o.periode)}</p></div>`
    )
    .join('');

  const expHtml = cv.pengalaman
    .map(
      (p) =>
        `<div class="block"><strong>${esc(p.title)}</strong><p>${esc(p.company)} · ${esc(p.periode)}</p><p>${esc(p.desc)}</p></div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <style>
    body { font-family: Helvetica, Arial, sans-serif; color: #1E293B; padding: 32px; }
    h1 { color: #2563EB; margin-bottom: 4px; font-size: 26px; }
    h2 { color: #2563EB; font-size: 16px; border-bottom: 2px solid #BFDBFE; padding-bottom: 4px; margin-top: 24px; }
    .sub { color: #64748B; margin-bottom: 16px; }
    .block { margin-bottom: 10px; }
    p { margin: 4px 0; font-size: 13px; line-height: 1.5; }
    ul { margin: 6px 0; padding-left: 20px; }
    li { font-size: 13px; margin-bottom: 3px; }
    .contact p { margin: 2px 0; }
  </style>
</head>
<body>
  <h1>${esc(profile.fullName)}</h1>
  <p class="sub">${esc(profile.programStudi)} · ${esc(profile.universitas)}</p>
  <p class="sub">NIM: ${esc(profile.nim)}</p>

  <h2>Profil Singkat</h2>
  <p>${esc(cv.profilSingkat)}</p>

  <h2>Kontak</h2>
  <div class="contact">
    <p>📧 ${esc(profile.email)}</p>
    <p>📱 ${esc(profile.phone)}</p>
    <p>📍 ${esc(profile.alamat)}</p>
    <p>🔗 ${esc(cv.linkedin)}</p>
  </div>

  <h2>Pendidikan</h2>
  ${eduHtml}

  <h2>Keahlian</h2>
  <ul>${list(profile.keahlian)}</ul>

  <h2>Soft Skill</h2>
  <ul>${list(cv.softSkill)}</ul>

  <h2>Hard Skill</h2>
  <ul>${list(cv.hardSkill)}</ul>

  <h2>Bahasa</h2>
  <ul>${list(profile.bahasa)}</ul>

  <h2>Organisasi</h2>
  ${orgHtml}

  <h2>Pengalaman</h2>
  ${expHtml}

  <h2>Motto</h2>
  <p><em>"${esc(profile.motto)}"</em></p>
</body>
</html>`;
}
