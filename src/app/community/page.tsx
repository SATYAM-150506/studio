import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, UserPlus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const posts = [
    {
        author: 'Ravi Kumar',
        handle: 'ravifarms',
        avatar: 'https://placehold.co/40x40.png',
        content: 'Just harvested my first batch of organic tomatoes! The yield is fantastic this season. Any tips for storage?',
        likes: 15,
        comments: 4,
    },
    {
        author: 'Sunita Devi',
        handle: 'sunitagrows',
        avatar: 'https://placehold.co/40x40.png',
        content: 'Facing some issues with pests on my brinjal crop. Has anyone tried using neem oil solution? Does it work?',
        likes: 8,
        comments: 12,
    },
    {
        author: 'Anil Patel',
        handle: 'patelFarming',
        avatar: 'https://placehold.co/40x40.png',
        content: 'Looking for a reliable seed supplier in the Pune district. Any recommendations would be greatly appreciated!',
        likes: 22,
        comments: 6,
    }
]

export default function CommunityPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold font-headline">Farming Community Forum</h1>
                <p className="text-muted-foreground mt-2">
                    Connect with fellow farmers, ask questions, and share your knowledge.
                </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8 items-start">
                <main className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Create a new post</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4">
                               <Textarea placeholder="What's on your mind, farmer?" rows={4}/>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="ml-auto">Post</Button>
                        </CardFooter>
                    </Card>

                    <div className="space-y-6">
                       {posts.map((post, i) => (
                           <Card key={i}>
                               <CardHeader className="flex flex-row items-center gap-3">
                                   <Avatar>
                                       <AvatarImage src={post.avatar} alt={post.author} />
                                       <AvatarFallback>{post.author.substring(0,2)}</AvatarFallback>
                                   </Avatar>
                                   <div>
                                       <p className="font-semibold">{post.author}</p>
                                       <p className="text-sm text-muted-foreground">@{post.handle}</p>
                                   </div>
                               </CardHeader>
                               <CardContent>
                                   <p className="text-muted-foreground">{post.content}</p>
                               </CardContent>
                               <CardFooter className="flex gap-4">
                                   <Button variant="ghost" size="sm" className="flex items-center gap-1">
                                       <ThumbsUp className="w-4 h-4"/> {post.likes}
                                   </Button>
                                   <Button variant="ghost" size="sm" className="flex items-center gap-1">
                                       <MessageSquare className="w-4 h-4"/> {post.comments}
                                   </Button>
                                   <Button variant="ghost" size="sm" className="flex items-center gap-1 ml-auto">
                                       <UserPlus className="w-4 h-4"/> Follow
                                   </Button>
                               </CardFooter>
                           </Card>
                       ))}
                    </div>
                </main>
                <aside className="space-y-6 sticky top-20">
                    <Card>
                        <CardHeader>
                           <CardTitle>Top Contributors</CardTitle>
                        </CardHeader>
                         <CardContent className="space-y-4">
                            {posts.map((post, i) => (
                                <div key={i} className="flex items-center gap-3">
                                   <Avatar>
                                       <AvatarImage src={post.avatar} alt={post.author} />
                                       <AvatarFallback>{post.author.substring(0,2)}</AvatarFallback>
                                   </Avatar>
                                   <div>
                                       <p className="font-semibold">{post.author}</p>
                                       <p className="text-sm text-muted-foreground">@{post.handle}</p>
                                   </div>
                                   <Button size="sm" className="ml-auto">Follow</Button>
                                </div>
                            ))}
                         </CardContent>
                    </Card>
                </aside>
            </div>
        </div>
    )
}
