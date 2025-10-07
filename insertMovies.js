require('dotenv').config();
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: Array, required: true },
  thumbnail: { type: String, required: true }
});

const Movie = mongoose.model('Movie', movieSchema);


const movies = [
  {
    name: "The Leader's Dilemma",
    description: "A young politician struggles with morality and ambition while trying to lead a divided nation.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/leader_dilemma.jpg"
  },
  {
    name: "Rising Sun",
    description: "A grassroots activist rises against political corruption, inspiring a movement.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/rising_sun.jpg"
  },
  {
    name: "The Silent Majority",
    description: "In a tense political climate, one man discovers the power of the people’s voice.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/silent_majority.jpg"
  },
  {
    name: "Power Play",
    description: "An ambitious politician navigates betrayal and alliances to claim the top seat.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/power_play.jpg"
  },
  {
    name: "Shadow of the Senate",
    description: "A young senator uncovers dark secrets in the corridors of power.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/shadow_senate.jpg"
  },
  {
    name: "Breaking the Chain",
    description: "A reformist leader fights systemic corruption against all odds.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/breaking_chain.jpg"
  },
  {
    name: "The People’s Choice",
    description: "A reluctant hero rises from anonymity to become a beacon of hope in politics.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/peoples_choice.jpg"
  },
  {
    name: "Redemption Vote",
    description: "A former politician seeks redemption while confronting his past mistakes.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/redemption_vote.jpg"
  },
  {
    name: "City of Lies",
    description: "One journalist risks everything to expose corruption in the government.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/city_of_lies.jpg"
  },
  {
    name: "The Last Campaign",
    description: "A veteran leader faces one final political battle to change his nation.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/last_campaign.jpg"
  },
  {
    name: "Voices of Change",
    description: "A young activist fights to bring justice and equality to her country.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/voices_change.jpg"
  },
  {
    name: "The Negotiator",
    description: "A skilled diplomat uses wit and strategy to avert a national crisis.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/negotiator.jpg"
  },
  {
    name: "Lines of Power",
    description: "An insider struggles with loyalty, ambition, and the price of political success.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/lines_power.jpg"
  },
  {
    name: "The Advocate",
    description: "A lawyer-turned-politician fights to defend the oppressed against corrupt officials.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/advocate.jpg"
  },
  {
    name: "The Hidden Agenda",
    description: "Secrets, lies, and intrigue threaten to destroy a nation unless one hero acts.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/hidden_agenda.jpg"
  },
  {
    name: "Balancing Act",
    description: "A leader must juggle public opinion and personal morals in a politically tense environment.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/balancing_act.jpg"
  },
  {
    name: "Crisis Point",
    description: "A political scandal erupts, and one protagonist must navigate danger and deception.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/crisis_point.jpg"
  },
  {
    name: "The Strategist",
    description: "A brilliant mind uses strategy and cunning to change the course of national politics.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/strategist.jpg"
  },
  {
    name: "Revolution Within",
    description: "A soldier-turned-activist battles oppressive forces to ignite political change.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/revolution_within.jpg"
  },
  {
    name: "Chains of Command",
    description: "A young officer discovers corruption at the highest levels and fights to expose it.",
    category: ["Protagonist", "Political"],
    thumbnail: "https://example.com/chains_command.jpg"
  }
];

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log("Connected to MongoDB...");
    return Movie.insertMany(movies);
  })
  .then(() => {
    console.log(" All 20 movies inserted successfully!");
    mongoose.disconnect();
  })
  .catch(err => {
    console.error("Error inserting movies:", err);
    mongoose.disconnect();
  });

