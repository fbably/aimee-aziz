// Everything a person would edit. Reel photos run top to bottom; "photo<before" means press and hold shows the older photo.
// The finger hints are added by app.js. Lines: [photo number it sits on (from 0), text].
const ELEMENTS = {
  water: { name: 'Water', asp: 0.4669, free: [0.13, 0.65], left: 1, tint: [.05, .14, .20], back: 'Back to the room', projects: [
    { n: 'Kyla', at: [0.672, 0.201], box: [0.0, 0.089, 0.667, 0.279], r: '033<034 007 028 029 025<026 022<023', f: 'Ten rooms. One year from bare steel.', l: [[2, 'Every suite faces the river'], [4, 'The pillars became the design'], [5, 'And the ceiling tells a story']] },
    { n: 'Queen of Hansa', at: [0.099, 0.357], box: [0.346, 0.253, 1.0, 0.446], r: '036<037 041 042<043 045<046 048', f: 'Seventy rooms. Three months.', l: [[1, 'A desk sculpted from green marble'], [2, 'A room within a room'], [4, 'Then out, into the light']] },
    { n: 'Musk & Zahra', at: [0.634, 0.525], box: [0.0, 0.429, 0.667, 0.6], r: '051<053 054 057 066 064<052', p0: '054', f: 'Two ageing boats, restored.', l: [[2, "Olive tiles and turned wood"], [4, "Lighter, and still themselves"]] },
    { n: 'Tropical Pool', at: [0.07, 0.679], box: [0.274, 0.581, 1.0, 0.761], r: '146 147 148 149 150', f: 'Mosaic and greenery. A concept.', l: [[2, 'A bar under the palms'], [4, 'Shade, tile and planting']] },
    { n: 'Resort Terrace', at: [0.629, 0.852], box: [0.0, 0.756, 0.667, 0.939], r: '142 143 144 145', f: 'Shade, water and calm. A concept.', l: [[2, 'A garden of sculpture']] }] },
  earth: { name: 'Earth', asp: 0.4641, free: [.13, .5], left: 1, tint: [.17, .11, .07], back: 'Back to the room', projects: [
    { n: 'Contemporary Villa', at: [0.097, 0.193], box: [0.011, 0.066, 0.789, 0.218], r: '137 136 138 139 140 141', p0: '136', f: 'Stone and timber welcome. A concept.', l: [[2, "An olive tree holds the garden"], [4, "Planted, not decorated"]] },
    { n: 'Garden Retreat', at: [0.429, 0.442], box: [0.178, 0.304, 0.973, 0.462], r: '156 155 157 158 159 160', f: 'Terracotta and palms. A concept.', l: [[2, 'Made for slow afternoons'], [4, 'Light, through terracotta']] },
    { n: 'NG Townhouse', at: [0.116, 0.653], box: [0.017, 0.52, 0.827, 0.675], r: '075<074 073 076 077 078 079 080', p0: '073', f: 'A family home in walnut and brass.', l: [[0, "Built exactly as it was drawn", "Hold to see the drawing"], [5, "A wall of blue and white"]] },
    { n: 'Private Villa', at: [0.317, 0.883], box: [0.187, 0.769, 0.992, 0.911], r: '118 114 116 115 117 119', p0: '114', f: 'Sculpted and earthy. A concept.', l: [[0, "Raw stone and a low fire"], [3, "Everything curves, nothing shouts"]] }] },
  fire: { name: 'Fire', asp: 0.4631, free: [.08, .4, 1.17], left: 0, tint: [.13, .04, .025], back: 'Back to the room', projects: [
    { n: 'Standalone', at: [0.256, 0.371], box: [0.057, 0.04, 0.455, 0.347], r: '111 105 110 109<106 112 113', p0: '109', f: 'Bronze and shadow. A concept.', l: [[0, "One red doorway"], [2, "Dinner beside the glow"], [3, "", "Hold to see the empty stair"]] },
    { n: 'Neo Classic', at: [0.743, 0.49], box: [0.559, 0.146, 0.927, 0.466], r: '069 068 067 070 071 072', f: 'A city apartment in red velvet.', l: [[1, 'The whole city, framed'], [3, 'Old pieces, new company']] },
    { n: 'Family Villa', at: [0.256, 0.815], box: [0.07, 0.465, 0.443, 0.791], r: '093 100 101 102 103 104', p0: '100', f: 'Heritage, turned up. A concept.', l: [[0, "Shell chandeliers over dinner"], [3, "Every wall has a memory"]] },
    { n: 'Townhouse Villa', at: [0.743, 0.918], box: [0.55, 0.577, 0.936, 0.894], r: '127 128 129 130 131 133 135', f: 'Bold and playful. A concept.', l: [[1, 'A stair that performs'], [3, 'Then it lets you sleep'], [5, 'And takes the party outside']] }] },
  air: { name: 'Air', asp: 0.4645, free: [.045, .35, 1.17], left: 0, tint: [.42, .50, .56], back: 'Back to the room', projects: [
    { n: 'Rooftop Terrace', at: [0.33, 0.237], box: [0.0, 0.035, 0.658, 0.224], r: '151 152 153 154', f: 'Screened and shaded. A concept.', l: [[1, 'A living room with no ceiling']] },
    { n: 'Modern Loft', at: [0.691, 0.494], box: [0.315, 0.274, 1.0, 0.462], r: '081 082 083 084 085 086', f: 'A coastal home. Stone, timber, linen.', l: [[2, 'Room to breathe'], [4, 'Then the roof']] },
    { n: 'Boho Loft', at: [0.315, 0.733], box: [0.0, 0.516, 0.642, 0.702], r: '091 088 089 092 087', f: 'Timber, rope and sea light.', l: [[1, 'Handmade, all the way up'], [3, 'Lunch, with the horizon']] },
    { n: 'Greece Duplex', at: [0.703, 0.952], box: [0.322, 0.734, 1.0, 0.917], r: '120 122 121 123 124 125 126', f: 'Soft forms and sage. A concept.', l: [[1, 'Nothing has a hard edge'], [4, 'Quiet enough to sleep in']] }] }
};
// at = where a title sits on its picture, box = the opening its photo shows through; free = how much of the picture's height can be cropped on short screens, and the share of that taken from the top
// the room: titles from the top, on its picture
const ROOM = [['air', .376], ['water', .479], ['earth', .582], ['fire', .685]];
// opening lines: [from second, to second, text]
const STORY = [[0, 4, 'Every room begins as space.'], [4, 7.4, 'Aimée listens first.'], [7.4, 13.6, 'She creates second.']];
