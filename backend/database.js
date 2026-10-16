// creating a database file 
const {PGlite} = require('@electric-sql/pglite')
const db = new PGlite('./hydra-data')
module.exports = db



