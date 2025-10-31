import React from "react";

function BotCard({ bot, onClick, onDischarge, isArmy }) {
  return (
    <div className="bot-card" onClick={onClick}>
      <img src={bot.avatar_url} alt={bot.name} />
      <h3>{bot.name}</h3>
      <p>{bot.bot_class}</p>
      <p>{bot.health} |  {bot.damage} | {bot.armor}</p>
      <p><em>{bot.catchphrase}</em></p>
      {isArmy && (
        <button
          className="discharge-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDischarge(bot.id);
          }}
        >
          ❌ Discharge
        </button>
      )}
    </div>
  );
}

export default BotCard;
