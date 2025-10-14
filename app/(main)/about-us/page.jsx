import React from 'react'
import AboutAllContent from './AboutAllContent'
import { getAboutus, getAddisLogos, getMissionVission, getTeams } from '@/lib/functions'

const page = async () => {
  const about = await getAboutus()
  const missionvision = await getMissionVission()
  const team = await getTeams();
  const partners = await getAddisLogos()
  return (
    <div>
      <AboutAllContent about={about} missionvision={missionvision} team={team} partners={partners} />
    </div>
  )
} 

export default page
