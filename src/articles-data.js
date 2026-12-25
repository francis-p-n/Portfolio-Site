/* ============================================================
   ARTICLES — static content, no database.
   Add a new post by appending an object to the array below.
   Newest first is not required; the list is sorted by `date`.

   id          slug used for the article window (keep it URL-safe)
   date        ISO date, drives the sort order and the byline
   highlight   the one post featured at the top of the window
   url         the post on Medium, if it is there too
   summary     true when `body` is only an overview and the full text is at `url`
   body        markdown — parsed at open time
   ============================================================ */
export const ARTICLES = [
  {
    id: 'waiting-in-hope',
    title: 'Waiting in Hope',
    date: '2026-12-24',
    description: 'By the end of Christmas Day a quiet question creeps in: was that it? Hope has to be something that is still true on the third of February.',
    tags: ['Faith', 'Christmas'],
    img: '',
    url: 'https://medium.com/@francis.pn/waiting-in-hope-fe34a5e82f1a',
    summary: true,
    body: `Picture the end of Christmas Day. The wrapping paper is in a bag by the door, the relatives have gone home or gone quiet, and you're sitting with a plate of leftovers, scrolling through everyone else's photos. Then comes a thought most of us have and almost never say out loud: so, was that it?

I think a big part of the reason is what we've done to Christmas. Once a year we take the baby Jesus out of the box, say something kind about Him, and put Him back in January. A baby we visit once a year can't carry hope.

Abraham, Moses and David all died still waiting. Simeon took a child into his arms and his waiting ended. We live after that moment, so what exactly are we still waiting for, and where is He on the worst day of your year?`,
  },

  {
    id: 'gods-way-is-never-the-easy-way',
    title: 'God’s Way Is Never the Easy Way',
    date: '2026-12-18',
    description: 'Staying where we are rarely looks dramatic. It is usually very quiet, and it is easier than the step Christ is asking us to take.',
    tags: ['Faith', 'Discipleship'],
    img: '',
    url: 'https://medium.com/@francis.pn/gods-way-is-never-the-easy-way-c3514d544dd7',
    summary: true,
    body: `Say there's a really difficult exam in front of you. You can drop out, and the difficulty goes away immediately. Or you can study, knowing it won't be easy. Dropping out ends the struggle, but it also ends whatever you were struggling towards.

Faith is very much like this, and the staying put is usually quiet. I could be praying more, reading my Bible, joining a ministry. It's just easier to stay where I am.

But didn't Jesus say His yoke is easy and His burden is light? So why should following Him feel so hard, and why bother when it does?

My own answer goes back to the first time I spoke at a camp, when I very nearly asked someone else to take my session, and forward to Peter stepping out of the boat. He starts to sink, and most of us stop the story there. I don't think we should.`,
  },

  {
    id: 'reconciliation-must-lead-to-change',
    title: 'Reconciliation Must Lead to Change',
    date: '2026-12-11',
    description: 'Confession can quietly become a free card we play and forget. Forgiveness is real, but it was never meant to be the only thing that changes.',
    tags: ['Faith', 'Confession'],
    img: '',
    url: 'https://medium.com/@francis.pn/reconciliation-must-lead-to-change-13e409de312e',
    summary: true,
    highlight: true,
    body: `In Advent and Lent, Malaysian parishes fill up for penitential services, with twenty or thirty priests hearing confessions in a single evening. The queue moves, the words come out, and many of us walk away having said what we usually say.

Somewhere in that routine, a question gets easy to skip: is confession a place where something actually changes, or has it quietly become a free card we play and then ignore?

This one is for the people who go often and for the people who haven't been in years. You don't need any theology to follow it. And if you've ever fallen into the same sin again the week after, you'll want to read what I think that does and doesn't say about your confession, and what to do before, during and after you walk in.`,
  },

  {
    id: 'christian-holiness-love-of-neighbour',
    title: 'What Is Christian Holiness and Why Love of Neighbour Is the Proof',
    date: '2026-11-03',
    description: 'Holiness is not a private feeling or a correct set of beliefs but a love that has to go somewhere, and the people around us are where it shows.',
    tags: ['Faith', 'Christian Living'],
    img: '',
    url: 'https://medium.com/@francis.pn/what-is-christian-holiness-and-why-love-of-neighbour-is-the-proof-93a40b34bf42',
    summary: true,
    body: `In December 1983, a pope walked into a prison in Rome and sat down with the man who had tried to kill him.

At Auschwitz, a Franciscan friar offered to die in the starvation bunker so that a stranger with a family could live.

In 2015 in Libya, a man from Ghana looked at the twenty Egyptian Christians about to be killed beside him and said their God was his God.

None of them were writing theology. But all three answer a question most of us quietly get wrong: what does it actually mean to be holy?

We tend to file holiness under private prayer, right belief, or the feeling we get in church. I think that's only half of it, and the other half is the part that costs something. So what did these three have that we keep missing, and why does it come down to the people standing right next to us?`,
  },

  {
    id: 'is-liturgy-natural',
    title: 'Is Liturgy Natural?',
    date: '2026-11-18',
    description: 'Churches across languages and denominations keep landing on the same shape of worship. Is that just inheritance, or an order written into creation itself?',
    tags: ['Faith', 'Liturgy'],
    img: '',
    url: 'https://medium.com/@francis.pn/is-liturgy-natural-9c23d4921366',
    summary: true,
    body: `Walk into churches across different denominations and different languages, and something odd keeps happening. Without anyone coordinating it, they land on the same shape: you gather, you hear the Word, you come to the table, and you're sent out.

So where does that shape come from?

The easy answer is habit, something the early Church was already doing by 150 AD that everyone simply kept. But I wanted to chase a stranger possibility: that the shape isn't arbitrary at all, and that it echoes an order written into creation from the first page of Genesis.

That raises a problem of its own. The prophets had harsh words for worship that kept the form and lost the heart. So is saying the same words every week how faith deepens, or how it quietly dies?`,
  },

  {
    id: 'love-of-the-king-reciprocated',
    title: 'The Love of the King, Reciprocated',
    date: '2026-11-21',
    description: 'A King who loves first asks for love in return, and on Christ the King Sunday the Gospel says exactly where that love is supposed to land.',
    tags: ['Faith', 'Reflection'],
    img: '',
    url: 'https://medium.com/@francis.pn/the-love-of-the-king-reciprocated-ff4a13eef695',
    summary: true,
    body: `"Jesus is King" is one of those phrases that's easy to say without picturing anything. What kind of King, exactly? And what does His kingship ask of the people under it?

On Christ the King Sunday, the Gospel the Church reads isn't a coronation. It's the sheep and the goats, and a King who says that whatever you did for the least of these, you did for Him.

I wrote this one partly because of a moment I'm not proud of, a time I failed to give to someone poor, and what Matthew 25 had to say to me about it afterwards.

If He really is King of everyone, what does that make the person I chose not to help?`,
  },

  {
    id: 'before-you-speak',
    title: 'Before You Speak',
    date: '2026-08-03',
    description: 'Words carry the weight of life and death, and the pause before speaking is not hesitation but the discipline in which wisdom and grace are formed.',
    tags: ['Reflection', 'Faith'],
    img: '',
    body: `Words are powerful. One word from a bad boss can set your career back by years. One good recommendation can skyrocket your chances in anything. Words have the power to make or break someone's life.

"Death and life are in the power of the tongue," says King Solomon. He knew the weight of words. They can build someone up, or tear them down.

Careless words can damage people, even when it's unintended. They have consequences. A comment can spiral into harm. A joke can lead to someone's insecurity. Any off-hand remark can trickle down through the passage of time. Every word spoken bears weight to someone, even when we don't mean it.

This is where pausing before speaking becomes a necessity. We understand that the power of the tongue can cause death or life. Before you speak, choose whether you want to build someone up, or tear them down; speak life or speak death. This pause is where wisdom lies after all (cf. James 1:19). It widens the gap between careful thought and rash impulse.

There's a simple framework found in Ephesians 4:29 to guide us:
Are my words uplifting, kind, true, at the right time, and does it give grace? This framework guides us to speak life, to edify and encourage one another, even when feedback is necessary. It guides us to speak truth in love. To speak intentionally, especially when it matters.

**Reflection Question:**
Do I take the time to think before speaking?`,
  },

  {
    id: 'lost-in-translation',
    title: 'Lost in Translation',
    date: '2026-09-01',
    description: 'A congregation goes quiet when the Latin comes around, and the reason is not difficulty but comfort — and a comfort nobody questions is one nobody explains either.',
    tags: ['Reflection', 'Faith'],
    img: '',
    url: 'https://medium.com/@francis.pn/lost-in-translation-af1a7bf5ab51',
    body: `### A Reflection on Latin, and What We Traded It For

I was at a Mass a few weeks back where most of the Mass parts were sung in Latin, the Kyrie, the Gloria, the Sanctus, the Pater Noster, and most people just stopped singing when it came around. Not really out of reverence, more because they didn't know what to do with it. Even the choir was struggling through it, and it wasn't for lack of the words, they had it all up on the slide with the music and everything, I think it was that they were doing it because they had to and not because they wanted to, you could kind of hear that in it.

Rather, I don't think that's where the root of the friction is. **Latin isn't particularly hard in itself, it's more that people aren't always the most interested in getting out of their comfort zones.** English or Malay or Mandarin or whatever your language is, that's your comfort zone, and Latin was always going to sit outside of it. So when the Church said you don't have to use Latin anymore, a lot of people heard that as permission to just stay where they were comfortable, instead of a chance to keep reaching a bit further. **That's the actual issue underneath all of this, that we'd rather stay somewhere comfortable than step out of it for something bigger than ourselves.** That's how something gets lost over time, not in one big decision but in a bunch of small moments like that one, over and over, until nobody expects anyone to carry it anymore.

Most of us just assume Vatican II is the reason Latin disappeared, that's the story you pick up without really trying to, Latin was the old way, the Council modernised the Church out of it, and Malay or English or Mandarin took over because that's what renewal was supposed to look like. I believed some version of that too for a while.

But that's not actually what the document says. Sacrosanctum Concilium says pretty plainly that Latin is to be preserved in the Latin rite, and vernacular was allowed as something added on top, decided by local Church authority, not handed down as a replacement for it. It even says that where vernacular is used, people should still be able to say or sing the Latin parts that belong to them. Gregorian chant is given what the document calls pride of place.

So something got lost between what the Council actually asked for and the parish I was sitting in that Sunday.

Latin doesn't drift the way our living languages do, nobody's out there reshaping what it means day to day, the way English or Malay quietly shifts every decade. That stillness isn't magic and it's not a doctrine on its own, but it's mattered before. When the words of the Eucharistic Prayer got translated as "for all" instead of the more accurate "for many," that wasn't a small wording choice, it touched what the Church was actually saying about the scope of Christ's sacrifice. **A stable Latin text underneath all the translations guards against that kind of slow slippage.**

And Catholic is supposed to mean universal, that's meant to be something you can actually hear, not just something we say. A Mass in KL and a Mass in Rome are supposed to be recognisably the same rite. Every time the vernacular fully replaces the Latin Ordinary instead of sitting next to it, we lose a bit of that. In Malaysia especially, where one parish weekend runs through Malay, English, Mandarin and Tamil Masses, we're not even holding onto that unity within our own parish, let alone across the world.

I don't think it's really cowardice on our part though, even though I was tempted to call it that earlier on. Malaysia is genuinely a hard place to ask this of. Our languages don't share Latin's family the way French or Italian do, Tamil, Mandarin, Malay are all reaching a lot further just to meet Latin halfway than a European congregation ever had to. That friction is real, and I think it just makes the comfort zone thing worse, not separate from it. It's one thing to stay comfortable when the reach isn't that far, it's another thing entirely when the reach is this far and nobody's even told you why you'd bother.

But I think that same comfort zone is also what created the knowledge gap in the first place, and it's the kind of thing that just carries down the line without anyone really deciding it should. Say you grew up right after the Council, you've now got the option to just go with English, so you do. Your kids go to Sunday school not learning Latin, because you're not teaching it to them, why would you, it's not like you use it either. Then their kids come along and ask why Latin's even a thing, and nobody around them really knows how to answer that, because nobody in that whole chain ever stepped outside the comfort zone long enough to see what was out there and pass it down. It's not any one generation's fault exactly, it's just that **comfort doesn't need to explain itself, so it never does, and the gap just gets handed down along with everything else.** What's actually missing isn't willpower on its own, it's that nobody explained to our generation why the distance was worth closing in the first place, because nobody needed to while everyone stayed where it was easy. We inherited the silence during the Latin parts without inheriting the reason those parts were in Latin to begin with. And this doesn't fix itself in one jump either, it can't, it has to start early, actually catechizing kids on it, because if we don't they just grow up not knowing it was ever a thing to know. That's not disinterest on its own, it's a knowledge gap that comfort let grow, you can't expect someone to care about something they don't even know exists.

There's actually something in the numbers that backs this up. A survey of younger Latin Mass goers in the US found most of them weren't raised into it, only a small number had parents who led them there, most came to it on their own out of curiosity or reverence. Which tells me the younger generation isn't necessarily less interested in the older forms of the faith, if anything some of them are actively looking for it. Part of what's going on, I think, is just that same chain playing out, the generation who inherited Latin's decline, who grew up in the post-Council years without it, are the ones running things now, and it's hard to hand down an appetite for something you were never really given a reason to want yourself.

That's what I want to get at, not a call to drop Malay or English from the Mass, but a case for why the Ordinary, sung the way the Council actually asked for, is worth the effort of learning. Not because it's old, but because it's still ours whether we use it or not, part of a line running back through every Mass that's ever been said in the Latin rite, still holding the same words at the center of it.

**The meaning never changed, just the language. Maybe it's worth learning Latin again.**`,
  },

  /* TODO(Francis): these two were only ever descriptions in the old Supabase
     migration — no draft body was written. Paste the markdown into `body` and
     delete `draft: true` to publish them. */
  {
    id: 'preparation-execution',
    title: '80% Preparation, 20% Execution',
    date: '2026-08-03',
    description: 'Most people invert this ratio and call the resulting scramble talent; execution fails precisely where preparation was rationed, not where effort ran short.',
    tags: ['Craft'],
    img: '',
    draft: true,
    body: ``,
  },
  {
    id: 'pentecost-a-modern-reality',
    title: 'Pentecost: A Modern Reality',
    date: '2026-08-03',
    description: 'Pentecost is not an event the Church commemorates but one it still inhabits: the same Spirit commissioning ordinary people into work they did not choose.',
    tags: ['Faith'],
    img: '',
    draft: true,
    body: ``,
  },
];

/* Drafts never reach the UI — one place to enforce it. */
export const PUBLISHED = ARTICLES
  .filter(a => !a.draft && a.body.trim())
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
