import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, onRemove, onDischarge }) {
  return (
    <div className="your-army">
      <h2>Your Bot Army</h2>
      <div className="bot-grid">
        {army.map((bot) => (
          <BotCard
            key={bot.id}
            bot={bot}
            onClick={() => onRemove(bot)}
            onDischarge={() => onDischarge(bot.id)}
            isArmy
          />
        ))}
      </div>
    </div>
  );
}

export default YourBotArmy;
