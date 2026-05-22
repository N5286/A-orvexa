import { neon } from '@neondatabase/serverless'

let sql: ReturnType<typeof neon> | null = null

// Only initialize database connection at runtime, not at build time
if (typeof process !== 'undefined' && process.env.DATABASE_URL) {
  sql = neon(process.env.DATABASE_URL)
}

function ensureDb() {
  if (!sql) {
    throw new Error('DATABASE_URL environment variable is not set or database connection not initialized')
  }
  return sql
}

// Portfolio Projects
export async function getPortfolioProjects() {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM portfolio_projects 
    ORDER BY created_at DESC
  `
  return result
}

export async function getPortfolioProjectById(id: number) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM portfolio_projects 
    WHERE id = ${id}
  `
  return (result as any[])[0]
}

export async function createPortfolioProject(title: string, category: string, description: string, imageUrl: string) {
  const sql = ensureDb()
  const result = await sql`
    INSERT INTO portfolio_projects (title, category, description, image_url)
    VALUES (${title}, ${category}, ${description}, ${imageUrl})
    RETURNING *
  `
  return (result as any[])[0]
}

// Services
export async function getServices() {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM services 
    ORDER BY display_order ASC
  `
  return result
}

export async function getServiceById(id: number) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM services 
    WHERE id = ${id}
  `
  return (result as any[])[0]
}

export async function createService(title: string, description: string, iconName: string, displayOrder: number) {
  const sql = ensureDb()
  const result = await sql`
    INSERT INTO services (title, description, icon_name, display_order)
    VALUES (${title}, ${description}, ${iconName}, ${displayOrder})
    RETURNING *
  `
  return (result as any[])[0]
}

// Team Members
export async function getTeamMembers() {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM team_members 
    ORDER BY created_at DESC
  `
  return result
}

export async function getTeamMemberById(id: number) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM team_members 
    WHERE id = ${id}
  `
  return (result as any[])[0]
}

export async function createTeamMember(name: string, role: string, bio: string, imageUrl: string, email: string) {
  const sql = ensureDb()
  const result = await sql`
    INSERT INTO team_members (name, role, bio, image_url, email)
    VALUES (${name}, ${role}, ${bio}, ${imageUrl}, ${email})
    RETURNING *
  `
  return (result as any[])[0]
}

// Client Inquiries
export async function getClientInquiries(status?: string) {
  const sql = ensureDb()
  if (status) {
    const result = await sql`
      SELECT * FROM client_inquiries 
      WHERE status = ${status}
      ORDER BY created_at DESC
    `
    return result
  }

  const result = await sql`
    SELECT * FROM client_inquiries 
    ORDER BY created_at DESC
  `
  return result
}

export async function getClientInquiryById(id: number) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM client_inquiries 
    WHERE id = ${id}
  `
  return (result as any[])[0]
}

export async function createClientInquiry(
  name: string,
  email: string,
  phone: string,
  projectType: string,
  message: string
) {
  const sql = ensureDb()
  const result = await sql`
    INSERT INTO client_inquiries (name, email, phone, project_type, message)
    VALUES (${name}, ${email}, ${phone}, ${projectType}, ${message})
    RETURNING *
  `
  return (result as any[])[0]
}

export async function updateInquiryStatus(id: number, status: string) {
  const sql = ensureDb()
  const result = await sql`
    UPDATE client_inquiries 
    SET status = ${status}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING *
  `
  return (result as any[])[0]
}

// Blog Articles
export async function getBlogArticles(publishedOnly: boolean = true) {
  const sql = ensureDb()
  if (publishedOnly) {
    const result = await sql`
      SELECT * FROM blog_articles 
      WHERE published = true
      ORDER BY published_at DESC
    `
    return result
  }

  const result = await sql`
    SELECT * FROM blog_articles 
    ORDER BY created_at DESC
  `
  return result
}

export async function getBlogArticleBySlug(slug: string) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM blog_articles 
    WHERE slug = ${slug} AND published = true
  `
  return (result as any[])[0]
}

export async function getBlogArticleById(id: number) {
  const sql = ensureDb()
  const result = await sql`
    SELECT * FROM blog_articles 
    WHERE id = ${id}
  `
  return (result as any[])[0]
}

export async function createBlogArticle(
  title: string,
  slug: string,
  category: string,
  content: string,
  excerpt: string,
  featuredImageUrl: string,
  author: string
) {
  const sql = ensureDb()
  const result = await sql`
    INSERT INTO blog_articles (title, slug, category, content, excerpt, featured_image_url, author)
    VALUES (${title}, ${slug}, ${category}, ${content}, ${excerpt}, ${featuredImageUrl}, ${author})
    RETURNING *
  `
  return (result as any[])[0]
}

export async function publishBlogArticle(id: number) {
  const sql = ensureDb()
  const result = await sql`
    UPDATE blog_articles 
    SET published = true, published_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING *
  `
  return (result as any[])[0]
}
