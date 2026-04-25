import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers';
import SelectedPlayers from './SelectedPlayers';

const Players = ({playersPromise, coin, setCoin}) => {
    const players = use(playersPromise); 
    // console.log(players);

    const [clickedButton, setClickedButton] = useState('available');
    const [selectedPlayers, setSelectedPlayers] = useState([]);
    // console.log(clickedButton, 'available');

    return (
        <>
        <div className='w-11/12 mx-auto mt-10'>
        <div className='flex justify-between items-center'>
            {clickedButton === ('available') ? 
            <h2 className='font-bold text-3xl'>Available Players</h2> : 
            <h2 className='font-bold text-3xl'>Selected Players ({selectedPlayers.length}/{players.length})</h2>}
            <div>
                <button onClick={()=> setClickedButton('available')} className={`btn ${clickedButton ===('available') ? "bg-[#E7FE29]" : ''} rounded-r-none rounded-l-xl`}>Available</button>
                <button onClick={()=> setClickedButton('selected')} className={`btn ${clickedButton ===('selected') ? "bg-[#E7FE29]" : ''} rounded-l-none rounded-r-xl`}>Selected ({selectedPlayers.length})</button>
            </div>
        </div>

            {clickedButton === 'available' ? 
            <AvailablePlayers players={players} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></AvailablePlayers> : <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin}coin={coin}></SelectedPlayers>}
        </div>
        </>
    );
};

export default Players;