import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
  conversationId: mongoose.Types.ObjectId;
  client_name: string;
  week_of: string;
  summary: any;
  nutrition_adherence: any;
  exercise_steps: any;
  sleep: any;
  water_intake: any;
  symptoms_stress: any;
  engagement_level: any;
  key_barriers: any[];
  pending_actions: any[];
  risk_flags: any[];
  recommended_next_action: any;
  _verification?: any;
  createdAt: Date;
}

const ReportSchema: Schema = new Schema({
  conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true },
  client_name: { type: String, required: true },
  week_of: { type: String, required: true },
  summary: { type: Schema.Types.Mixed },
  nutrition_adherence: { type: Schema.Types.Mixed },
  exercise_steps: { type: Schema.Types.Mixed },
  sleep: { type: Schema.Types.Mixed },
  water_intake: { type: Schema.Types.Mixed },
  symptoms_stress: { type: Schema.Types.Mixed },
  engagement_level: { type: Schema.Types.Mixed },
  key_barriers: [{ type: Schema.Types.Mixed }],
  pending_actions: [{ type: Schema.Types.Mixed }],
  risk_flags: [{ type: Schema.Types.Mixed }],
  recommended_next_action: { type: Schema.Types.Mixed },
  _verification: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IReport>('Report', ReportSchema);
