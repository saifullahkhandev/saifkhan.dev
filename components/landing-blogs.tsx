import { getBlogs } from '@/utils/mdx'
import React from 'react'
import SectionHeading from './section-heading';
import MotionDiv from './motion-div';
import { formatDate, truncateAtWord } from '@/lib/utils';

async function LandingBlogs() {
    const allBlogs = await getBlogs()
  return (
    <div className='mt-10 px-4 py-6'>
      <SectionHeading className='mb-4'>Writing and videos</SectionHeading>
      <div className='flex flex-col gap-8 '>
      {allBlogs.slice(0, 3).map((blog, idx) => (
            <MotionDiv
            key={blog.title}
              initial= {{opacity: 0, y: 10, filter:"blur(10px)"}}
              animate={{opacity: 1, y: 0, filter: "blur(0px)"}}
              transition={{duration: 0.3, delay: idx * 0.1, ease: "easeInOut"}}
            >
                <a
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pb-10 block hover:opacity-80 transition"
            >
              <div className="flex flex-col justify-between md:flex-row md:items-center">
                <h2 className="text-primary text-base font-bold tracking-tight">
                  {blog.title}
                </h2>
                <p className="text-secondary text-sm md:text-sm">
                  {formatDate(blog.date)}
                </p>
              </div>
              <p className="text-secondary max-w-lg pt-2 text-sm md:text-sm">
                {truncateAtWord(blog.description ?? "", 120)}
              </p>
            </a>
            </MotionDiv>
          ))}
    </div>
    </div>

  )
}

export default LandingBlogs
