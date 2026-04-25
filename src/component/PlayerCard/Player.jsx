import React, { useState } from 'react';
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
import { toast } from 'react-toastify';


const Player = ({ player, coin, setCoin, selectedPlayers, setSelectedPlayers }) => {
    const { playerImage, playerName, playerCountry, playerType, rating, battingStyle, bowlingStyle, price } = player;

    const [isSelected, setIsSelected] = useState(false);

    const handleChoosePlayer = () =>{
        const newCoin = coin - price;
        if(newCoin >= 0){
            setCoin(coin - price);
        }
        else{
            toast.error('not enough coin to buy')
            return;
        }

          toast.success(`${playerName} is selected`)
          setIsSelected(true); 
          
          setSelectedPlayers([...selectedPlayers, player]);    


    }
    return (
        <div className=''>
            <div className="card bg-base-100 shadow-lg p-5">
                <figure>
                    <img className='w-90 h-50 object-cover object-top rounded-2xl' src={playerImage} alt="Shoes" />
                </figure>
                <div className="card-body p-0">
                    <h2 className="card-title"><FaUser /> {playerName}</h2>

                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <FaFlag /> <p>{playerCountry}</p>
                        </div>
                        <button className='btn btn-ghost'>{playerType}</button>
                    </div>

                    <div className="divider m-0"></div>

                    <div className='flex justify-between'>
                        <h2 className='font-bold'>Rating</h2>
                        <h2 className='font-bold'>({rating})</h2>

                    </div>
                    <div className='flex justify-between items-center'>
                        <p className='font-semibold text-sm'>{battingStyle}</p>
                        <p className='text-sm text-right'>{bowlingStyle}</p>
                    </div>

                    <div className="card-actions flex justify-end items-center">
                        <p className='font-semibold'>Price: ${price}</p>
                        <button onClick={handleChoosePlayer} 
                        className="btn" 
                        disabled={isSelected}>{isSelected ? 'Selected' :"Choose Player"}</button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Player;

// battingStyle
// :
// "Right-hand bat"
// bowlingStyle
// :
// "Right-arm medium"
// id
// :
// 1
// playerCountry
// :
// "India"
// playerImage
// :
// "https://i.ibb.co.com/zqZM4z8/kohli231007.jpg"
// playerName
// :
// "Virat Kohli"
// playerType
// :
// "Batsman"
// price
// :
// 1200000
// rating
// :
// 9.8