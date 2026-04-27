const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "data.json";

function readData() {
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/clients", (req, res) => {
    res.json(readData());
});

app.post("/api/clients", (req, res) => {
    const data = readData();
    const newClient = {
    id: Date.now(),
    name: req.body.name || "New Client",
    checklist: [
        { text: "Surat Keterangan Kerja", done: false },
        { text: "Slip Gaji 3 Bulan", done: false },
        { text: "Rekening Koran 3 Bulan", done: false },
        { text: "KTP", done: false },
        { text: "NPWP", done: false },
        { text: "KK", done: false },
        { text: "Surat Nikah", done: false }
    ],
    notes: ""
};
    data.clients.push(newClient);
    writeData(data);
    res.json(newClient);
});

app.put("/api/clients/:id", (req, res) => {
    const data = readData();
    const client = data.clients.find(c => c.id == req.params.id);
    Object.assign(client, req.body);
    writeData(data);
    res.json(client);
});

app.delete("/api/clients/:id", (req, res) => {
    let data = readData();
    data.clients = data.clients.filter(c => c.id != req.params.id);
    writeData(data);
    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on " + PORT));