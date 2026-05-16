import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Instagram access token is not configured' },
        { status: 500 }
      );
    }

    // Instagram Basic Display API endpoint
    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink,thumbnail_url&access_token=${accessToken}`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Instagram API error:', errorData);
      throw new Error(`Failed to fetch Instagram posts: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (!data.data || !Array.isArray(data.data)) {
      throw new Error('Invalid response format from Instagram API');
    }

    return NextResponse.json(data.data);
  } catch (error) {
    console.error('Error fetching Instagram posts:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch Instagram posts' },
      { status: 500 }
    );
  }
} 