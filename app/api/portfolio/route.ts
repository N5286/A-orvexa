import { NextRequest, NextResponse } from 'next/server'
import { getPortfolioProjects, createPortfolioProject } from '@/lib/db'

export async function GET() {
  try {
    const projects = await getPortfolioProjects()
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching portfolio projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch portfolio projects' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, category, description, imageUrl } = body

    if (!title || !category) {
      return NextResponse.json(
        { error: 'Title and category are required' },
        { status: 400 }
      )
    }

    const project = await createPortfolioProject(title, category, description, imageUrl)
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error('Error creating portfolio project:', error)
    return NextResponse.json(
      { error: 'Failed to create portfolio project' },
      { status: 500 }
    )
  }
}
