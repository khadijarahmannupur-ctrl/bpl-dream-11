import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaUser } from "react-icons/fa";


const SelectedPlayers = ({selectedPlayers, setSelectedPlayers, setCoin, coin}) => {
    // console.log(selectedPlayers)
    const handleDeleteSelectedPlayer = (player) =>{
        console.log(selectedPlayers);
        const filterPlayers = selectedPlayers.filter((selectedPlayer) => selectedPlayer.playerName != player.playerName)
        console.log(filterPlayers);
        setSelectedPlayers(filterPlayers);

        setCoin(coin + player.price)
    }
    return (
        <div className='mt-10'>
            {
              selectedPlayers.length === 0 ? 
              <div className='h-100 flex flex-col items-center justify-center gap-2'>
                <h2 className='font-bold text-3xl'>No player Selected yet</h2>
                <p>go to available tab to select player</p>
              </div>
              : selectedPlayers.map((player, index) => {
                  return(
                      <div key={index} className='flex justify-between items-center p-5 rounded-2xl border mt-5'>
                          <div className='flex items-center justify-center gap-4'>
                            <img src={player.playerImage} alt="" className='w-25 h-20 object-cover object-top rounded-2xl'/>
                            <div>
                                <h2 className='font-bold flex items-center gap-2 mb-2'><FaUser /> {player.playerName}</h2>
                                <p className='text-gray-500 text-sm'>{player.playerType}</p>
                            </div>
                          </div>
                          <button onClick={()=>handleDeleteSelectedPlayer(player)} className='btn text-red-700'><RiDeleteBin6Line /></button>
                      </div>
                  )
              })
            }
        </div>
    );
};

export default SelectedPlayers;