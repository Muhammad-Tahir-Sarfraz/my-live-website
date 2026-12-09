// All site content lives here. Edit this file instead of hunting through components.

export const site = {
  name: 'Muhammad Tahir Sarfraz',
  shortName: 'Tahir Sarfraz',
  role: 'Web Developer',
  city: 'Lahore, Pakistan',
  phoneDisplay: '0326 0776745',
  phoneHref: '+923260776745',
  email: 'mtahir112004@gmail.com',
  whatsapp: 'https://wa.me/923260776745',
  domain: 'tahirsarfraz.site',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blogs', to: '/blogs' },
]

export const socials = [
  { label: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/923260776745' },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://www.linkedin.com/in/muhammad-tahir-sarfraz-ab116841b',
  },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/Muhammad-Tahir-Sarfraz' },
  {
    label: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/profile.php?id=61586463826228',
  },
  { label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@MuhammadTahir-q1z' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/muhammad561034' },
]

export const skills = [
  { name: 'WordPress', level: 90 },
  { name: 'Elementor', level: 90 },
  { name: 'HTML / CSS', level: 80 },
  { name: 'WooCommerce', level: 75 },
  { name: 'JavaScript', level: 60 },
  { name: 'React', level: 60 },
]

export const projects = [
  {
    id: 'triofy-fashion',
    title: 'Fashion For Everyone',
    description: 'Triofy Fashion E-commerce website',
    type: 'E-commerce',
    image: '/images/project-triofy.webp',
    video: '/videos/triofy-fashion.mp4',
  },
  {
    id: 'urban-jungle',
    title: 'Urban Jungle Co.',
    description: 'Plant shop E-commerce website',
    type: 'E-commerce',
    image: '/images/project-urban-jungle.webp',
    video: '/videos/urban-jungle.mp4',
  },
  {
    id: 'restaurant',
    title: 'Delicious Burger',
    description: 'Restaurant online ordering website',
    type: 'Restaurant',
    image: '/images/project-restaurant.webp',
    video: '/videos/restaurant.mp4',
  },
  {
    id: 'markia',
    title: 'Markia Marketing Agency',
    description: 'Marketing agency HTML & Bootstrap template',
    type: 'Business',
    image: '/images/project-markia.webp',
    video: '/videos/markia.mp4',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description: 'Web developer portfolio website',
    type: 'Portfolio',
    image: '/images/project-portfolio.webp',
    video: '/videos/portfolio.mp4',
  },
  // Add more practice projects here. Give a project a `video` for a popup demo,
  // or a `url` to link out to the live site.
]

export const posts = [
  {
    slug: '5-tips-to-make-your-wordpress-website-load-faster',
    title: '5 Tips to Make Your WordPress Website Load Faster',
    date: '2026-12-05',
    image: '/images/post-fast-wordpress.webp',
    imageAlt: 'Cover image: 5 tips to make your WordPress website load faster',
    excerpt:
      'A slow website loses visitors before they even see your offer. These five simple habits keep a WordPress site quick without making it complicated.',
    content: [
      {
        type: 'p',
        text: 'Visitors decide in a few seconds whether to stay on a website or leave. If your WordPress site loads slowly, people click back and go to a competitor. The good news is that most speed problems come from a few common mistakes, and they are easy to fix.',
      },
      {
        type: 'ul',
        items: [
          'Compress your images: Convert large photos to WebP and resize them before uploading. Images are usually the heaviest part of a page.',
          'Use fewer plugins: Every plugin adds extra code. Keep only the ones you really need and delete the rest.',
          'Choose a lightweight theme: A clean, simple theme loads faster than a heavy theme full of features you never use.',
          'Turn on caching: A caching plugin saves a ready-made copy of your pages so they open much faster for repeat visitors.',
          'Pick good hosting: Cheap, overcrowded hosting can slow down even a well-built website.',
        ],
      },
      {
        type: 'p',
        text: 'Test your site with a free tool like Google PageSpeed Insights before and after these changes. A faster website not only keeps visitors happy, it also helps your search ranking and your sales.',
      },
    ],
  },
  {
    slug: 'why-every-small-business-needs-a-website',
    title: 'Why Every Small Business Needs a Website Today',
    date: '2026-12-01',
    image: '/images/post-business-website.webp',
    imageAlt: 'Cover image: why every small business needs a website today',
    excerpt:
      'Social media pages are useful, but a website is the one place you fully own. Here is why even a small local business should have one.',
    content: [
      {
        type: 'p',
        text: 'Many small businesses depend only on social media pages. They help you reach people, but you do not control them, and customers often cannot find clear prices, services, or contact details there. A website fixes this.',
      },
      {
        type: 'ul',
        items: [
          'Trust: A professional website shows customers that your business is real and serious.',
          'Found on Google: People search for services near them. Without a website, you are invisible in those searches.',
          'Open all day: Your website answers questions and shows your work even when you are asleep.',
          'More enquiries: A clear contact form or WhatsApp button turns visitors into real customers.',
        ],
      },
      {
        type: 'p',
        text: 'A website does not need to be big or expensive. A few well-made pages with your services, your work, and an easy way to contact you can already bring in new customers.',
      },
    ],
  },
  {
    slug: 'mobile-first-design-why-your-website-must-look-great-on-phones',
    title: 'Mobile-First Design: Why Your Website Must Look Great on Phones',
    date: '2026-11-28',
    image: '/images/post-mobile-first.webp',
    imageAlt: 'Cover image: mobile-first design for websites',
    excerpt:
      'Most visitors open websites on their phones. If your site is hard to use on a small screen, you are losing customers every day.',
    content: [
      {
        type: 'p',
        text: 'Today most people browse on their phones, so a website must work perfectly on a small screen first, and then grow for tablets and computers. This approach is called mobile-first design.',
      },
      {
        type: 'ul',
        items: [
          'Easy-to-read text: Use a comfortable font size so nobody needs to zoom in.',
          'Big, tappable buttons: Buttons and links should be easy to press with a thumb.',
          'Simple menu: Keep navigation short and clear on mobile.',
          'Fast loading: Phone users are often on slower internet, so keep images light.',
        ],
      },
      {
        type: 'p',
        text: 'Always test your website on a real phone, not just on your computer. If it feels smooth and clear on mobile, it will almost always work well everywhere else.',
      },
    ],
  },
  {
    slug: 'how-to-choose-the-right-website-for-your-business',
    title: 'How to Choose the Right Website for Your Business',
    date: '2026-11-24',
    image: '/images/post-choose-website.webp',
    imageAlt: 'Cover image: how to choose the right website for your business',
    excerpt:
      'Portfolio, business site or online store? Knowing what you need before you start saves time and money.',
    content: [
      {
        type: 'p',
        text: 'Before building a website, it helps to be clear about what you want it to do. Different goals need different kinds of websites.',
      },
      {
        type: 'ul',
        items: [
          'Business website: Best if you offer services and want customers to find you and contact you.',
          'Portfolio website: Best for freelancers and creatives who want to show their work.',
          'Online store: Best if you want to sell products and take orders online. WooCommerce is a popular choice.',
          'Restaurant or ordering site: Best for showing a menu and taking orders by phone or online.',
        ],
      },
      {
        type: 'p',
        text: 'If you are not sure which one fits you, start simple. You can always add more pages and features later as your business grows. Feel free to message me and I will help you decide.',
      },
    ],
  },
  {
    slug: 'why-html-css-wordpress-together-work-best-for-fast-websites',
    title: 'Why HTML, CSS & WordPress Together Work Best for Fast Websites',
    date: '2026-11-20',
    image: '/images/post-html-css.webp',
    imageAlt: 'Web developer working on a website layout and code setup',
    excerpt:
      'Building a modern website is not just about dragging elements onto a screen. It is about understanding how layout, spacing, and responsiveness work behind the scenes.',
    content: [
      {
        type: 'p',
        text: 'Building a modern website is not just about dragging elements onto a screen—it is about understanding how layout, spacing, and responsiveness work behind the scenes. When you combine WordPress with strong HTML and CSS skills, you get both fast setup and real control over the visual design.',
      },
      {
        type: 'p',
        text: 'Here are a few habits that make a big difference in everyday web development:',
      },
      {
        type: 'ul',
        items: [
          'Clean Layout Structure: Keep sections well-organized, easy to scan, and consistent across pages.',
          'Responsive Spacing: Test margins, padding, and card grids on mobile screens so nothing feels cramped or broken.',
          'Lightweight Choices: Keep things clean and avoid unnecessary bloat when simple structure or targeted CSS does the job well.',
        ],
      },
      {
        type: 'p',
        text: 'Attention to typography, alignment, and card consistency immediately makes a portfolio or business website feel more polished and reliable.',
      },
    ],
  },
]

export const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'It depends on pages & features. Message me for a clear quote based on what you actually need.',
  },
  {
    q: 'How long does it take?',
    a: 'A simple site takes 3–7 days. A bigger site depends on the work and content needed.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes, I help with small fixes after launch.',
  },
  {
    q: 'Do you work with clients outside Lahore?',
    a: 'Yes, I work online with anyone in Pakistan.',
  },
]

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
