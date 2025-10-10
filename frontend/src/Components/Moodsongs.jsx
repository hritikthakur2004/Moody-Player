import React, { useState } from 'react'

const Moodsongs = ({Songs}) => {
  const [isPlaying,setisPlaying] = useState(null);

  const handlePlayPause = (index) => {
    if (isPlaying === index) {
      setisPlaying(null); // Pause if the same song is clicked
    } else {
      setisPlaying(index); // Play the new song
    }
  }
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
                  {
                    isPlaying === index && 
                    <audio src={song.audio} controls style={
                      {display :'none'}
                      
                    } autoPlay = {isPlaying === index}></audio>
                  }
                    
                    <button onClick={()=>{handlePlayPause(index)}} style={{fontSize : "25px"}}>
                      {isPlaying === index ? <i   className="ri-pause-fill "></i> : <i className="ri-play-fill"></i>}
                    </button>
                  
                   
                </div>
                
            </div>

        ))}
    </div>
  )
}

export default Moodsongs
