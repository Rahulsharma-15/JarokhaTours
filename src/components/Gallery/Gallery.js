import React from 'react'
import '../Gallery/gallery.css'
import hawamahal from '../../assets/images/gallery/hawamahal.jpg'
import jamamasjid from '../../assets/images/gallery/jamamasjid.jpg'
import mandor from  '../../assets/images/gallery/mandor.jpg'
import mandor2 from '../../assets/images/gallery/mandor2.jpg'
import tajmahal from '../../assets/images/gallery/tajmahal.jpg'
import udaipurfort from '../../assets/images/gallery/udaipurfort.jpg'

export default function Gallery() {
  return (
    <div className='gallery'>
      <h1 >Gallery</h1>
      <div className="images">
      <img src={hawamahal} alt="" />
        <img src={jamamasjid} alt="" />
        <img src={mandor} alt="" />
        <img src={mandor2} alt="" />
        <img src={tajmahal} alt="" />
        <img src={udaipurfort} alt="" />
       
      </div>
    </div>
  )
}
