#!/usr/bin/env node
const mongoose = require('mongoose');
const Movie = require('./server/controllers/models/movie'); 
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected for CLI'))
.catch(err => console.log('MongoDB connection error:', err));

const args = process.argv.slice(2); 
const command = args[0];

switch(command) {
  case 'list':
    listMovies();
    break;
  case 'add':
    addMovie(args[1], args[2], args[3]);
    break;
  case 'delete':
    deleteMovie(args[1]); 
    break;
  default:
    console.log('Command not recognized. Use: list | add | delete');
}

async function listMovies() {
  const movies = await Movie.find();
  console.table(movies.map(m => ({ id: m._id, name: m.name, description: m.description })));
  mongoose.disconnect();
}

async function addMovie(name, description, categories) {
  if(!name || !description){
    console.log('Name and description are required to add a movie.');
    mongoose.disconnect();
    return;
  }
  const newMovie = new Movie({
    name,
    description,
    category: categories ? categories.split(',') : [],
    thumbnail: 'https://example.com/default.jpg'
  });
  await newMovie.save();
  console.log('Movie added:', name);
  mongoose.disconnect();
}

async function deleteMovie(id) {
  if(!id){
    console.log('You must provide the movie ID to delete.');
    mongoose.disconnect();
    return;
  }
  await Movie.findByIdAndDelete(id);
  console.log('Movie deleted with ID:', id);
  mongoose.disconnect();
}
