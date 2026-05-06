import { assets, personalProjectData } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "framer-motion"
import { useTheme } from '@/app/ThemeContext'

const Projects = () => {
    const { isDarkMode } = useTheme()
    const [visibleProjects, setVisibleProjects] = useState(4); // Initially show 4 projects
    const [showMore, setShowMore] = useState(false); // State to toggle Show More/Show Less

    // Function to handle "Show More" / "Show Less" click
    const toggleShowProjects = () => {
        setShowMore(!showMore);
        if (!showMore) {
            setVisibleProjects(personalProjectData.length); // Show all projects
        } else {
            setVisibleProjects(4); // Show only the first 4 projects
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id='work' className='w-full px-[12%] py-10 scroll-mt-20'>

            <motion.h4
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className='text-center mb-2 text-lg font-Ovo'>
                My portfolio
            </motion.h4>

            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className='text-center text-5xl font-Ovo'>
                Personal Projects
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                A showcase of independent projects that highlight my skills in building engaging, high-quality web applications.
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className='grid grid-cols-auto my-10 gap-10 dark:text-black'>
                {personalProjectData.slice(0, visibleProjects).map((project, index) => (
                    <a
                        key={index}
                        href={project.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='block no-underline'
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                            className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-shadow duration-300'
                            style={{ backgroundImage: `url(${project.bgImage})` }}
                        >
                            <div className='bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7'>
                                <div className='flex-1'>
                                    {/* Title and Description (visible by default, hidden on hover) */}
                                    <div className='group-hover:hidden'>
                                        <h2 className='font-semibold'>{project.title}</h2>
                                        <p className='text-sm text-gray-700'>{project.description}</p>
                                    </div>
                                    {/* TechStack (hidden by default, visible on hover) */}
                                    <div className='hidden group-hover:block'>
                                        <h2 className='font-semibold'>Tech Stack</h2>
                                        <p className='text-sm text-gray-700'>{project.TechStack}</p>
                                    </div>
                                </div>
                                <div className='border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition'>
                                    <Image src={assets.send_icon} alt='send icon' className='w-5' />
                                </div>
                            </div>
                        </motion.div>
                    </a>
                ))}
            </motion.div>

            <motion.a
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                onClick={toggleShowProjects}
                className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover cursor-pointer'>
                {showMore ? 'Show Less' : 'Show More'}
                <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt='Right arrow' className='w-4' />
            </motion.a>

            {/* Smooth animation for the remaining projects */}
            {showMore && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className='grid grid-cols-auto gap-10'>
                    {personalProjectData.slice(visibleProjects).map((project, index) => (
                        <a
                            key={index}
                            href={project.link}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='block no-underline'
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-shadow duration-300'
                                style={{ backgroundImage: `url(${project.bgImage})` }}
                            >
                                <div className='bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7'>
                                    <div className='flex-1'>
                                        {/* Title and Description (visible by default, hidden on hover) */}
                                        <div className='group-hover:hidden'>
                                            <h2 className='font-semibold'>{project.title}</h2>
                                            <p className='text-sm text-gray-700'>{project.description}</p>
                                        </div>
                                        {/* TechStack (hidden by default, visible on hover) */}
                                        <div className='hidden group-hover:block'>
                                            <h2 className='font-semibold'>Tech Stack</h2>
                                            <p className='text-sm text-gray-700'>{project.TechStack}</p>
                                        </div>
                                    </div>
                                    <div className='border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition'>
                                        <Image src={assets.send_icon} alt='send icon' className='w-5' />
                                    </div>
                                </div>
                            </motion.div>
                        </a>
                    ))}
                </motion.div>
            )}

        </motion.div>
    )
}

export default Projects