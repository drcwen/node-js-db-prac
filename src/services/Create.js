const Connection = require('../database/connection')
 
module.exports = async (username, password) => {
    
    try {
        const query = `INSERT INTO ` + 
                    `accounts ` + 
                    `VALUES ` + 
                    `(null, '${username}', '${password}')`

        await Connection(query)

        return true
    } catch (err) {
        return false
    }

    
}