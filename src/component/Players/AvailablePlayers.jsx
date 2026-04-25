import React from 'react';
import Player from '../PlayerCard/Player';


const AvailablePlayers = ({ players, coin, setCoin, selectedPlayers, setSelectedPlayers }) => {
    // console.log(players);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-5'>
            {
                players.map(player => <Player key={player.id} player={player} coin={coin} setCoin={setCoin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Player>)
            }
        </div>
    );
};

export default AvailablePlayers;
