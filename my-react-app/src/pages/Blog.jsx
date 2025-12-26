import React, { useState } from 'react';

const Blog = () => {
  // 1. Data defined inside to ensure it's always accessible
  const blogPosts = [
    {
      id: 1,
      title: "The Science of Journaling",
      category: "Mental Health",
      date: "Dec 20, 2025",
      excerpt: "Discover how just 15 minutes of expressive writing can lower cortisol levels.",
      content: `Journaling is a tool for emotional regulation. Research shows that labeling emotions reduces amygdala activity, the brain's emotional center.

Regularly writing about daily events and associated feelings helps organize thoughts and provides perspective. Over time, this practice strengthens emotional awareness and makes big feelings easier to manage.

Practical tip: try a 10-minute free-write focusing on one feeling. Name it, trace what triggered it, and note one small action to respond differently next time.`
    },
    {
      id: 2,
      title: "CBT Techniques for Anxiety",
      category: "Therapy",
      date: "Dec 18, 2025",
      excerpt: "Learn the 'ABCD' method of Cognitive Behavioral Therapy.",
      content: `CBT helps you identify the connection between thoughts, feelings, and behaviors. The ABCD method allows you to pause and challenge intrusive thoughts.

The steps: 
(A) notice the activating event, 
(B) identify your beliefs about it, 
(C) note the consequences (emotions/behaviors),
(D) dispute unhelpful beliefs with evidence.

Example exercise: when you notice anxious predictions, write down one piece of evidence that contradicts the worst-case scenario.`
    },
    {
      id: 3,
      title: "Mindfulness Practices for Busy People",
      category: "Wellness",
      date: "Dec 15, 2025",
      excerpt: "Short, practical mindfulness exercises you can do during a workday.",
      content: `Mindfulness doesn't require long retreats — small, consistent moments of attention can reduce stress and improve focus.

Try these short practices:

- 5-minute breath break: sit comfortably, follow the breath for five minutes, and return to work with greater clarity.
- Mindful walking: take a 2–3 minute walk noticing sensations in your feet and surroundings.
- Two-minute body scan: quickly check in from head to toe and release tension where you find it.

Practical tip: schedule one tiny practice into your calendar (e.g., mid-afternoon) for two weeks and notice any shifts in reactivity or productivity.`
    },
    {
      id: 4,
      title: "Sleep Hygiene and Mental Health",
      category: "Sleep",
      date: "Dec 12, 2025",
      excerpt: "How routines and environment shape restorative sleep and mood.",
      content: `Good sleep supports emotional regulation, memory consolidation, and resilience.

Key behaviors that improve sleep:

- Consistent schedule: go to bed and wake up within a 30–60 minute window each day.
- Wind-down routine: dim lights, avoid stimulating screens 60 minutes before bed, and choose a calming activity.
- Environment: keep the bedroom cool, dark, and quiet; reserve the bed for sleep and intimacy only.

Practical checklist: limit caffeine after early afternoon, finish heavy meals 2–3 hours before bedtime, and keep a short pre-bed ritual to signal your body it's time to rest.`
    },
    {
      id: 5,
      title: "Coping with Grief: A Gentle Guide",
      category: "Support",
      date: "Dec 10, 2025",
      excerpt: "Practical supportive steps for navigating loss and rebuilding routines.",
      content: `Grief is a personal and nonlinear experience. There's no "right" timeline, but some gentle practices can help you stay grounded.

Supportive steps:

- Allow feelings: give yourself permission to feel sadness, anger, or numbness without judgment.
- Create small rituals: lighting a candle, writing a letter, or holding a short remembrance can provide meaning.
- Rebuild routines: tiny daily tasks (short walks, simple breakfasts) help restore a sense of safety.

When to seek extra help: if grief overwhelms daily functioning for weeks or you have thoughts of harming yourself, reach out to a trusted professional or crisis resources.`
    },
    {
      id: 6,
      title: "Nutrition and Mood: What the Research Says",
      category: "Lifestyle",
      date: "Dec 8, 2025",
      excerpt: "Explore the gut–brain link and simple dietary habits that support mental health.",
      content: `What we eat affects our brain. The gut–brain connection means diet can influence mood, energy, and sleep.

Helpful nutritional habits:

- Include omega-3 sources (fatty fish, flax, walnuts) to support brain function.
- Prioritize fiber and whole foods to feed beneficial gut bacteria.
- Add fermented foods (yogurt, kefir, sauerkraut) for microbial diversity.

Small changes matter: try adding a serving of vegetables to one meal, swapping a sugary snack for nuts, or including a fatty-fish meal once a week. Over time, these shifts support clearer thinking and steadier mood.`
    }
  ];

  const [activePost, setActivePost] = useState(null);

  // 2. Return the view
  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-12 bg-slate-50 min-h-screen">
      {activePost ? (
        <div className="bg-white p-10 rounded-[3rem] shadow-sm animate-fadeIn">
          <button 
            onClick={() => setActivePost(null)} 
            className="text-teal-600 font-bold mb-6 hover:underline"
          >
            ← Back to Articles
          </button>
          <span className="text-teal-500 font-bold text-xs uppercase tracking-widest">{activePost.category}</span>
          <h1 className="text-4xl font-black text-teal-900 mt-2 mb-2">{activePost.title}</h1>
          <div className="text-sm text-slate-500 mb-6">{activePost.date}</div>
          <ul className="list-disc pl-6 text-slate-700 leading-relaxed text-lg">
            {activePost.content.split('\n\n').map((point, idx) => (
              <li key={idx} className="mb-3">{point}</li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <header className="text-center py-10">
            <h1 className="text-4xl md:text-5xl font-black text-teal-900">Education & Wellness</h1>
            <p className="text-slate-600 mt-4">Insights from our certified mental health experts.</p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-teal-50 hover:shadow-lg transition-all">
                <span className="bg-teal-50 text-teal-600 px-3 py-1 rounded-full text-xs font-bold">{post.category}</span>
                <h3 className="text-2xl font-bold text-teal-900 mt-4">{post.title}</h3>
                <p className="text-slate-600 my-4 text-sm leading-relaxed">{post.excerpt}</p>
                <button 
                  onClick={() => setActivePost(post)}
                  className="text-teal-700 font-bold border-b-2 border-teal-700 pb-1 hover:text-teal-900"
                >
                  Read Article
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Blog;