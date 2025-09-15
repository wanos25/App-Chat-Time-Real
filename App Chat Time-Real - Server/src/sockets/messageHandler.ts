import { Server, Socket } from 'socket.io';
import { prisma } from '../services/prisma';


export async function handleJoinConversation(io: Server, socket: Socket, conversationId: string) {
const user = (socket as any).user;
// simple check - you should validate user is member in DB
socket.join(`conversation:${conversationId}`);
}


export async function handleMessageSend(io: Server, socket: Socket, payload: any) {
const user = (socket as any).user;
/** payload: { conversationId, content, tempId, type }
* workflow: save -> ack to sender -> emit to room
*/
if (!payload?.conversationId || !payload?.content) return;


// create message in DB
const created = await prisma.message.create({
data: {
conversationId: payload.conversationId,
senderId: user.id,
content: payload.content,
type: payload.type || 'text',
},
});


// ack to sender
socket.emit('message:ack', { tempId: payload.tempId, id: created.id, createdAt: created.createdAt });


// emit to conversation room
io.to(`conversation:${payload.conversationId}`).emit('message:new', {
id: created.id,
conversationId: created.conversationId,
senderId: created.senderId,
content: created.content,
type: created.type,
createdAt: created.createdAt,
});
}