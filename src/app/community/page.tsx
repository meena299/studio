import Image from 'next/image';
import { communityPosts } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MessageSquare, Search, MessageCircle, Eye } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-8">
        <MessageSquare className="mx-auto h-12 w-12 text-primary mb-2" />
        <h1 className="text-3xl font-bold tracking-tight font-headline">Community Forum</h1>
        <p className="text-muted-foreground mt-1">
          Connect, share, and learn with other freshers.
        </p>
      </header>

      <div className="mb-8 flex gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search topics and discussions..." className="pl-10 text-base" />
        </div>
      </div>

      <div className="space-y-6">
        {communityPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <Image
                  src={post.avatarUrl}
                  alt={post.author}
                  width={40}
                  height={40}
                  className="rounded-full"
                  data-ai-hint="profile picture"
                />
                <div className="flex-grow">
                  <CardTitle className="text-lg font-headline hover:text-primary transition-colors cursor-pointer">{post.title}</CardTitle>
                  <CardDescription>
                    by {post.author} • {post.postedDate}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-2">{post.content}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    #{tag}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MessageCircle className="h-4 w-4" /> {post.replies}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" /> {post.views}
                </div>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
