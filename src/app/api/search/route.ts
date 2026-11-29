import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

export const dynamic = 'force-dynamic';

export interface SearchResultItem {
  id: string;
  title: string;
  description: string;
  category: 'Publication' | 'Project' | 'Research' | 'Article' | 'Skill' | 'Academic';
  href: string;
  badge?: string;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    if (!q || q.length < 2) {
      return NextResponse.json({ results: [] });
    }

    const db = getDatabase();
    const results: SearchResultItem[] = [];

    // 1. Publications
    for (const pub of db.publications) {
      const match =
        pub.title.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        pub.abstract.toLowerCase().includes(q) ||
        pub.subjectArea.toLowerCase().includes(q) ||
        pub.indexing.some((idx) => idx.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: pub.id,
          title: pub.title,
          description: `${pub.journal} (${pub.year}) • ${pub.abstract.slice(0, 110)}...`,
          category: 'Publication',
          href: '/publications',
          badge: pub.status,
        });
      }
    }

    // 2. Working Papers & Research Projects
    for (const res of db.researchProjects) {
      const match =
        res.title.toLowerCase().includes(q) ||
        res.context.toLowerCase().includes(q) ||
        res.abstract.toLowerCase().includes(q) ||
        res.methodology.some((m) => m.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: res.id,
          title: res.title,
          description: `${res.statusLabel} • ${res.abstract.slice(0, 110)}...`,
          category: 'Research',
          href: '/research',
          badge: res.statusLabel,
        });
      }
    }

    // 2b. Doctoral Agenda Items
    for (const agenda of db.doctoralAgenda) {
      const match =
        agenda.theme.toLowerCase().includes(q) ||
        agenda.description.toLowerCase().includes(q) ||
        agenda.keywords.some((kw) => kw.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: agenda.id,
          title: `Ph.D. Frontier: ${agenda.theme}`,
          description: agenda.description.slice(0, 120) + '...',
          category: 'Research',
          href: '/research',
          badge: agenda.status,
        });
      }
    }

    // 3. Applied Portfolio Projects
    for (const proj of db.projects) {
      const match =
        proj.title.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q) ||
        proj.problemStatement.toLowerCase().includes(q) ||
        proj.tools.some((t) => t.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: proj.id,
          title: proj.title,
          description: `${proj.category} • Tools: ${proj.tools.join(', ')}`,
          category: 'Project',
          href: `/projects/${proj.slug}`,
          badge: proj.category,
        });
      }
    }

    // 4. Blog & Thought Leadership Articles
    for (const post of db.blogPosts) {
      if (post.status !== 'published') continue;
      const match =
        post.title.toLowerCase().includes(q) ||
        (post.subtitle && post.subtitle.toLowerCase().includes(q)) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categories.some((c) => c.toLowerCase().includes(q)) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));

      if (match) {
        results.push({
          id: post.id,
          title: post.title,
          description: post.excerpt.slice(0, 120) + '...',
          category: 'Article',
          href: `/blog/${post.slug}`,
          badge: `${post.readingTimeMinutes} min read`,
        });
      }
    }

    // 5. Skills & Methodologies
    for (const skill of db.skills) {
      const match =
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        (skill.description && skill.description.toLowerCase().includes(q)) ||
        (skill.tools && skill.tools.some((t) => t.toLowerCase().includes(q)));

      if (match) {
        results.push({
          id: skill.id,
          title: skill.name,
          description: `${skill.category} • ${skill.description || skill.proficiencyLabel}`,
          category: 'Skill',
          href: '/skills',
          badge: skill.proficiencyLabel,
        });
      }
    }

    // 6. Education & Academic Background
    for (const edu of db.education) {
      const match =
        edu.degree.toLowerCase().includes(q) ||
        edu.institution.toLowerCase().includes(q) ||
        (edu.thesisTitle && edu.thesisTitle.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: edu.id,
          title: `${edu.degree} — ${edu.institution}`,
          description: edu.thesisTitle ? `Thesis: ${edu.thesisTitle}` : `Period: ${edu.period} • GPA: ${edu.gpa || 'N/A'}`,
          category: 'Academic',
          href: '/academic',
          badge: edu.period,
        });
      }
    }

    return NextResponse.json({ results: results.slice(0, 15) });
  } catch (error) {
    console.error('Search query failure:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
