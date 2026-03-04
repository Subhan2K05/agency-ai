import assets from '../assets/assets'
import ServiceCard from './ServiceCard'
import Title from './Title'
import { motion } from "motion/react"

const Services = () => {
    const servicesData=[
        {
            title: 'Advertisiting',
            description: 'We turn bold ideas into powerful digital solutions that connect, enagage...',
            icon: assets.ads_icon
        },
        {
            title: 'Content marketing',
            description: 'We help you execute your plan and deliver result.',
            icon: assets.marketing_icon
        },
        {
            title: 'Social Media',
            description: 'We help you create a marketing strategy that drives result.',
            icon: assets.ads_icon
        },
        {
            title: 'Content Writing',
            description: 'We turn bold ideas into powerful digital solutions that connect, enagage...',
            icon: assets.content_icon
        },

    ]


  return (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{once: true}}
        transition={{staggerChildren: 0.2}}
    
    id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
        <img src={assets.bgImage2} alt="background" className='absolute -top-10 -left-70 -z-1 dark:hidden'/>
        <Title title='How can we help?' desc='From strategy to execution we craft digital solutions that move your business forward.'/>

        <div className='flex flex-col md:grid grid-cols-2'>
            {

                servicesData.map((service,index)=>{
                    return (
                        <ServiceCard key={index} service={service} index={index}/>
                    )
                    
                })
            }

        </div>
    </motion.div>
  )
}

export default Services
