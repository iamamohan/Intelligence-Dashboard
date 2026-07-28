import mongoose, { Schema, Document } from 'mongoose';

export interface IConversation extends Document {
  client_name: string;
  date: Date;
  transcript: string;
}

const ConversationSchema: Schema = new Schema({
  client_name: { type: String, required: true },
  date: { type: Date, default: Date.now },
  transcript: { type: String, required: true },
});

export default mongoose.model<IConversation>('Conversation', ConversationSchema);
