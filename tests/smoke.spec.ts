/// <reference types="mocha" />
import 'reflect-metadata';
import assert = require('assert');
import { Client } from 'discord.js';
import { Bot } from '../src/bot';
import { MessageResponder } from '../src/services/message-responder';
import { NewUserHandler } from '../src/services/new-user-handler';
import { PingFinder } from '../src/services/ping-finder';

describe('bot startup and event handling (offline)', function () {
    it('starts with the real Discord client and replies only to user pings', async function () {
        const client = new Client();
        const sent: string[] = [];
        const directMessages: string[] = [];

        let loginToken: string | undefined;
        // Avoid Discord's network; exercise the real client event emitter and bot.
        client.login = async (token: string) => {
            loginToken = token;
            return token;
        };
        const bot = new Bot(client, 'offline-test-token',
            new MessageResponder(new PingFinder()), new NewUserHandler());
        try {
            assert.strictEqual(await bot.listen(), 'offline-test-token');
            assert.strictEqual(loginToken, 'offline-test-token');
            const message = {
                author: { bot: false },
                content: '%ping',
                reply: async (reply: string) => { sent.push(reply); }
            };
            client.emit('message', message);
            client.emit('message', { ...message, author: { bot: true } });
            client.emit('message', { ...message, content: 'hello' });
            client.emit('guildMemberAdd', {
                displayName: 'Offline test user',
                sendMessage: async (text: string) => { directMessages.push(text); }
            });
            await new Promise<void>(resolve => setImmediate(resolve));

            assert.deepStrictEqual(sent, ['pong!']);
            assert.strictEqual(directMessages.length, 1);
            assert.ok(directMessages[0].includes('%chikaSkirt'));
        } finally {
            client.destroy();
        }
    });
});
