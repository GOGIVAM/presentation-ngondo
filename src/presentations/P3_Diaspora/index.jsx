import React from 'react'
import S1  from './S1_Ouverture.jsx'
import S2  from './S2_QuiEstLaDiaspora.jsx'
import S3  from './S3_TroisBesoins.jsx'
import S4  from './S4_Onboarding.jsx'
import S5  from './S5_CarteMoniale.jsx'
import S6  from './S6_Membership.jsx'
import S7  from './S7_Financement.jsx'
import S8  from './S8_LivePremium.jsx'
import S9  from './S9_StackReact.jsx'
import S10 from './S10_ArchitectureAWS.jsx'
import S11 from './S11_EconomieDiaspora.jsx'
import S12 from './S12_CloturGlobale.jsx'

const SLIDES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12]

export default function P3({ slideIndex }) {
  const Slide = SLIDES[slideIndex] || S1
  return <Slide />
}
