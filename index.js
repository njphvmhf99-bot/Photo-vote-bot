const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const hasImage = message.attachments.some(file =>
    file.contentType?.startsWith('image/')
  );

  if (!hasImage) return;

  try {
    await message.react('🟢');
    await message.react('⚖️');
    await message.react('🔴');
  } catch (error) {
    console.error(error);
  }
});

client.login(process.env.BOT_TOKEN);
