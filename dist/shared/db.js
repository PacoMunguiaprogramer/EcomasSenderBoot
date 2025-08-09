import Dexie from "dexie";
class EcomasDB extends Dexie {
    templates;
    campaigns;
    constructor() {
        super("ecomas-db");
        this.version(1).stores({
            templates: "id, name",
            campaigns: "id, createdAt"
        });
    }
}
export const db = new EcomasDB();
export async function seedTemplates() {
    const count = await db.templates.count();
    if (count === 0) {
        await db.templates.bulkAdd([
            { id: "t1", name: "Bienvenida", text: "Hola {{name}}, gracias por tu interés." },
            { id: "t2", name: "Oferta", text: "Hola {{name}}, tenemos una oferta especial para ti." }
        ]);
    }
}
