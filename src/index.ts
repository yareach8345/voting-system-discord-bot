import { Client, Events, GatewayIntentBits } from 'discord.js'

const token = process.env.DISCORD_BOT_TOKEN

async function main() {
    const client = new Client({ intents: [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent,
        ]});

    client.once(Events.ClientReady, readyClient => {
        console.log(`Ready! Logged in as ${readyClient.user.tag}`);
    });

    client.on('messageCreate', async (message) => {
        if(message.content == 'ping'){
            await message.reply('pong');
        }
    })

    await client.login(token);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
})