import React from 'react'
import Marquee from 'react-fast-marquee'
import SectionHeading from './section-heading'

function Testimonials() {
    const data = [
  {
    quote: `⭐⭐⭐⭐⭐ Saifullah delivered our web app ahead of schedule and exceeded expectations. The code quality and communication were top-notch.`,
    name: "Aisha Rahman — Founder, EduTech Startup",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=600&auto=format&fit=crop"
  },
  {
    quote: `⭐⭐⭐⭐⭐ Working with Saifullah was seamless. He quickly understood our needs and built a scalable mobile app that our users love.`,
    name: "David Chen — Product Manager, Healthify",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=600&auto=format&fit=crop"
  },
  {
    quote: `⭐⭐⭐⭐⭐ Professional, creative, and reliable. The React & Node.js solutions he built helped us launch faster and scale smoothly.`,
    name: "Maria Lopez — CTO, FinServe Solutions",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=600&auto=format&fit=crop"
  },
  {
    quote: `⭐⭐⭐⭐⭐ Great attention to detail and design! Our e-commerce platform now feels modern, fast, and user-friendly thanks to his work.`,
    name: "James Miller — CEO, StyleHub",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop"
  },
  {
    quote: `⭐⭐⭐⭐⭐ I highly recommend Saifullah. He not only delivered what we asked for but also suggested improvements that made the product better.`,
    name: "Sofia Andersson — Project Lead, GreenTech",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=600&auto=format&fit=crop"
  }
]

  return (
    <div className='py-10 px-4 my-4   '>
        <SectionHeading className='mb-4' delay={1.2}>
            People love my work
        </SectionHeading>
            <div className='flex gap-10  
                [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]
      [mask-repeat:no-repeat]
      [mask-size:100%_100%]
      [-webkit-mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]
      [-webkit-mask-repeat:no-repeat]
      [-webkit-mask-size:100%_100%]
            '>
        <Marquee speed={30} pauseOnHover={true}className='py-4 '>

                {
                   data.map((item, idx) =>  <TestimonialsCard key={idx} {...item} />)
                }
        </Marquee>
            </div>
    </div>
  )
}

export default Testimonials


const TestimonialsCard = ({quote, name, avatar}: {quote: string, name: string, avatar: string}) => {
    return (
        <div className=' mx-4 flex  flex-col justify-between gap-4 shadow-aceternity hover:shadow-md transition-all duration-300 w-full max-w-60 h-50 p-4 rounded-xl '>
            <p className='text-sm text-neutral-700'>{quote}</p>
            <div className="flex items-center gap-4">
                <img src={avatar} alt={name} className='size-4 rounded-full object-cover'/>
                <p className='text-sm text-neutral-500'>{name}</p>
            </div>
        </div>
    )
}