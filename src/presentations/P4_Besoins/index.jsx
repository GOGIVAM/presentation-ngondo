import React from 'react'
import S1 from './S1_Ouverture.jsx'
import S2 from './S2_Collecte.jsx'
import S3 from './S3_Developpement.jsx'
import S4 from './S4_InfraCloud.jsx'
import S5 from './S5_Claude.jsx'
import S6 from './S6_Profils.jsx'
import S7 from './S7_Synthese.jsx'

const SLIDES = [S1, S2, S3, S4, S5, S6, S7]

export default function P4({ slideIndex }) {
  const Slide = SLIDES[slideIndex] || S1
  return <Slide />
}
