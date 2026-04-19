const CDS = require('@sap/cds');
const { INSERT, DELETE } = require('@sap/cds/lib/ql/cds-ql');
const { Books } = CDS.entities;

// Custom handers for CAP
module.exports = server => {
    const db = CDS.db;

    // READ | SELECT
    server.on('READ', 'BooksSet', async (req, resp) => {
        let results = [];
        results = await db.run([
            SELECT.from(Books)//.where({ID: req.data.ID})
        ]);
        return results;
    });

    // CREATE | INSERT
    server.before('CREATE', 'BooksSet', res => { // BEFORE used to validate incoming request
        if (!req.data.price || req.data.price <= 0) {
            req.error(400, 'Price must be greater than zero')
        }
    });
    server.on('CREATE', 'BooksSet', async (req, resp) => { // Actual calls to DB
        let results = [];
        results = await db.run([
            INSERT.into(Books).entries(req.data)
        ])
        .then((res, rej) => {
            return res ? req.data : req.error(400, 'WOW YOU\'RE SO BAD');
        })
        .catch((err => {
            return req.error(500, `LOL NICE TRY NERD ${err.toString()}`);
        }))

        return results;
    });
    // UPDATE

    server.on('UPDATE', 'BooksSet', async (req, resp) => {
        let results = [];
        results = await db.run([
            UPDATE.into(Books).entries(req.data).where({ID: req.data.ID})
        ])
        .then((res, rej) => {
            return res ? req.data : req.error(400, 'WOW YOU\'RE SO BAD');
        })
        .catch((err => {
            return req.error(500, `LOL NICE TRY NERD ${err.toString()}`);
        }))

        return results;
    });

    server.after('UPDATE', 'BooksSet', (data, req) => { // Used for logging or other POST DB actions
        console.log(`Books Updated ${data.ID}`);
    });

    // DELETE

    server.on('DELETE', 'BooksSet', async (req, resp) => {
        let results = [];
        results = await db.run([
            DELETE.from(Books).where({ID: req.data.ID})
        ])
        .then((res, rej) => {
            return res ? req.data : req.error(400, 'WOW YOU\'RE SO BAD');
        })
        .catch((err => {
            return req.error(500, `LOL NICE TRY NERD ${err.toString()}`);
        }))
        
    });
}
