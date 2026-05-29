'use client';
import { motion } from 'framer-motion';
import { reveal } from '@/lib/motionConfig';
export function SectionReveal({children, className=''}:{children:React.ReactNode; className?:string}){
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true, margin:'-15%'}}>{children}</motion.div>
}
