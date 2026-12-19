
const SPORT_LABELS = {
    football: "Futbol",
    basketball: "Basketbol",
    running: "Koşu",
    swimming: "Yüzme",
    triathlon: "Triatlon"
};

function sportLabel(sport) {
    return SPORT_LABELS[sport] || sport;
}
