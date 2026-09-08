import { experiences } from './generate-supabase-seed.mjs';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error(
    'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in the environment.'
  );
}

async function rest(path, { method = 'GET', headers = {}, body } = {}) {
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...headers,
    },
    body,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase request failed (${response.status}) for ${path}: ${text}`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

for (const [index, experience] of experiences.entries()) {
  const payload = {
    slug: experience.slug,
    title: experience.title,
    subtitle: experience.subtitle ?? null,
    role: experience.role,
    organization: experience.organization,
    location: experience.location,
    period: experience.period,
    category: experience.category,
    summary: experience.summary,
    live_url: experience.liveUrl ?? null,
    repo_url: experience.repoUrl ?? null,
    published_date: experience.publishedDate ?? null,
    updated_date: experience.updatedDate ?? null,
    display_order: experience.displayOrder ?? index + 1,
  };

  const [row] = await rest('experiences?on_conflict=slug', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
    body: JSON.stringify(payload),
  });
  const experienceId = row.id;

  await rest(`experience_highlights?experience_id=eq.${experienceId}`, { method: 'DELETE' });
  for (const [i, highlight] of experience.highlights.entries()) {
    await rest('experience_highlights', {
      method: 'POST',
      body: JSON.stringify({
        experience_id: experienceId,
        highlight_text: highlight,
        display_order: i + 1,
      }),
    });
  }

  await rest(`experience_metrics?experience_id=eq.${experienceId}`, { method: 'DELETE' });
  for (const [i, metric] of experience.metrics.entries()) {
    await rest('experience_metrics', {
      method: 'POST',
      body: JSON.stringify({
        experience_id: experienceId,
        value: metric.value,
        label: metric.label,
        display_order: i + 1,
      }),
    });
  }

  await rest(`experience_sections?experience_id=eq.${experienceId}`, { method: 'DELETE' });
  for (const [i, section] of experience.sections.entries()) {
    await rest('experience_sections', {
      method: 'POST',
      body: JSON.stringify({
        experience_id: experienceId,
        title: section.title,
        body: section.body ?? null,
        quote: section.quote ?? null,
        bullets: section.bullets ?? null,
        display_order: i + 1,
      }),
    });
  }

  for (const tech of experience.technologies) {
    await rest('technologies?on_conflict=name', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates' },
      body: JSON.stringify({ name: tech }),
    });
  }

  await rest(`experience_technologies?experience_id=eq.${experienceId}`, { method: 'DELETE' });
  for (const [i, tech] of experience.technologies.entries()) {
    const [techRow] = await rest(`technologies?name=eq.${encodeURIComponent(tech)}&select=id`);
    await rest('experience_technologies', {
      method: 'POST',
      body: JSON.stringify({
        experience_id: experienceId,
        technology_id: techRow.id,
        display_order: i + 1,
      }),
    });
  }

  console.log(`Synced experience: ${experience.slug}`);
}

console.log('Done syncing experiences to Supabase.');
