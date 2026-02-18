import React, { useState, useEffect } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

function Chat() {
    const [client, setClient] = useState(null);
    const [connected, setConnected] = useState(false);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const stompClient = new Client({
            brokerURL: 'ws://localhost:8080/ws-chat',
            connectHeaders: {},
            debug: function (str) {
                console.log(str);
            },
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
        });

        stompClient.webSocketFactory = () => new SockJS('http://localhost:8080/ws-chat');

        stompClient.onConnect = () => {
            setConnected(true);
            stompClient.subscribe('/topic/public', (msg) => {
                const body = JSON.parse(msg.body);
                setMessages((prev) => [...prev, body]);
            });
        };

        stompClient.activate();
        setClient(stompClient);

        return () => {
            if (client) client.deactivate();
        };
    }, []);

    const sendMessage = () => {
        if (client && connected) {
            client.publish({
                destination: '/app/chat.send',
                body: JSON.stringify({ content: message, sender: localStorage.getItem('username') || 'Guest' }),
            });
            setMessage('');
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Chat</h1>
            <div className="border p-4 h-80 overflow-y-scroll mb-4">
                {messages.map((msg, index) => (
                    <p key={index}>{msg.sender}: {msg.content}</p>
                ))}
            </div>
            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type message..."
                className="border p-2 w-full rounded mb-2"
            />
            <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Send
            </button>
        </div>
    );
}

export default Chat;