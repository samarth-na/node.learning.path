#!/usr/bin/env nodemon

const note = process.argv[2];
const newNote = {
    content: note,
    id: Date.now(),
};

console.log(newNote);

// console.log(`NODE_ENV ${process.env.NODE_ENV}`);
