import { NextRequest, NextResponse } from 'next/server'
import { getBlogArticles, createBlogArticle, publishBlogArticle } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const publishedOnly = searchParams.get('published') !== 'false'

    const articles = await getBlogArticles(publishedOnly)
    return NextResponse.json(articles)
  } catch (error) {
    console.error('Error fetching blog articles:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blog articles' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, slug, category, content, excerpt, featuredImageUrl, author } = body

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: 'Title, slug, and content are required' },
        { status: 400 }
      )
    }

    const article = await createBlogArticle(
      title,
      slug,
      category,
      content,
      excerpt,
      featuredImageUrl,
      author
    )
    return NextResponse.json(article, { status: 201 })
  } catch (error) {
    console.error('Error creating blog article:', error)
    return NextResponse.json(
      { error: 'Failed to create blog article' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id } = body

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      )
    }

    const article = await publishBlogArticle(id)
    return NextResponse.json(article)
  } catch (error) {
    console.error('Error publishing blog article:', error)
    return NextResponse.json(
      { error: 'Failed to publish blog article' },
      { status: 500 }
    )
  }
}
