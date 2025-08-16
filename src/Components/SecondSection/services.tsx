import React, { useState, useEffect } from 'react'
import styled from 'styled-components'

export const ServicesSection: React.FC = () => {
  const [imageSrc, setImageSrc] = useState('images/tttt.png')

  useEffect(() => {
    const updateImage = () => {
      if (window.innerWidth <= 600) {
        setImageSrc('images/ttttResponsive.png')
      } else {
        setImageSrc('images/tttt.png')
      }
    }

    updateImage() 
    window.addEventListener('resize', updateImage)

    return () => window.removeEventListener('resize', updateImage) // limpa evento
  }, [])

  return (
    <Container data-aos="zoom-in" data-aos-duration="500">
      <Service src={imageSrc} alt="Serviço" />
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  padding: 4rem 0;
  position: relative;
`

const Service = styled.img`
  object-fit: cover;
  background-size: cover;
  width: 100%;
  height: 100%;
`
