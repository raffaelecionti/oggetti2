 // Definizione dell'oggetto "rubrica"
let rubrica = {
    contacts: [
        { nome: 'Nicola', telefono: '3331111111' },
        { nome: 'Lorenzo', telefono: '3332222222' },
        { nome: 'Paola', telefono: '3333333333' },
        { nome: 'Jenny', telefono: '3334444444' }
    ],

    // Mostra tutti i contatti
    mostraTutti: function() {
        console.log("📒 Lista contatti:");
        this.contacts.forEach((c, i) => {
            console.log(`${i + 1}. ${c.nome} - ${c.telefono}`);
        });
    },

    // Mostra un singolo contatto cercandolo per nome
    mostraContatto: function(nome) {
        let contatto = this.contacts.find(c => c.nome.toLowerCase() === nome.toLowerCase());
        if (contatto) {
            console.log(`🔍 Contatto trovato: ${contatto.nome} - ${contatto.telefono}`);
        } else {
            console.log("⚠️ Contatto non trovato.");
        }
    },

    // Aggiunge un nuovo contatto
    aggiungiContatto: function(nome, telefono) {
        this.contacts.push({ nome, telefono });
        console.log(`✅ Contatto ${nome} aggiunto con successo.`);
    },

    // Elimina un contatto per nome
    eliminaContatto: function(nome) {
        let indice = this.contacts.findIndex(c => c.nome.toLowerCase() === nome.toLowerCase());
        if (indice !== -1) {
            this.contacts.splice(indice, 1);
            console.log(`🗑️ Contatto ${nome} eliminato.`);
        } else {
            console.log("⚠️ Contatto non trovato, impossibile eliminare.");
        }
    },

    // Modifica un contatto esistente
    modificaContatto: function(nome, nuovoTelefono) {
        let contatto = this.contacts.find(c => c.nome.toLowerCase() === nome.toLowerCase());
        if (contatto) {
            contatto.telefono = nuovoTelefono;
            console.log(`✏️ Contatto ${nome} aggiornato con nuovo numero: ${nuovoTelefono}`);
        } else {
            console.log("⚠️ Contatto non trovato, impossibile modificare.");
        }
    }
};

// -------------------
// Esempio di utilizzo
// -------------------
rubrica.mostraTutti(); // Mostra tutti i contatti
rubrica.mostraContatto("Paola"); // Mostra contatto specifico
rubrica.aggiungiContatto("Marco", "3335555555"); // Aggiunge nuovo contatto
rubrica.mostraTutti();
rubrica.modificaContatto("Lorenzo", "3339999999"); // Modifica contatto esistente
rubrica.mostraTutti();
rubrica.eliminaContatto("Jenny"); // Elimina un contatto
rubrica.mostraTutti();
