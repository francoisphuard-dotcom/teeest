(function() {
    // 1. On définit la fonction de création
    function forceNuc() {
        if (typeof elements === 'undefined') {
            setTimeout(forceNuc, 100);
            return;
        }

        // Création de l'élément technique
        elements.centrale_nuc = {
            color: "#3e4a3a",
            behavior: behaviors.WALL,
            category: "machines",
            tick: function(pixel) {
                let neighbors = [[pixel.x+1,pixel.y],[pixel.x-1,pixel.y],[pixel.x,pixel.y+1],[pixel.x,pixel.y-1]];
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
            }
        };

        // 2. LA SOLUTION MAGIQUE : On force l'insertion dans une catégorie existante
        // On l'ajoute au début de la catégorie "Machines"
        if (typeof categorySelected !== 'undefined') {
            if (!elementList.includes("centrale_nuc")) {
                elementList.push("centrale_nuc");
            }
            // On force le rafraîchissement complet de l'inventaire visible
            createCategoryInventories(); 
            updateSearch();
        }
        
        console.log("🚀 Tente de faire apparaître le bouton...");
    }
    

    forceNuc();
})();
