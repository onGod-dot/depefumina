'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

// Add Instagram embed type declarations
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption: string;
}

interface InstagramEmbedProps {
  postUrl: string;
}

export default function InstagramEmbed({ postUrl }: InstagramEmbedProps) {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstagramPosts = async () => {
      try {
        // Note: You'll need to set up an Instagram Basic Display API or Graph API
        // and get an access token to make this work
        const response = await fetch(`/api/instagram`);
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching Instagram posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstagramPosts();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-[540px] min-w-[326px] flex items-center justify-center p-4">
        <p className="text-gray-500">Loading Instagram content...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[540px] min-w-[326px]">
      <div className="grid grid-cols-1 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="relative aspect-square">
            <Image
              src={post.media_url}
              alt={post.caption || 'Instagram post'}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 540px) 100vw, 540px"
            />
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
} 