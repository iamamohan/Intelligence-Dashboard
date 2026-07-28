import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Conversation from './models/Conversation';

dotenv.config();

const sampleTranscript = `Coach: Hey Sarah, how was your week? 
Sarah: Hey! It was okay. I struggled a bit with my sleep, only getting about 5 hours a night because work has been super stressful with a big deadline coming up. I feel exhausted.
Coach: I'm sorry to hear that. Stress and poor sleep can really take a toll. Did you manage to stick to the meal plan?
Sarah: Mostly yes! I had chicken and rice for lunch every day, and a salad for dinner. I did have a pizza on Friday night though.
Coach: That's completely fine, balance is key. What about your workouts?
Sarah: I hit my step goal of 10,000 steps on Monday, Tuesday, and Thursday. Wednesday I was too tired and only got 4000. 
Coach: How are you feeling physically, apart from the tiredness? Any dizziness or aches?
Sarah: No aches, but I did feel a bit lightheaded on Wednesday afternoon. I don't think I drank enough water that day, maybe just two glasses.
Coach: We need to keep an eye on that water intake, especially with the stress. Let's aim for 2 liters daily next week. 
Sarah: Sounds good. I'll set a reminder on my phone.`;

import { MongoMemoryServer } from 'mongodb-memory-server';

async function seed() {
  let mongoUri = process.env.MONGODB_URI;
  if (!mongoUri || mongoUri.includes('localhost')) {
    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
    console.log('Using In-Memory MongoDB:', mongoUri);
  }
  await mongoose.connect(mongoUri as string);
  console.log('Connected to DB');

  await Conversation.deleteMany({});
  console.log('Cleared existing conversations');

  const conv = new Conversation({
    client_name: 'Sarah',
    transcript: sampleTranscript
  });

  await conv.save();
  console.log('Seeded sample conversation');

  process.exit();
}

seed().catch(console.error);
