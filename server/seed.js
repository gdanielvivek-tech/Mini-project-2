require('dotenv').config();
const mongoose = require('mongoose');
const Song = require('./models/Song');

const sampleSongs = [
  {
    title: 'Midnight Rain', artist: 'Luna Wavefield', album: 'Neon Dusk',
    duration: 247, coverUrl: 'https://picsum.photos/seed/midnight-rain/300/300',
  },
  {
    title: 'Coastal Haze', artist: 'The Drift', album: 'Salt & Chrome',
    duration: 193, coverUrl: 'https://picsum.photos/seed/coastal-haze/300/300',
  },
  {
    title: 'Binary Stars', artist: 'Neon Pulse', album: 'Digital Horizon',
    duration: 312, coverUrl: 'https://picsum.photos/seed/binary-stars/300/300',
  },
  {
    title: 'Paper Lanterns', artist: 'Yuki Tanaka', album: 'Silhouettes',
    duration: 205, coverUrl: 'https://picsum.photos/seed/paper-lanterns/300/300',
  },
  {
    title: 'Iron & Glass', artist: 'The Drift', album: 'Salt & Chrome',
    duration: 278, coverUrl: 'https://picsum.photos/seed/iron-glass/300/300',
  },
  {
    title: 'Velvet Underground', artist: 'Marlow', album: 'Late Night Signals',
    duration: 334, coverUrl: 'https://picsum.photos/seed/velvet-underground/300/300',
  },
  {
    title: 'Ghost Frequency', artist: 'Neon Pulse', album: 'Digital Horizon',
    duration: 185, coverUrl: 'https://picsum.photos/seed/ghost-frequency/300/300',
  },
  {
    title: 'Daybreak', artist: 'Luna Wavefield', album: 'Neon Dusk',
    duration: 42, coverUrl: 'https://picsum.photos/seed/daybreak/300/300',
  },
  {
    title: 'Smoke Signals', artist: 'Marlow', album: 'Late Night Signals',
    duration: 261, coverUrl: 'https://picsum.photos/seed/smoke-signals/300/300',
  },
  {
    title: 'Tidal Pool', artist: 'Yuki Tanaka', album: 'Silhouettes',
    duration: 196, coverUrl: 'https://picsum.photos/seed/tidal-pool/300/300',
  },
  {
    title: 'Static Hum', artist: 'The Drift', album: 'Salt & Chrome',
    duration: 155, coverUrl: 'https://picsum.photos/seed/static-hum/300/300',
  },
  {
    title: 'Aurora', artist: 'Luna Wavefield', album: 'Neon Dusk',
    duration: 289, coverUrl: 'https://picsum.photos/seed/aurora/300/300',
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Song.deleteMany({});
  const result = await Song.insertMany(sampleSongs);
  console.log(`Inserted ${result.length} songs`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
