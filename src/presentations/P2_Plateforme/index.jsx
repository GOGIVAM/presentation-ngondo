import React from 'react'
import S1 from './S1_Ouverture.jsx'
import S2 from './S2_DesignSystem.jsx'
import S3 from './S3_Vitrine.jsx'
import S4 from './S4_Villages.jsx'
import S5 from './S5_Encyclopedie.jsx'
import S6 from './S6_Musee.jsx'
import S7 from './S7_Media.jsx'
import S8 from './S8_Architecture.jsx'
import S9 from './S9_Economie.jsx'
import S10 from './S10_Cloture.jsx'

const SLIDES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10]

export default function P2({ slideIndex }) {
  const Slide = SLIDES[slideIndex] || S1
  return <Slide />
}