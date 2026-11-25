/**
 * Blog posts, newest first. Each `body` is a list of simple content blocks
 * rendered by features/blog/BlogPost - no markdown dependency, matching how
 * the rest of the site hand-authors copy as data/JSX.
 *
 * Block shapes: { type: 'p', text }, { type: 'h2'|'h3', text },
 * { type: 'list', items }, { type: 'quote', text }.
 */
export const BLOG_POSTS = [
  {
    slug: 'sarvam-expectation-sovereignty',
    title: 'What we expected from Sarvam, and what true ‘sovereignty’ expects of us',
    excerpt:
      "#SarvamBacklash moved faster than the facts. A look at what Sovereign AI actually means, and why a national mission and a commercial business aren't the same thing.",
    author: 'Arvind Pani',
    authorRole: 'Co-founder & CEO, Coremantle',
    authorBio:
      "Arvind Pani is the Co-founder and CEO of Coremantle, building AI data infrastructure to make high-quality, multilingual data accessible to the world's AI ecosystem. A technology entrepreneur with 2 decades of experience in language technologies, he previously co-founded Reverie Language Technologies.",
    date: '2026-11-25',
    readMinutes: 12,
    body: [
      {
        type: 'p',
        text: '#SarvamBacklash has been one of the most discussed topics in Indian technology and AI circles over the past few days.',
      },
      { type: 'p', text: 'The majority of what has been said is critical, and some in support of Sarvam.' },
      {
        type: 'p',
        text: 'While there have been varied opinions, not all seem to be with the right understanding of how Sarvam is judged. Nor such opinions consider the practical challenges of running a business.',
      },
      {
        type: 'p',
        text: 'Much of what I have written here comes from my lived experience of building language technologies for India for 20+ years.',
      },
      {
        type: 'p',
        text: "I have seen how India's language technologies in the digital world have evolved, the challenges it continues to face, and the gap between technological ambition and what is required to deliver such outcomes.",
      },
      { type: 'p', text: 'So when #SarvamBacklash began trending, I felt the verdicts were arriving faster than the facts.' },
      {
        type: 'image',
        src: '/assets/blog/sarvam-expectation-sovereignty/linkedin-post-sarvam-fraud.png',
        alt: "LinkedIn post asking whether Sarvam AI is committing fraud by hosting Chinese AI models despite its Sovereign AI valuation and government GPU subsidy",
      },
      {
        type: 'p',
        text: 'Sarvam launched Token Factory, an inference platform that serves open-weight models from DeepSeek, Moonshot, Zhipu, and Alibaba, alongside its own Sarvam 105B model.',
      },
      {
        type: 'p',
        text: "Within days, a company once seen as the face of India's AI ambition found itself accused of reselling Chinese intelligence on taxpayer-funded GPUs.",
      },
      { type: 'p', text: 'This supposed fall from grace was striking, but perhaps not entirely unexpected.' },
      { type: 'p', text: 'Neither is it a fair view of Sarvam.' },
      { type: 'p', text: 'Here are my thoughts on these developments.' },

      { type: 'h2', text: 'Separating the record from the rumour' },
      { type: 'p', text: 'Let us start with what is on the record.' },
      {
        type: 'p',
        text: "Sarvam co-founder Pratyush Kumar has publicly stated that Token Factory operates on GPUs procured privately, and is therefore not running on taxpayer-funded infrastructure. In fact, Sarvam's access to government-provided GPUs had also ended in March 2026.",
      },
      { type: 'p', text: 'There are claims to the contrary.' },
      { type: 'p', text: 'But nobody outside the company can independently audit which workloads ran on which GPU clusters.' },
      { type: 'p', text: 'My intent is not to pass any judgement to convict or acquit anyone on that basis.' },
      { type: 'p', text: 'I would only ask that we stop treating an allegation as an established finding.' },
      {
        type: 'p',
        text: 'Once we set the speculation aside, a more interesting question remains: what exactly were we expecting Sarvam to build?',
      },
      { type: 'p', text: "Many of us wanted Sarvam to become India's OpenAI." },
      {
        type: 'p',
        text: 'There is disappointment that the company has built an inference business instead of focusing exclusively on developing an indigenous frontier model (Sovereign AI, many would say).',
      },
      { type: 'p', text: 'I understand that disappointment.' },
      { type: 'p', text: 'But I think we need to examine whether the expectation itself was ever reasonable.' },

      { type: 'h2', text: "What do we actually mean by 'Sovereign AI'?" },
      { type: 'p', text: 'The word sovereign is being used rather loosely in this conversation.' },
      { type: 'p', text: 'I think it is worth separating a few different ideas.' },
      {
        type: 'list',
        items: [
          'Technological sovereignty: Who owns the model, the data, the infrastructure and the intellectual property? Where does the technology reside? Can an external policy decision or geopolitical development suddenly restrict our access to it?',
          'Economic sovereignty: Can the company building this technology generate enough revenue, attract capital and compete globally to sustain its operations? Or will it remain dependent on government contracts and grants?',
          'Societal sovereignty: Does technology solve problems that matter to the people and businesses it is supposed to serve? Does it work across our languages, communities and real-world contexts?',
        ],
      },
      { type: 'p', text: 'These three dimensions do not automatically align.' },
      {
        type: 'p',
        text: "A model can be developed and hosted in India, with data remaining within the country's boundaries, and still depend on foreign foundational models or hardware.",
      },
      {
        type: 'p',
        text: 'A company can be commercially successful without building every layer of the technology stack itself.',
      },
      {
        type: 'p',
        text: 'And does a technically impressive model justify its utility without meaningfully improving the lives of the people it was meant to serve?',
      },
      {
        type: 'p',
        text: 'So, does Sarvam contribute to sovereignty if it offers access to open-weight models developed elsewhere?',
      },
      { type: 'p', text: 'I would say the answer depends on what part of sovereignty we are measuring.' },
      {
        type: 'p',
        text: 'If the objective is to ensure that Indian businesses can access and run models within infrastructure under their control, an inference platform (like Sarvam) can contribute to that objective.',
      },
      {
        type: 'p',
        text: 'If the objective is to own every layer, from foundational research and model weights to infrastructure, then inference alone is not enough.',
      },
      { type: 'p', text: 'These are different ambitions.' },
      { type: 'p', text: 'We should not confuse them.' },
      { type: 'p', text: 'Sovereignty is not a single product feature.' },
      { type: 'p', text: 'It is a capability that an ecosystem builds over time.' },

      { type: 'h2', text: 'A national mission and a commercial business are not the same thing' },
      { type: 'p', text: 'I learnt this distinction first hand during my previous venture, Reverie Language Technologies.' },
      {
        type: 'p',
        text: 'In 2016, we were working towards a larger goal: making Indian languages accessible on mobile devices.',
      },
      {
        type: 'p',
        text: 'At the time, language support across mobile manufacturers was inconsistent. Some devices supported certain Indian languages, others did not.',
      },
      { type: 'p', text: 'The solution could not be to keep convincing every manufacturer independently.' },
      { type: 'p', text: 'We worked with the industry and the government to push for a broader mandate.' },
      {
        type: 'p',
        text: "The objective was to ensure that mobile phones sold in India could display all 22 constitutionally recognised languages and support input in English, Hindi and the language of the region where the device was being sold.",
      },
      { type: 'p', text: 'It was the right thing to do.' },
      { type: 'p', text: 'It advanced language equality at a national level.' },
      {
        type: 'p',
        text: 'But it also meant that something we had built as a commercial offering became part of a broader public mandate. It ate into our revenue.',
      },
      { type: 'p', text: 'We understood that trade-off.' },
      { type: 'p', text: 'The larger mission mattered, and we were willing to contribute to it.' },
      {
        type: 'p',
        text: "But this brings me to a distinction that I believe we need to make when discussing India's AI ambitions.",
      },
      { type: 'p', text: 'A national mission and a commercial business are not the same thing.' },
      {
        type: 'image',
        src: '/assets/blog/sarvam-expectation-sovereignty/national-mission-commercial-company.png',
        alt: 'Diagram: National Mission and Commercial Company overlapping to create national impact through commercial sustainability',
      },
      { type: 'p', text: 'They can work together, but they operate with different objectives.' },

      { type: 'h3', text: 'UPI and PhonePe: how working together but operating with different objectives looks' },
      { type: 'p', text: 'Consider UPI and PhonePe.' },
      { type: 'p', text: 'UPI is a public digital infrastructure.' },
      { type: 'p', text: 'PhonePe is a commercial business built on top of that infrastructure.' },
      {
        type: 'p',
        text: 'One creates the rails; the other builds products and services that people use. Both are important, but they are not expected to operate in the same way.',
      },
      { type: 'p', text: 'The same distinction matters in AI.' },
      {
        type: 'list',
        items: [
          'A national mission should focus on building capabilities that the country needs: research, infrastructure, datasets, language resources and access to compute.',
          'A commercial company, meanwhile, has to build products, find customers, generate revenue and eventually deliver returns to its investors.',
        ],
      },
      { type: 'p', text: 'The two can complement each other.' },
      {
        type: 'p',
        text: 'But expecting one organisation to fulfil both roles without acknowledging the tension between them is unrealistic.',
      },
      {
        type: 'p',
        text: "There is another challenge here if a business were to rely entirely on government-backed projects for its sustenance: the way government procurement works.",
      },
      {
        type: 'p',
        text: 'Majority of the government tenders follow the L1 principle, where the lowest bidder wins, provided the bid meets the prescribed requirements.',
      },
      { type: 'p', text: 'That may be appropriate for many procurement categories.' },
      {
        type: 'p',
        text: 'But when we are talking about advanced AI research and infrastructure, we have to ask whether the lowest bid will necessarily deliver the best quality.',
      },
      { type: 'p', text: 'Building frontier AI is not the same as procuring a standard technology service.' },
      {
        type: 'p',
        text: 'It requires long-term investment, continuous experimentation and the freedom to pursue research directions that may not produce immediate results.',
      },
      { type: 'p', text: 'Which requires Capital.' },

      { type: 'h2', text: 'And the capital required is enormous' },
      {
        type: 'p',
        text: 'In March 2026, OpenAI announced a funding round involving $122 billion in committed capital.',
      },
      {
        type: 'p',
        text: 'Sarvam, meanwhile, has raised approximately $350 million in disclosed private funding across its funding rounds and subsequent investment. It has also received compute support valued at ₹246.72 crore under the IndiaAI Mission.',
      },
      { type: 'p', text: 'The difference in the scale of available capital is still striking.' },
      {
        type: 'p',
        text: "OpenAI's latest funding commitment alone is roughly 350 times Sarvam's cumulative disclosed private funding.",
      },
      {
        type: 'p',
        text: 'Now consider what it actually takes to build a frontier model capable of competing with organisations such as OpenAI and Anthropic.',
      },
      { type: 'p', text: 'It is not simply about buying GPUs and running one large training exercise.' },
      { type: 'p', text: 'It requires:' },
      {
        type: 'list',
        items: [
          'Sustained access to enormous computing capacity',
          'The ability to attract and retain some of the best research and engineering talent',
          'Continuous investment in data, infrastructure and experimentation.',
        ],
      },
      { type: 'p', text: 'And experimentation means accepting failure.' },
      {
        type: 'p',
        text: 'Some approaches will have to be abandoned, and others will need to be tried repeatedly. This is why frontier AI development needs not just large amounts of capital, but a sustained supply of capital over several years.',
      },
      { type: 'p', text: 'This is not to say that we should lower our ambitions as a country.' },
      { type: 'p', text: 'We should absolutely aspire to build indigenous frontier models.' },
      {
        type: 'p',
        text: 'But we also have to ask what financial and institutional environment we are creating for the organisations expected to build them.',
      },
      {
        type: 'list',
        items: [
          'Can a company compete with organisations that have access to hundreds of billions of dollars in capital while depending primarily on a limited national mission allocation?',
          'Can it attract the best talent, experiment freely, absorb failures and keep investing in research while simultaneously being expected to deliver immediate commercial returns?',
        ],
      },
      { type: 'p', text: 'They are questions about the resources and conditions required to succeed.' },
      { type: 'p', text: 'We have to be realistic and pragmatic about that gap.' },
      {
        type: 'p',
        text: 'And the point is not that public funding should replace private investment, or that commercial companies should be exempt from accountability.',
      },
      {
        type: 'p',
        text: 'It is that we need to understand what we are asking each institution to do, and give it the right conditions to succeed.',
      },
      {
        type: 'p',
        text: "Perhaps the answer, then, is not to measure India's AI ambition against the scale or playbook of Silicon Valley.",
      },
      {
        type: 'p',
        text: 'It is, in fact, to ask what kind of AI ecosystem India actually needs to build, and where it can create an advantage of its own.',
      },

      { type: 'h2', text: 'India does not necessarily have to follow the exact playbook of Silicon Valley' },
      { type: 'p', text: "I don't believe India's AI future should be measured by how closely we replicate the American model." },
      {
        type: 'p',
        text: 'We have a tendency to look at the most visible global success stories and assume that the same path is the only path to success.',
      },
      { type: 'p', text: 'But why should it be?' },
      {
        type: 'p',
        text: 'The evolution of the automobile industry in India is a good example of understanding country-specific needs.',
      },
      { type: 'p', text: 'Not every country needs to build premium cars like a BMW or a Mercedes to develop a strong automobile industry.' },
      {
        type: 'p',
        text: "Tata, Mahindra, Maruti and Hyundai built products for a different market, at a different price point, with a different understanding of what customers needed. That is what India needed and that is what the majority of India was willing to pay for.",
      },
      { type: 'p', text: 'Innovating and building for that demand is not a lesser form of innovation. It is pragmatism.' },
      {
        type: 'p',
        text: 'Similarly, DeepSeek demonstrated that there can be alternative approaches to building capable AI systems.',
      },
      { type: 'p', text: 'There is more than one way to create meaningful technological capability.' },
      { type: 'p', text: 'We also need to be honest about the problems we need to prioritize to solve.' },
      {
        type: 'p',
        text: "While sending humans to Mars is an extraordinary technological ambition, if a country still needs to provide reliable infrastructure, healthcare, and education, those obviously take precedence over chasing a Mars mission with a singular focus at the expense of understanding the context of what the country needs - more so if there is a choice to be made for funds allocation.",
      },
      { type: 'p', text: 'The same applies to AI.' },
      { type: 'p', text: 'We can aspire to build frontier models.' },
      { type: 'p', text: 'We should.' },
      {
        type: 'p',
        text: 'But we must also build smaller, specialised models that solve specific problems reliably, economically and within environments that organisations can control.',
      },
      {
        type: 'p',
        text: 'An enterprise that trains a small model on its own data, deploys it within its premises and keeps its information ring-fenced may have achieved a meaningful form of sovereignty.',
      },
      { type: 'p', text: 'It does not need to build a giant language model to make that claim.' },
      { type: 'p', text: 'Why should sovereignty always have to mean an LLM?' },

      { type: 'h2', text: "India's research needs to reach the real world" },
      { type: 'p', text: 'India has no shortage of capable researchers or institutions.' },
      {
        type: 'p',
        text: 'We have IITs, IISc, C-DAC, CIIL, and several other organisations working on important areas of language and technology research.',
      },
      { type: 'p', text: 'The question to ask is what happens after the research.' },
      {
        type: 'image',
        src: '/assets/blog/sarvam-expectation-sovereignty/research-to-real-world-impact.png',
        alt: 'Diagram: Research & Innovation leads through products, industry solutions and reusable capabilities to real-world impact',
        wide: true,
      },
      {
        type: 'p',
        text: 'Publishing papers and conducting launches are important parts of research. But they cannot be the only measures of success.',
      },
      { type: 'p', text: 'Take cancer research as an example.' },
      {
        type: 'p',
        text: 'The real impact of cancer research lies in whether research is helping detect cancer earlier, improving treatment outcomes or reducing the progression of the disease.',
      },
      { type: 'p', text: 'These are meaningful indicators of whether the research is making a difference.' },
      { type: 'p', text: 'We need similar clarity in technology research.' },
      {
        type: 'list',
        items: [
          'Who is the end beneficiary?',
          'What problem are we trying to solve?',
          'How will we measure whether the work has succeeded?',
        ],
      },
      {
        type: 'p',
        text: 'Research institutions should have the freedom and funding to pursue foundational work.',
      },
      { type: 'p', text: 'But there should also be a pathway for that work to reach industry and society.' },
      { type: 'p', text: 'Grants should be designed with a clear understanding of the outcomes they are intended to enable.' },
      { type: 'p', text: 'There is an important distinction here.' },
      {
        type: 'p',
        text: 'Institutions working on mission-critical programmes, such as ISRO, operate in an environment where outcomes are non-negotiable.',
      },
      { type: 'p', text: 'A rocket cannot simply be launched as an activity. It has to work.' },
      {
        type: 'p',
        text: 'We need to build stronger bridges between research and real-world outcomes across the rest of our technology ecosystem too.',
      },

      { type: 'h2', text: 'What should India actually build?' },
      { type: 'p', text: 'I see three broad layers that need sustained attention.' },
      {
        type: 'image',
        src: '/assets/blog/sarvam-expectation-sovereignty/what-india-should-build.png',
        alt: 'Diagram: What should India actually build - layers of Data, Model intelligence and Applications',
      },
      { type: 'h3', text: '1. Data' },
      {
        type: 'p',
        text: 'High-quality, representative, domain-specific and language-specific data is the foundation. Without it, even capable models will struggle to perform reliably in the contexts where people need them.',
      },
      { type: 'h3', text: '2. Model intelligence' },
      {
        type: 'p',
        text: 'We need foundational models, but we also need smaller models trained for specific domains, languages and tasks. The objective should be to build the right intelligence for the problem, not simply the largest model we can announce.',
      },
      { type: 'h3', text: '3. Applications' },
      { type: 'p', text: 'This is where technology meets everyday life.' },
      { type: 'p', text: 'Consider a simple example.' },
      {
        type: 'p',
        text: 'Even today, someone who wants to write an essay in Odia may have to write it in a notebook and take it to a desktop publishing operator to get it typed and formatted.',
      },
      {
        type: 'p',
        text: 'We have made progress in speech-to-text and text-to-speech, but there are many basic language tasks that remain unnecessarily difficult.',
      },
      {
        type: 'p',
        text: 'Can technology make that person independent? Can they write, edit, publish and access information in their own language without needing an intermediary?',
      },
      { type: 'p', text: 'That is the kind of outcome we should be measuring.' },
      {
        type: 'p',
        text: 'The objective is not merely to demonstrate that an AI model understands an Indian language. It is to make technology genuinely usable in that language.',
      },

      { type: 'h2', text: 'Commercial sustainability is not the enemy of a national mission' },
      { type: 'p', text: 'I want to return to where I started: the difference between a mission and a business.' },
      { type: 'p', text: 'There is a reason companies have dedicated CSR programmes.' },
      { type: 'p', text: 'They can invest in social initiatives because their core businesses generate profits.' },
      {
        type: 'p',
        text: 'If a company cannot sustain itself, it cannot keep funding work that may not have an immediate commercial return.',
      },
      { type: 'p', text: 'If we cannot put food on the table for ourselves first, where is the opportunity to feed someone else?' },
      { type: 'p', text: 'Commercial sustainability creates the capacity to pursue a larger purpose.' },
      {
        type: 'p',
        text: 'It does not automatically guarantee the right intention, but without it, that purpose can become difficult to sustain.',
      },
      { type: 'p', text: 'This is not an argument for putting commercial interests above national interests.' },
      { type: 'p', text: 'It is an argument for being honest about what each institution and company is designed to do.' },
      {
        type: 'p',
        text: 'India needs public infrastructure, foundational research, commercially viable technology companies and applications that solve real problems.',
      },
      {
        type: 'p',
        text: 'These are complementary parts of the same ecosystem. We should not expect one organisation to do everything.',
      },
      {
        type: 'quote',
        text: "The real measure of India's sovereign AI ambition should not be whether we build another OpenAI. It should be whether we build the capability to own, operate and improve the technology we depend on, and whether that technology solves problems that matter to our people.",
      },
      { type: 'p', text: 'That is a much harder ambition.' },
      { type: 'p', text: 'And a much more meaningful one.' },
    ],
  },
];

export const getBlogPost = slug => BLOG_POSTS.find(post => post.slug === slug);
