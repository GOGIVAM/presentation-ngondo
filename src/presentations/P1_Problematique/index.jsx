import React from 'react'
import S1 from './S1_Ouverture.jsx'
import S2 from './S2_Realite.jsx'
import S3 from './S3_Erosion.jsx'
import S4 from './S4_Problematique.jsx'
import S5 from './S5_Ecosysteme.jsx'
import S6 from './S6_PontCulturel.jsx'
import S7 from './S7_Perennisation.jsx'
import S8 from './S8_Cloture.jsx'

const SLIDES = [S1, S2, S3, S4, S5, S6, S7, S8]

export default function P1({ slideIndex }) {
  const Slide = SLIDES[slideIndex] || S1
  return <Slide />
}