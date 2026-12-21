// Race circuits are waypoints on the real street graph; the router fills in the roads.
export const COURSES = [
  { id: 'high', name: 'High Street Home Run', icon: '🏡', laps: 3, start: [-309, -96], blurb: 'Off the line on High Street, along Main, down Mill and home up Neal.',
    pts: [[-298, -124], [4, -66], [-23, 137], [-169, 46], [-350, -14]] },
  { id: 'mill', name: 'Mill Street Dash', icon: '🏘️', laps: 3, blurb: 'Past the Del Oro, down to Lola’s corner and back by the Holbrooke.',
    pts: [[2, -30], [-23, 137], [-146, 290], [-232, 226], [-143, -77]] },
  { id: 'freeway', name: 'Golden Center Zoomies', icon: '🛣️', laps: 1, blurb: 'Flat-out down the freeway, then home along Auburn Street.',
    pts: [[79, -71], [341, -110], [230, 100], [107, 260], [-125, 500], [-262, 684], [-393, 1268], [85, 1788], [263, 2032], [377, 1965], [81, 1053], [105, 224]] },
  { id: 'mine', name: 'Gold Rush Run', icon: '⛏️', laps: 1, blurb: 'Up the hill to Empire Mine, then plunge back down Colfax Highway.', pts: [[113, 351], [81, 1053], [978, 1160], [1363, 1211], [1315, 945], [1137, 831], [759, 476], [737, 313], [153, 230]] },
  { id: 'fair', name: 'Fairgrounds Fling', icon: '🎡', laps: 1, blurb: 'Out past the pines, round the fairgrounds and over the Brighton bridge.', pts: [[-299, 609], [-591, 1035], [-800, 1175], [-1269, 1533], [-1330, 1290], [-1150, 1130], [-1103, 983], [-900, 640], [-523, 466], [-433, 516]] },
];
