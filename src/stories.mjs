// Each story is composed from individual source images and editable web content.
export const stories = {
  'patiala-salwar': {
    theme: 'drape', researchTitle: 'Tradition, seen through a new lens.',
    references: [
      ['study-patiala-heritage', 'A cultural starting point', 'The volume and identity of the traditional Patiala silhouette.'],
      ['study-patiala-pleats', 'The language of pleats', 'Generous folds and gathered fabric become the focus of the silhouette study.'],
    ],
    palette: [['Earth','#796146'],['Old gold','#b3935a'],['Soft ivory','#e5dbca']],
    development: {
      type: 'sketches', title: 'Finding the line within the drape.',
      body: 'A sequence of hand-drawn studies explores where to gather, release and shape the fabric. The final direction brings the traditional volume into a fluid contemporary form.',
      items: [
        ['study-patiala-drape-a','Gathering volume','An early study of pleats, an asymmetric bodice and gathered fabric.'],
        ['study-patiala-drape-b','Refining proportion','A second silhouette tests the relationship between the fitted bodice and flowing lower half.'],
        ['study-patiala-final','The chosen silhouette','The final illustration resolves the drape into one continuous gesture.'],
      ],
    },
    outcomeTitle: 'The drape, in movement.', outcomePhoto: 'patiala-portrait',
    outcomeAlt: 'Seated editorial portrait showing the draped Patiala garment and embellished belt',
    detailNote: 'A contemporary interpretation of a traditional silhouette.',
  },
  'melted-city': {
    theme: 'runway', researchTitle: 'What happens when a city begins to melt?',
    references: [
      ['study-melted-architecture','Distorted structure','Architecture under extreme heat informed the tension between constructed lines and softening form.'],
      ['study-melted-heat','Fluid surfaces','Melting textures suggested movement, layered edges and a warmer colour story.'],
    ],
    palette: [['Molten orange','#d48227'],['Deep plum','#622d49'],['Warm gold','#bc9051']],
    development: {
      type: 'sketches', title: 'From an urban idea to a wearable form.',
      body: 'The drawings move between sculptural volume and long, fluid lines. Shape, neckline and surface detailing are explored separately before coming together in the final garment.',
      items: [
        ['study-melted-volume','Testing structure','A silhouette study considers a sculptural upper body and a long pleated skirt.'],
        ['study-melted-drape','Following the flow','Curving lines soften the garment and introduce a sense of melting movement.'],
        ['study-melted-front','Resolving the colour','The final illustration brings orange, plum and a layered neckline into the same look.'],
      ],
    },
    outcomeTitle: 'Structure meets the runway.', outcomePhoto: 'melted-city-detail',
    outcomeAlt: 'Melted City on the runway, showing its sculptural neckline and orange draped skirt',
    detailNote: 'Designed and executed for Bombay Times Fashion Week.',
  },
  'sacred-geometry': {
    theme: 'craft', researchTitle: 'A thread back to Gujarat.',
    references: [
      ['study-patola-loom','The craft behind the cloth','Patola weaving provides the project’s connection to Gujarati textile heritage.'],
      ['study-patola-weave','Pattern, repetition & rhythm','Geometric motifs and symmetry guide the visual language of the garment.'],
    ],
    palette: [['Burgundy','#672234'],['Ink black','#262326'],['Woven ivory','#e3d6c3']],
    development: {
      type: 'sketches', title: 'Geometry becomes a silhouette.',
      body: 'Individual corset studies explore angular seam lines and curved panels. The chosen direction places Patola-inspired pattern within a sculpted contemporary shape.',
      items: [
        ['study-corset-draft-a','Drawing the seam','An early corset sketch uses angular lines to divide and shape the bodice.'],
        ['study-corset-draft-b','Opening the form','A second study explores a more sculptural lower edge and panel arrangement.'],
        ['study-corset-illustration','Bringing in the textile','The final illustration combines patterned panels with burgundy and black.'],
      ],
    },
    outcomeTitle: 'Heritage, held in a new shape.', outcomePhoto: 'study-corset-back',
    outcomeAlt: 'Back of the finished corset showing burgundy panels, patterned fabric and lace-up construction',
    detailNote: 'Patola-inspired panels. Contemporary corset construction.',
  },
  'colour-has-no-rules': {
    theme: 'colour', researchTitle: 'A colour story hiding in plain sight.',
    references: [
      ['study-colour-market','Unexpected neighbours','Everyday fruit and vegetable markets reveal combinations that are rarely planned.'],
      ['study-colour-flowers','Contrast in the everyday','Flower stalls add another layer of saturated colour, texture and juxtaposition.'],
    ],
    palette: [['Plum','#4b243f'],['Leaf green','#416b45'],['Powder blue','#9cbcd1'],['Pale ivory','#e7dfd1']],
    development: {
      type: 'sketches', title: 'Building a conversation between colours.',
      body: 'Colour placement changes the reading of every layer. The illustrations test combinations before resolving the cape, pleats and ruffled skirt into a single expressive look.',
      items: [
        ['study-colour-silhouette','An early combination','A colour study tests a long, layered silhouette and contrasting panels.'],
        ['study-colour-front','The front composition','The final front illustration balances a plum upper layer with patterned detail and blue ruffles.'],
        ['study-colour-back','The reverse view','Green pleats introduce another colour and a different rhythm at the back.'],
      ],
    },
    outcomeTitle: 'Colour takes the stage.', outcomePhoto: 'colour-runway',
    outcomeAlt: 'Reverse runway view showing the plum cape, green pleats and blue layered skirt',
    detailNote: 'A ready-to-wear look for Bombay Times Fashion Week.',
  },
  'britpop': {
    theme: 'styling', researchTitle: 'Music sets the attitude.',
    references: [
      ['study-britpop-band','Nineties youth culture','The Britpop movement provides the cultural and musical starting point.'],
      ['study-britpop-style','A rebellious wardrobe','Oversized shapes, casual layering and expressive styling inform the shoot’s visual direction.'],
    ],
    palette: [['Tartan red','#88373c'],['Denim blue','#364858'],['Soft black','#2b282b']],
    development: {
      type: 'direction', title: 'Styling a story, beyond the outfit.',
      body: 'The shoot was independently conceptualised and executed, with styling, creative direction and visual presentation developed as one connected story.',
      items: [
        ['The wardrobe','Tartan, layered clothing and vintage references bring a playful, rebellious character to the styling.'],
        ['The recurring motif','An acoustic guitar connects each photograph to the musical starting point.'],
        ['The expression','Standing, seated and reclining poses give the same visual idea several different moods.'],
      ],
    },
    outcomeTitle: 'One attitude. Different expressions.',
    outcomePhotos: [
      ['britpop-guitar','Seated editorial photograph with an acoustic guitar and layered Britpop styling','A playful gesture'],
      ['britpop-reclining','Reclining editorial photograph with a guitar in the foreground','A quieter moment'],
    ],
    detailNote: 'Concept, styling & creative direction by Haarvi Patel.',
  },
  'biomaterial-bag': {
    theme: 'material', researchTitle: 'The starting point was something discarded.',
    references: [
      ['study-material-peels','Orange peel','Natural waste becomes the raw material for an accessory experiment.'],
      ['study-material-paste','Material preparation','Preparing the peel-based mixture is part of testing texture and workability.'],
      ['study-material-pour','Forming a surface','The material is processed into a surface that can be explored through making.'],
    ],
    palette: [['Orange peel','#a36e2e'],['Beetroot plum','#743d63'],['Earth','#4d382b']],
    development: {
      type: 'material', title: 'The unsuccessful trials matter, too.',
      body: 'The material studies exposed challenges with water sensitivity, durability and production consistency. These trials are part of the project’s enquiry into what waste-based materials can become.',
      items: [
        ['study-material-trial-a','A surface under study','An early trial shows the irregular texture and cracking of the material.'],
        ['study-material-trial-b','Learning from the failures','Another sample records the consistency and durability challenges encountered during processing.'],
      ],
    },
    outcomeTitle: 'Waste becomes a fashion object.', outcomePhoto: 'study-bag-alternate',
    outcomeAlt: 'Individual photograph of the finished experimental bag with purple handles and orange peel-based panels',
    detailNote: 'An accessory prototype exploring the potential of natural waste.',
  },
};
