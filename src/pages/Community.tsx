import { MessageCircle, Sprout, ThumbsUp, Share2, MapPin, Users } from 'lucide-react';

const posts = [
  {
    author: 'Sarah Green',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    content: 'Just finished planting 20 trees with the local community! Amazing turnout today. The little grove is already taking shape.',
    likes: 45,
    comments: 12,
    image: 'https://images.unsplash.com/photo-1576085898323-218337e3e43c?auto=format&fit=crop&q=80&w=1000',
    location: 'Central Park',
    time: 'Shared today',
    topic: 'Planting wins',
  },
  {
    author: 'Mike Rivers',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    content: 'Check out my new composting setup! Happy to share tips with fellow gardeners. A small bin is all you need to get started.',
    likes: 32,
    comments: 8,
    image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&q=80&w=1000',
    location: 'Riverside neighborhood',
    time: 'Shared yesterday',
    topic: 'Garden advice',
  },
];

export default function Community() {
  return (
    <div className="min-h-[60vh] bg-gray-50">
      <section className="bg-gradient-to-br from-green-800 to-green-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium text-green-50">
                <Users className="h-4 w-4" aria-hidden="true" /> Neighbors growing together
              </p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Community</h1>
              <p className="mt-4 text-lg leading-8 text-green-50/90">
                Swap ideas, share the little wins, and get inspired by the good things happening in local gardens.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-64">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-2xl font-bold">2</p>
                <p className="mt-1 text-sm text-green-50/80">community stories</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-2xl font-bold">1</p>
                <p className="mt-1 text-sm text-green-50/80">shared purpose</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8 lg:py-14">
        <main>
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">From the neighborhood</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">Community stories</h2>
          </div>
          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.author} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img src={post.avatar} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-green-100" />
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-gray-900">{post.author}</h3>
                        <p className="mt-0.5 text-sm text-gray-500">{post.time}</p>
                      </div>
                    </div>
                    <span className="hidden rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800 sm:inline-flex">{post.topic}</span>
                  </div>
                  <p className="mt-5 leading-7 text-gray-700">{post.content}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin className="h-4 w-4 text-green-700" />{post.location}
                  </p>
                </div>
                <img src={post.image} alt="A community gardening moment" className="max-h-[420px] w-full object-cover" />
                <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 px-5 py-3 text-sm text-gray-600 sm:px-6">
                  <button type="button" aria-label={`Like ${post.author}'s post`} className="inline-flex items-center gap-2 rounded-md px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
                    <ThumbsUp className="h-4 w-4" />{post.likes}
                  </button>
                  <button type="button" aria-label={`View ${post.comments} comments`} className="inline-flex items-center gap-2 rounded-md px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
                    <MessageCircle className="h-4 w-4" />{post.comments} comments
                  </button>
                  <button type="button" aria-label={`Share ${post.author}'s post`} className="ml-auto inline-flex items-center gap-2 rounded-md px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
                    <Share2 className="h-4 w-4" />Share
                  </button>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <span className="inline-flex rounded-lg bg-green-100 p-3 text-green-800"><Sprout className="h-5 w-5" /></span>
            <h2 className="mt-4 text-lg font-bold text-gray-900">Good things grow when shared</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Have a helpful tip, a progress photo, or a question for other growers? This is your space to start the conversation.
            </p>
          </section>
          <section className="rounded-2xl bg-lime-100/70 p-6">
            <h2 className="font-bold text-green-950">Community basics</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-green-900/80">
              <li>Be kind and welcoming to new growers.</li>
              <li>Share practical, experience-based advice.</li>
              <li>Celebrate progress at every scale.</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
