import { projectPath } from '@/constants/routes'
import type { TestimonialsContent } from '../types'

export const TESTIMONIALS: TestimonialsContent = {
  title: { lead: 'I’ll Let the', plain: 'Work', accent: 'Talk' },
  subtitle: 'Client Testimonial',
  intro:
    'A collection of honest feedback from clients and collaborators, sharing their experience of working with me, my approach, and the impact of the work we created together.',
  clientsGroup: {
    title: 'Testimonials',
    description: 'Real words from the people I’ve worked with reflecting on the process, collaboration, and results behind the work.',
  },
  clients: [
    {
      id: 'dream-cups',
      index: '01',
      title: 'Dream Cups, Norway',
      role: 'UX Research & Brand Strategy Consultant (Freelance)',
      accent: 'lime',
      rating: 5,
      quotes: [
        {
          text: 'Even though we are based in different countries and all our communication is digital, the collaboration has been smooth and professional. She communicates well, listens carefully, and makes the process easy.',
        },
        {
          text: 'She is creative, detail-oriented, and puts a lot of thought into every design. Her work reflects both the ideas I give her and the overall identity of my business.',
        },
        {
          text: 'I especially appreciate is that she does not simply follow instructions. She takes the time to understand what I am trying to achieve and often understands the direction I want even when I do not explain every detail perfectly.',
        },
      ],
      link: { label: 'Client testimonial', to: `${projectPath('dream-cups')}#brand-testimonials` },
    },
    {
      id: 'mt',
      index: '02',
      title: 'Mother Teresa Educational Service',
      role: 'Visual Communication Designer (Freelance)',
      accent: 'ember',
      rating: 5,
      quotes: [
        {
          text: 'Working with Valentine really helped us get clear on how we present ourselves visually. She made things feel simple and easy to understand, and the posters she created gave our brand a more consistent, polished look.',
          author: { name: 'Fergio', org: 'MT Educational Consultancy' },
        },
        {
          text: 'Valentine really got what we were trying to do and turned it into visuals that are clear, engaging, and easy to connect with. She guided the creative process so well and paid attention to every little detail, which made it much easier for us to present our services with confidence and consistency.',
          author: { name: 'Fergio', org: 'MT Educational Consultancy' },
        },
      ],
    },
    {
      id: 'aryan',
      index: '03',
      title: 'Aryan Dry Fruits',
      role: 'Packaging & Brand Designer (Freelance)',
      accent: 'lavender',
      rating: 4,
      quotes: [
        {
          text: 'I really liked how the final packaging turned out. The design feels simple, premium, and much more professional than what we had before.',
          author: { name: 'Anand', org: 'Aryan Dry Fruits' },
        },
        {
          text: 'The packaging came out really well. It feels much cleaner and more premium now, and honestly, it makes the products stand out a lot more.',
          author: { name: 'Anand', org: 'Aryan Dry Fruits' },
        },
      ],
    },
  ],
  gigsGroup: { title: 'Feedbacks from other small freelancing Gigs' },
  gigs: [
    {
      id: 'event-organizer',
      title: 'Event Organizer',
      rating: 5,
      quote:
        'The posters made a huge difference in how we presented our event. The designs were clean, eye-catching, and actually matched the vibe we wanted. The guidance on what to highlight and how to present it made the whole promotion feel much more put together.',
      author: { name: 'Vinod' },
    },
    {
      id: 'student-project',
      title: 'Student Project',
      rating: 5,
      quote:
        'We had the idea, but we weren’t really sure how to present it visually. The poster design brought everything together and made the project look much more professional. The suggestions on branding and presentation were honestly just as helpful as the design itself.',
      author: { name: 'Bharathi' },
    },
    {
      id: 'event-team',
      title: 'Event Team',
      rating: 5,
      quote:
        'We gave a rough idea of what we wanted, and the final poster turned out better than we expected. The design caught people’s attention without feeling too crowded, and the guidance throughout made the process really easy.',
      author: { name: 'Hari & Jason' },
    },
    {
      id: 'project-collaborator',
      title: 'Project Collaborator',
      rating: 5,
      quote:
        'The brand had a lot of ideas but lacked a clear direction. The suggestions helped us simplify things and make the brand feel more consistent. The posters then carried that same look and message, which made everything feel connected.',
      author: { name: 'Cersia Sharon' },
    },
    {
      id: 'brand-project',
      title: 'Brand Project',
      rating: 5,
      quote:
        'Working with her was really easy. She listened to what we wanted but also wasn’t afraid to suggest better ways of doing things. The final designs felt like our idea, just presented in a much stronger and more professional way.',
      author: { name: 'Mary Calister' },
    },
  ],
}
