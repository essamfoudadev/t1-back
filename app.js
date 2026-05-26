
// ─── modules ─────────────────────────────────────────────────────────────────

const yargs = require("yargs")
const data  = require("./data")

// ─── 1. add command ──────────────────────────────────────────────────────────

yargs.command({
    command : "add",
    describe : "to add a person",
    builder : {
        id : {
            describe     : "Person ID",
            demandOption : true,
            type         : "string"
        },
        fname : {
            describe     : "First Name",
            demandOption : true,
            type         : "string"
        },
        lname : {
            describe     : "Last Name",
            demandOption : true,
            type         : "string"
        },
        age : {
            describe     : "Age",
            demandOption : true,
            type         : "string"
        },
        city : {
            describe     : "City",
            demandOption : true,
            type         : "string"
        }
    },
    handler : (x) => {
        data.addPerson(x.id, x.fname, x.lname, x.age, x.city)
    }
})

// ─── 2. list command (view all) ──────────────────────────────────────────────

yargs.command({
    command  : "list",
    describe : "to view all people",
    handler  : () => {
        data.listAllPeople()
    }
})

// ─── 3. read command (view one person) ──────────────────────────────────────

yargs.command({
    command  : "read",
    describe : "to view a specific person by ID",
    builder  : {
        id : {
            describe     : "Person ID",
            demandOption : true,
            type         : "string"
        }
    },
    handler : (x) => {
        data.readPerson(x.id)
    }
})

// ─── 4. deleteall command ────────────────────────────────────────────────────

yargs.command({
    command  : "deleteall",
    describe : "to delete all people",
    handler  : () => {
        data.deleteAll()
    }
})

// ─── 5. delete command (delete one person) ───────────────────────────────────

yargs.command({
    command  : "delete",
    describe : "to delete a specific person by ID",
    builder  : {
        id : {
            describe     : "Person ID",
            demandOption : true,
            type         : "string"
        }
    },
    handler : (x) => {
        data.deletePerson(x.id)
    }
})

// ─── 6. names command (view full name + city) ────────────────────────────────

yargs.command({
    command  : "names",
    describe : "to view full name and city of each person",
    handler  : () => {
        data.listFullNameCity()
    }
})

yargs.parse()
