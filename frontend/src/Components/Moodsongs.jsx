import React, { useState } from 'react'

const Moodsongs = ({Songs}) => {
  
  return (
    <div className='mood-songs text-white'>
        <h2 className='text-2xl title text-purple-300 font-bold'>Recommended Songs</h2>
        {Songs.map((song,index)=>(
            <div className='flex   justify-between '>
                <div className="title">
                    <h3 className='font-bold'>{song.title}</h3>
                    <p>{song.artist}</p>
                </div>
                <div className="play-pause-button flex gap-1">
                    <audio src={song.audio} controls></audio>
                  <i   className="ri-pause-fill "></i>
                    <i className="ri-play-circle-line"></i>
                </div>
            </div>

        ))}
    </div>
  )
}

export default Moodsongs