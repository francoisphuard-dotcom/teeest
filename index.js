// Mod pour Sandboxels v1.13.3
// Ajoute : Centrale Nucléaire, Éolienne, Panneau Solaire et Super Gravité

window.addEventListener('load', function() {
    // On attend que le jeu soit chargé pour éviter les erreurs de "Reference"
    if (typeof elements === 'undefined') return;

    // --- 1. CENTRALE NUCLÉAIRE ---
    elements.centrale_nuc = {
        color: "#3e4a3a",
        behavior: behaviors.WALL,
        category: "machines",
        tick: function(pixel) {
            let neighbors = [
                [pixel.x+1, pixel.y], [pixel.x-1, pixel.y],
                [pixel.x, pixel.y+1], [pixel.x, pixel.y-1]
            ];
            for (let pos of neighbors) {
                let p = pixelMap[pos[0]]?.[pos[1]];
                if (p && (p.element === "radiation" || p.element === "uranium")) {
                    pixel.temp += 10; 
                    if (pixel.temp > 100 && Math.random() < 0.3) {
                        changePixel(p, "electric");
                    }
                }
            }
            if (pixel.temp > 2500) { explode(pixel.x, pixel.y, 20); }
        },
        desc: "Génère de l'élec avec radiation/uranium. Attention à la fusion !"
    };

    // --- 2. ÉOLIENNE ---
    elements.eolienne = {
        color: "#e1e1e1",
        behavior: behaviors.WALL,
        category: "machines",
        tick: function(pixel) {
            let top = pixelMap[pixel.x]?.[pixel.y-1];
            if (top && top.state === "gas") {
                if (Math.random() < 0.1) { 
                    pixel.element = "electric";
                    setTimeout(() => { if(pixel) pixel.element = "eolienne" }, 80);
                }
            }
        },
        desc: "Produit de l'énergie si un gaz passe au-dessus."
    };

    // --- 3. SUPER GRAVITÉ ---
    elements.super_gravite = {
        color: "#330066",
        behavior: behaviors.GAS,
        category: "special",
        tick: function(pixel) {
            for (let i = -2; i <= 2; i++) {
                let p = pixelMap[pixel.x+i]?.[pixel.y+1];
                if (p && p.element !== "super_gravite") {
                    p.y += 1; // Force les éléments vers le bas
                }
            }
        },
        desc: "Zone de forte gravité."
    };

    // --- Enregistrement sécurisé pour v1.13.3 ---
    const myElements = ["centrale_nuc", "eolienne", "super_gravite"];
    myElements.forEach(id => {
        if (typeof elementList !== 'undefined' && !elementList.includes(id)) {
            elementList.push(id);
        }
    });

    if (typeof createCategoryInventories === 'function') {
        createCategoryInventories();
    }
    console.log("✅ Mod Physique Pro chargé via GitHub !");
});
